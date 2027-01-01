import { useSettings } from "@/features/game-shell/settings";
import {
  AWAKE_HOOT_CLIPS,
  loadAnimalSounds,
  loadSounds,
  LOSE_CLIP,
  playClip,
  SLEEPY_HOOT_CLIPS,
  WIN_CLIP,
  type ClipPlay,
} from "@/features/game-shell/sound";
import { act, renderHook } from "@testing-library/react";
import { createActor, SimulatedClock } from "xstate";
import { EATING_PAIRS, type EatingPair, type ItemKind } from "./engine/cast";
import { LEVELS } from "./engine/levels";
import {
  findLoss,
  itemsStartingAcross,
  seatsTaken,
  whyStuck,
} from "./engine/logic";
import { riverCrossingMachine, SAIL_MS } from "./engine/machine";
import type { Look } from "./scenery";
import { useRiverCrossingSounds } from "./useRiverCrossingSounds";

/* jsdom has no Web Audio: what matters here is which clips are asked for. */
vi.mock("@/features/game-shell/sound", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/features/game-shell/sound")>()),
  loadSounds: vi.fn<() => void>(),
  loadAnimalSounds: vi.fn<() => void>(),
  playClip: vi.fn<(play: ClipPlay) => () => void>(() => () => undefined),
}));

const TAP = expect.stringMatching(/^tap-/);
const CLACK = expect.stringMatching(/^clack-/);
const WATER = expect.stringMatching(/^water-/);
const THUD = expect.stringMatching(/^thud-/);
const STOMP = expect.stringMatching(/^stomp-/);
const GRASS_STEP = expect.stringMatching(/^step-grass-/);
const SNOW_STEP = expect.stringMatching(/^step-snow-/);
const NOPE = expect.stringMatching(/^nope-/);
const ROAR = expect.stringMatching(/^roar-/);
const MUNCH = expect.stringMatching(/^munch-/);
/* The budgie has the sparrow's for now. */
const voice = (kind: ItemKind) =>
  expect.stringMatching(
    new RegExp(`^voice-${kind === "budgie" ? "sparrow" : kind}-`),
  );

beforeEach(() => {
  localStorage.clear();
  useSettings.setState(useSettings.getInitialState(), true);
  vi.mocked(loadSounds).mockClear();
  vi.mocked(loadAnimalSounds).mockClear();
  vi.mocked(playClip).mockClear();
});

function startLevel(id: string, look: Look = "sunny") {
  const clock = new SimulatedClock();
  const actor = createActor(riverCrossingMachine, {
    input: { level: LEVELS.findIndex((level) => level.id === id) },
    clock,
  });
  actor.start();
  // The look decides what steps sound like.
  const { rerender } = renderHook(
    (props) => useRiverCrossingSounds(actor, props.look),
    { initialProps: { look } },
  );

  return {
    tap: (item: number) => actor.send({ type: "TOGGLE", item }),
    depart: () => actor.send({ type: "SAIL" }),
    arrive: () => clock.increment(SAIL_MS),
    restart: () => actor.send({ type: "START" }),
    changeLook: (other: Look) => rerender({ look: other }),
  };
}

/* The clips played since the last call, in order. */
function heardClips() {
  const clips = vi.mocked(playClip).mock.calls.map(([{ clip }]) => clip);
  vi.mocked(playClip).mockClear();

  return clips;
}

const [WOLF, GOAT] = [0, 1];

test("a crossing is heard from the first tap to landing", () => {
  const game = startLevel("classic");

  game.tap(GOAT);
  expect(heardClips()).toEqual([TAP, voice("goat")]);
  game.depart();
  expect(heardClips()).toEqual([CLACK, WATER]);
  game.arrive();
  expect(heardClips()).toEqual([THUD]);
});

test("the water, heard on every trip, stays well below the clack", () => {
  startLevel("classic").depart();

  const [[clack], [water]] = vi.mocked(playClip).mock.calls;
  expect(water.clip).toEqual(WATER);
  expect(water.gain).toBeLessThan((clack.gain ?? 1) / 2);
});

test("getting out sounds softer than getting in", () => {
  const game = startLevel("classic");

  game.tap(GOAT);
  game.tap(GOAT);

  const [[inside], , [outside], ...others] = vi.mocked(playClip).mock.calls;
  expect(others).toEqual([]);
  expect(outside.gain).toBeLessThan(inside.gain ?? 1);
});

