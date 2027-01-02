import { LEVELS } from "@/features/river-crossing/engine/levels";
import {
  riverCrossingMachine,
  SAIL_MS,
} from "@/features/river-crossing/engine/machine";
import { sceneModelOf } from "@/features/river-crossing/engine/sceneModel";
import { act, renderHook } from "@testing-library/react";
import { createActor, SimulatedClock } from "xstate";
import { usePouchJumps } from "./usePouchJumps";

const LEVEL = LEVELS.findIndex(({ id }) => id === "kangaroo-mouse-elephant");

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

/* The boat can leave empty: the mouse hides, so nobody is in danger. */
function startGame() {
  const clock = new SimulatedClock();
  const actor = createActor(riverCrossingMachine, {
    input: { level: LEVEL },
    clock,
  });
  actor.start();

  return {
    modelNow: () => {
      const snapshot = actor.getSnapshot();

      return sceneModelOf(snapshot.context, {
        isPlaying: snapshot.matches("playing"),
        isSailing: snapshot.matches("sailing"),
        lossStage: null,
        hasWonBefore: false,
      });
    },
    sail: () => actor.send({ type: "SAIL" }),
    land: () => clock.increment(SAIL_MS),
  };
}

/* By kind, without those who stand still. */
function jumpersIn(jumps: ReturnType<typeof usePouchJumps>) {
  return Object.fromEntries(
    jumps.flatMap((jump, item) =>
      jump ? [[LEVELS[LEVEL].items[item], jump]] : [],
    ),
  );
}

test("the mouse jumps in as the boat leaves and out as it lands, and is done before the next landing", () => {
  const { modelNow, sail, land } = startGame();
  const { result, rerender } = renderHook(usePouchJumps, {
    initialProps: modelNow(),
  });
  expect(jumpersIn(result.current)).toEqual({});

  sail();
  rerender(modelNow());
  expect(jumpersIn(result.current)).toEqual({ mouse: "in" });

  act(() => vi.advanceTimersByTime(SAIL_MS));
  expect(jumpersIn(result.current)).toEqual({});

  land();
  rerender(modelNow());
  expect(jumpersIn(result.current)).toEqual({});

  sail();
  land();
  rerender(modelNow());
  expect(jumpersIn(result.current)).toEqual({ mouse: "out" });
});

test("nobody jumps as the page opens on a game where the mouse hides", () => {
  const { modelNow, sail, land } = startGame();
  sail();
  land();

  const { result } = renderHook(usePouchJumps, { initialProps: modelNow() });

  expect(modelNow().items.some(({ carrier }) => carrier !== null)).toBe(true);
  expect(jumpersIn(result.current)).toEqual({});
});
