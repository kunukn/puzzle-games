import { useSettings } from "@/features/game-shell/settings";
import {
  CLACK_CLIP,
  loadSounds,
  LOSE_CLIP,
  playClip,
  THUD_CLIP,
  WIN_CLIP,
  type ClipPlay,
} from "@/features/game-shell/sound";
import { act, renderHook } from "@testing-library/react";
import { createActor, SimulatedClock } from "xstate";
import { LEVELS } from "./logic";
import { riverCrossingMachine, SAIL_MS } from "./machine";
import { useRiverCrossingSounds } from "./useRiverCrossingSounds";

/* jsdom has no Web Audio: what matters here is which clips are asked for. */
vi.mock("@/features/game-shell/sound", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/features/game-shell/sound")>()),
  loadSounds: vi.fn<() => void>(),
  playClip: vi.fn<(play: ClipPlay) => () => void>(),
}));

const TAP = expect.stringMatching(/^tap-/);

beforeEach(() => {
  localStorage.clear();
  useSettings.setState(useSettings.getInitialState(), true);
  vi.mocked(loadSounds).mockClear();
  vi.mocked(playClip).mockClear();
});

function startLevel(id: string) {
  const clock = new SimulatedClock();
  const actor = createActor(riverCrossingMachine, {
    input: { level: LEVELS.findIndex((level) => level.id === id) },
    clock,
  });
  actor.start();
  renderHook(() => useRiverCrossingSounds(actor));

  return {
    tap: (item: number) => actor.send({ type: "TOGGLE", item }),
    depart: () => actor.send({ type: "SAIL" }),
    arrive: () => clock.increment(SAIL_MS),
    restart: () => actor.send({ type: "START" }),
  };
}

/* The clips played since the last call, in order. */
function heardClips() {
  const clips = vi.mocked(playClip).mock.calls.map(([{ clip }]) => clip);
  vi.mocked(playClip).mockClear();

  return clips;
}

const [WOLF, SHEEP] = [0, 1];

test("a crossing is heard from the first tap to landing", () => {
  const game = startLevel("classic");

  game.tap(SHEEP);
  expect(heardClips()).toEqual([TAP]);
  game.depart();
  expect(heardClips()).toEqual([CLACK_CLIP]);
  game.arrive();
  expect(heardClips()).toEqual([THUD_CLIP]);
});

test("getting out sounds softer than getting in", () => {
  const game = startLevel("classic");

  game.tap(SHEEP);
  game.tap(SHEEP);

  const [[inside], [outside]] = vi.mocked(playClip).mock.calls;
  expect(outside.gain).toBeLessThan(inside.gain ?? 1);
});

test("a tap on someone who doesn't fit is silent", () => {
  const game = startLevel("classic");
  game.tap(SHEEP);
  heardClips();

  game.tap(WOLF);

  expect(heardClips()).toEqual([]);
});

test("the last landing plays the win tune", () => {
  const game = startLevel(LEVELS[0].id);
  for (const item of LEVELS[0].items.keys()) game.tap(item);
  game.depart();
  heardClips();

  game.arrive();

  expect(heardClips()).toEqual([THUD_CLIP, WIN_CLIP]);
});

test("the lose tune waits for the eater to strike", () => {
  const game = startLevel("classic");

  game.depart();

  const [[clack], [tune]] = vi.mocked(playClip).mock.calls;
  expect(clack).toMatchObject({ clip: CLACK_CLIP });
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

test("starting over before the eater strikes takes the lose tune back", () => {
  const cancelTune = vi.fn<() => void>();
  vi.mocked(playClip).mockImplementation(({ clip }) =>
    clip === LOSE_CLIP ? cancelTune : () => undefined,
  );
  const game = startLevel("classic");

  game.depart();
  expect(cancelTune).not.toHaveBeenCalled();
  game.restart();

  expect(cancelTune).toHaveBeenCalledTimes(1);
  vi.mocked(playClip).mockReset();
});

test("a trip dropped by starting over never lands", () => {
  const game = startLevel("classic");
  game.tap(SHEEP);
  game.depart();
  heardClips();

  game.restart();
  game.arrive();

  expect(heardClips()).toEqual([]);
});

test("Sound off is silent and loads nothing, and can change mid-level", () => {
  useSettings.getState().setSoundEnabled(false);
  const game = startLevel("classic");

  game.tap(SHEEP);
  expect(heardClips()).toEqual([]);
  expect(loadSounds).not.toHaveBeenCalled();

  act(() => useSettings.getState().setSoundEnabled(true));
  game.tap(SHEEP);
  expect(heardClips()).toEqual([TAP]);

  act(() => useSettings.getState().setSoundEnabled(false));
  game.tap(SHEEP);
  expect(heardClips()).toEqual([]);
});