test("the same animal never sounds the same twice in a row", () => {
  const game = startLevel("classic");
  const boardGoat = () => {
    game.tap(GOAT);
    const [, bleat] = heardClips();

    return bleat;
  };

  const first = boardGoat();
  game.tap(GOAT);
  heardClips();
  const second = boardGoat();
  game.restart();
  const third = boardGoat();

  expect(second).not.toBe(first);
  expect(third).not.toBe(second);
});

test("the budgie is heard as it flies across", () => {
  const game = startLevel("first-budgie");
  game.tap(1);
  heardClips();

  game.depart();

  expect(heardClips()).toEqual([CLACK, WATER, voice("budgie")]);
});

test("food boards without a voice", () => {
  const game = startLevel("corn-hens-owl");
  const { items } = LEVELS.find(({ id }) => id === "corn-hens-owl")!;

  game.tap(items.indexOf("corn"));

  expect(heardClips()).toEqual([TAP]);
});

test("the owl boards with only its soft hoots, as it sleeps on", () => {
  const game = startLevel("two-cats-owl");
  const owl = 2;
  const hoots = new Set<string>();

  for (let boarding = 0; boarding < 4; boarding++) {
    game.tap(owl);
    const [tap, hoot, ...others] = heardClips();
    expect(tap).toEqual(TAP);
    expect(others).toEqual([]);
    hoots.add(hoot);
    game.tap(owl);
    expect(heardClips()).toEqual([TAP]);
  }

  expect([...hoots].toSorted()).toEqual(SLEEPY_HOOT_CLIPS);
});

test("a cow boards with a heavier sound of its own, also without the animals", () => {
  useSettings.getState().setAnimalSoundsEnabled(false);
  const game = startLevel("sparrow-cat-cow");
  const [cat, cow] = [0, 1];

  game.tap(cat);
  game.tap(cat);
  expect(heardClips()).toEqual([TAP, TAP]);

  game.tap(cow);
  game.tap(cow);
  const [inside, outside] = heardClips();
  expect(inside).toEqual(STOMP);
  expect(outside).toBe(inside);
});

/* The lion scares two wolves off. */
test("whoever runs away in snow is heard in the snow", () => {
  startLevel("lion-and-wolves", "snow").depart();

  const steps = heardClips().filter((clip) => clip.startsWith("step-"));
  expect(steps).toEqual(Array(6).fill(SNOW_STEP));
});

test("nobody is heard running where reduced motion shows nobody run", () => {
  useSettings.getState().setAnimationsEnabled(false);
  startLevel("lion-and-wolves").depart();

  expect(heardClips()).toEqual([CLACK, WATER, ROAR, voice("wolf"), LOSE_CLIP]);
});

test("a tap on someone who doesn't fit is silent", () => {
  const game = startLevel("classic");
  game.tap(GOAT);
  heardClips();

  game.tap(WOLF);

  expect(heardClips()).toEqual([]);
});

test("the second such tap knocks", () => {
  const game = startLevel("classic");
  game.tap(GOAT);
  game.tap(WOLF);
  heardClips();

  game.tap(WOLF);

  expect(heardClips()).toEqual([NOPE]);
});

/* Leaves these two alone on the start shore, with the rest in the boat. */
test.each<[string, ItemKind[], unknown[]]>([
  [
    "chase",
    ["dog", "cat"],
    [voice("dog"), voice("cat"), ...Array(6).fill(GRASS_STEP)],
  ],
  ["meal of food", ["mouse", "cheese"], [voice("mouse"), MUNCH]],
  ["meal of an animal", ["cat", "mouse"], [voice("cat")]],
])("a %s is heard in order, with the tune last", (_, pair, heard) => {
  const passengersOf = (level: number) =>
    [...LEVELS[level].items.entries()]
      .filter(([, kind]) => !pair.includes(kind))
      .map(([item]) => item);
  const level = LEVELS.findIndex(
    ({ items }, index) =>
      pair.every(
        (kind) => items.filter((item) => item === kind).length === 1,
      ) &&
      seatsTaken(LEVELS[index], passengersOf(index)) <= LEVELS[index].seats &&
      whyStuck(LEVELS[index], passengersOf(index)) === null,
  );
  const game = startLevel(LEVELS[level].id);
  for (const item of passengersOf(level)) game.tap(item);
  heardClips();

  game.depart();

  const delays = vi
    .mocked(playClip)
    .mock.calls.slice(2)
    .map(([{ delayMs = 0 }]) => delayMs);
  expect(delays).toEqual(delays.toSorted((a, b) => a - b));
  expect(delays[0]).toBeGreaterThan(0);
  expect(heardClips()).toEqual([CLACK, WATER, ...heard, LOSE_CLIP]);
});

