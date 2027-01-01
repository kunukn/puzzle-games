import { createActor, SimulatedClock } from "xstate";
import { LEVELS } from "./engine/levels";
import {
  hintAfterLosses,
  playedMsOf,
  riverCrossingMachine,
  SAIL_MS,
} from "./engine/machine";
import { drawCoats, drawScenery } from "./scenery";
import { savedGameOf, saveGame, useSavedGame } from "./savedGame";

const STORAGE_KEY = "puzzle:river-crossing-game";
const CLASSIC = LEVELS.findIndex(({ id }) => id === "classic");
const GOAT = 1;
const LOOKS = {
  scenery: drawScenery(CLASSIC, null),
  coats: drawCoats(CLASSIC, (max) => max - 1),
};

beforeEach(() => {
  localStorage.clear();
  useSavedGame.setState(useSavedGame.getInitialState(), true);
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

/* Lost until the hint is offered, then the goat ferried over and back. */
function playClassic() {
  const clock = new SimulatedClock();
  const actor = createActor(riverCrossingMachine, {
    input: { level: CLASSIC },
    clock,
  }).start();
  for (let loss = 0; loss < hintAfterLosses(CLASSIC); loss++) {
    actor.send({ type: "SAIL" });
    actor.send({ type: "START" });
  }
  for (let trip = 0; trip < 2; trip++) {
    actor.send({ type: "TOGGLE", item: GOAT });
    actor.send({ type: "SAIL" });
    clock.increment(SAIL_MS);
  }
  actor.send({ type: "TOGGLE", item: GOAT });

  return actor.getSnapshot().context;
}

/* As a reload does; `change` edits what was saved, like another app version. */
async function reload(change = (json: string) => json) {
  const json = localStorage.getItem(STORAGE_KEY) ?? "";
  useSavedGame.setState(useSavedGame.getInitialState(), true);
  localStorage.setItem(STORAGE_KEY, change(json));
  await useSavedGame.persist.rehydrate();
}

test("a game carries on with the same position, looks and hint", async () => {
  const before = playClassic();
  vi.advanceTimersByTime(7_000);
  saveGame(before, LOOKS);
  await reload();

  const after = createActor(riverCrossingMachine, {
    input: { level: CLASSIC, game: savedGameOf(CLASSIC)?.game },
  }).getSnapshot();

  expect(after.value).toBe("playing");
  expect(after.context).toEqual({
    ...before,
    round: 0,
    // Stands still until the page is there again.
    playedMs: 7_000,
    runningSince: null,
  });
  expect(savedGameOf(CLASSIC)?.looks).toEqual(LOOKS);
  expect(before).toMatchObject({
    aboard: [GOAT],
    trips: 2,
    broughtBack: 1,
    loads: [[GOAT], [GOAT]],
    isHintOffered: true,
  });
});

test("a game saved before time was kept carries on without one", async () => {
  saveGame(playClassic(), LOOKS);
  await reload((json) => json.replace(/,"playedMs":\d+/, ""));

  const actor = createActor(riverCrossingMachine, {
    input: { level: CLASSIC, game: savedGameOf(CLASSIC)?.game },
  }).start();
  actor.send({ type: "RESUME" });
  actor.send({ type: "TOGGLE", item: GOAT });
  vi.advanceTimersByTime(2_000);

  const { context } = actor.getSnapshot();
  expect(context.trips).toBe(2);
  expect(playedMsOf(context)).toBeNull();
});

/* Version 1 counted only the trips back, version 2 every trip. */
test.each([
  [1, "[1]"],
  [2, "[0,1]"],
])(
  "a game saved by version %i keeps who was brought back",
  async (version, returns) => {
    saveGame(playClassic(), LOOKS);
    await reload((json) =>
      json
        .replace('"broughtBack":1,"loads":[[1],[1]]', `"returns":${returns}`)
        .replace('"version":3', `"version":${version}`),
    );

    expect(savedGameOf(CLASSIC)?.game).toMatchObject({
      trips: 2,
      broughtBack: 1,
      // Who sailed isn't known, so a win is judged by who was brought back.
      loads: null,
    });
  },
);

test("no other level gets the game, however alike", () => {
  saveGame(playClassic(), LOOKS);

  const levels = [...LEVELS.keys()].filter((level) => savedGameOf(level));
  expect(levels).toEqual([CLASSIC]);
});

test.each([
  [
    "with a look that is gone",
    (json: string) => json.replace(/"look":"\w+"/, '"look":"gone"'),
  ],
  [
    "from before the level got another animal",
    (json: string) => json.replace(/"lineUp":\[\d+,/, '"lineUp":['),
  ],
  ["that is cut off", (json: string) => json.slice(0, -10)],
])("a saved game %s is left out", async (_, change) => {
  saveGame(playClassic(), LOOKS);
  await reload(change);

  expect(savedGameOf(CLASSIC)).toBeUndefined();
});