test("the cabbage is heard being eaten, as every food is", () => {
  const game = startLevel("classic-cow");
  const { items } = LEVELS.find(({ id }) => id === "classic-cow")!;
  game.tap(items.indexOf("wolf"));
  heardClips();

  game.depart();

  expect(heardClips()).toEqual([
    CLACK,
    WATER,
    voice("sheep"),
    MUNCH,
    LOSE_CLIP,
  ]);
});

/* A first trip on a real level that leaves this pair together. */
function findTripLosingTo(pair: EatingPair) {
  for (const [level, { id, items, seats }] of LEVELS.entries()) {
    if (itemsStartingAcross(LEVELS[level]).length > 0) continue;

    const everyone = [...items.keys()];
    for (let choice = 0; choice < 2 ** items.length; choice++) {
      const passengers = everyone.filter((item) => choice & (1 << item));
      if (seatsTaken(LEVELS[level], passengers) > seats) continue;
      if (whyStuck(LEVELS[level], passengers) !== null) continue;

      const left = everyone.filter((item) => !passengers.includes(item));
      const loss = findLoss(LEVELS[level], left);
      if (loss?.type === "pair" && loss.pair === pair) {
        return { id, passengers };
      }
    }
  }

  throw new Error(`No first trip leaves ${pair.key} together`);
}

/* Written out, not `isFood`: a new food must be added here on purpose. */
const MUNCHED: ItemKind[] = ["corn", "cabbage", "cheese"];

test.each(EATING_PAIRS.map((pair) => [pair.eater, pair.prey, pair] as const))(
  "%s and %s: a munch only when it is food that is eaten",
  (eater, prey, pair) => {
    const { id, passengers } = findTripLosingTo(pair);
    const game = startLevel(id);
    for (const item of passengers) game.tap(item);
    heardClips();

    game.depart();

    const heard = heardClips();
    expect(heard).toContainEqual(voice(eater));
    expect(heard.filter((clip) => clip.startsWith("munch-"))).toHaveLength(
      MUNCHED.includes(prey) ? 1 : 0,
    );
  },
);

test("the owl hoots loudly as it wakes, and louder still as it flies off", () => {
  const game = startLevel("two-cats-owl");

  game.depart();

  const [, , [waking], [takingOff], [tune], ...others] =
    vi.mocked(playClip).mock.calls;
  expect(others).toEqual([]);
  expect([waking.clip, takingOff.clip].toSorted()).toEqual(AWAKE_HOOT_CLIPS);
  expect(takingOff.gain).toBeGreaterThan(waking.gain ?? 1);
  expect(takingOff.playbackRate).toBeGreaterThan(waking.playbackRate ?? 1);
  expect(takingOff.delayMs).toBeGreaterThan(waking.delayMs ?? 0);
  expect(tune.clip).toBe(LOSE_CLIP);
  expect(tune.delayMs).toBeGreaterThan(takingOff.delayMs ?? 0);
});

test("the lion grunts on boarding, and roars to scare everyone off", () => {
  const game = startLevel("lion-and-wolves");
  const lion = LEVELS.find(({ id }) => id === "lion-and-wolves")!.items.indexOf(
    "lion",
  );

  game.tap(lion);
  expect(heardClips()).toEqual([TAP, voice("lion")]);
  game.tap(lion);
  heardClips();
  game.depart();

  // One voice speaks for all who run.
  expect(heardClips()).toEqual([
    CLACK,
    WATER,
    ROAR,
    voice("wolf"),
    ...Array(6).fill(GRASS_STEP),
    LOSE_CLIP,
  ]);
});

test.each<[string, ItemKind]>([
  ["lion-wolves-owl", "owl"],
  ["sparrow-cow-lion", "sparrow"],
])(
  "on %s the %s, alone with the lion, flies off without steps",
  (id, flyer) => {
    const game = startLevel(id);
    const { items } = LEVELS.find((level) => level.id === id)!;
    for (const [item, kind] of items.entries()) {
      if (kind !== "lion" && kind !== flyer) game.tap(item);
    }
    heardClips();

    game.depart();

    expect(heardClips()).toEqual([CLACK, WATER, ROAR, voice(flyer), LOSE_CLIP]);
  },
);

test("without the animals a knock still answers a tap that isn't allowed", () => {
  useSettings.getState().setAnimalSoundsEnabled(false);
  const game = startLevel("classic");
  expect(loadAnimalSounds).not.toHaveBeenCalled();

  game.tap(GOAT);
  game.tap(WOLF);
  game.tap(WOLF);
  expect(heardClips()).toEqual([TAP, NOPE]);

  game.tap(GOAT);
  heardClips();
  game.depart();
  expect(heardClips()).toEqual([CLACK, WATER, LOSE_CLIP]);
});

test("without the water a trip is only the boat", () => {
  useSettings.getState().setWaterSoundEnabled(false);
  const game = startLevel("classic");
  game.tap(GOAT);
  heardClips();

  game.depart();
  game.arrive();

  expect(heardClips()).toEqual([CLACK, THUD]);
});

test("without the tunes a win is quiet, and a loss is only the animals", () => {
  useSettings.getState().setTunesEnabled(false);
  const winning = startLevel(LEVELS[0].id);
  for (const item of LEVELS[0].items.keys()) winning.tap(item);
  winning.depart();
  heardClips();
  winning.arrive();
  expect(heardClips()).toEqual([THUD]);

  startLevel("two-cats-owl").depart();
  expect(heardClips()).toEqual([CLACK, WATER, voice("owl"), voice("owl")]);
});

test("the last landing plays the win tune", () => {
  const game = startLevel(LEVELS[0].id);
  for (const item of LEVELS[0].items.keys()) game.tap(item);
  game.depart();
  heardClips();

  game.arrive();

  expect(heardClips()).toEqual([THUD, WIN_CLIP]);
});

test("without the animals the lose tune waits for the warning sign", () => {
  useSettings.getState().setAnimalSoundsEnabled(false);
  const game = startLevel("classic");

  game.depart();

  const [[clack], , [tune]] = vi.mocked(playClip).mock.calls;
  expect(clack).toMatchObject({ clip: CLACK });
  expect(tune.clip).toBe(LOSE_CLIP);
  expect(tune.delayMs).toBeGreaterThan(0);
});

test("with reduced motion the eater strikes at once, and so does the tune", () => {
  const tuneDelay = () => {
    startLevel("classic").depart();
    const { calls } = vi.mocked(playClip).mock;

    return calls[calls.length - 1][0].delayMs;
  };
  const normal = tuneDelay();
  const matchMedia = vi
    .spyOn(window, "matchMedia")
    .mockImplementation(
      (media) =>
        ({ matches: media.includes("reduce"), media }) as MediaQueryList,
    );

  expect(tuneDelay()).toBeLessThan(normal ?? 0);
  matchMedia.mockRestore();

  useSettings.getState().setAnimationsEnabled(false);
  expect(tuneDelay()).toBeLessThan(normal ?? 0);
});

test("starting over before the eater strikes takes all of the loss back", () => {
  const cancelled: string[] = [];
  vi.mocked(playClip).mockImplementation(
    ({ clip }) =>
      () =>
        cancelled.push(clip),
  );
  const game = startLevel("classic");

  game.depart();
  // Another weather, half-way through, silences nobody.
  game.changeLook("snow");
  expect(cancelled).toEqual([]);
  game.restart();

  expect(cancelled).toEqual([voice("wolf"), LOSE_CLIP]);
  vi.mocked(playClip).mockReset();
});

test("a trip dropped by starting over never lands", () => {
  const game = startLevel("classic");
  game.tap(GOAT);
  game.depart();
  heardClips();

  game.restart();
  game.arrive();

  expect(heardClips()).toEqual([]);
});

test("Sound off is silent and loads nothing, and can change mid-level", () => {
  useSettings.getState().setSoundEnabled(false);
  const game = startLevel("classic");

  game.tap(GOAT);
  expect(heardClips()).toEqual([]);
  expect(loadSounds).not.toHaveBeenCalled();

  act(() => useSettings.getState().setSoundEnabled(true));
  game.tap(GOAT);
  expect(heardClips()).toEqual([TAP]);

  act(() => useSettings.getState().setSoundEnabled(false));
  game.tap(GOAT);
  expect(heardClips()).toEqual([]);
});
