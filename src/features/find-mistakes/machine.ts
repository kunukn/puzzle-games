import { cryptoRandomInt, type RandomInt } from "@/features/game-shell/random";
import { assign, setup } from "xstate";
import { createPuzzle, LEVELS, MISTAKE_COUNT, type Puzzle } from "./logic";

export type FindMistakesContext = {
  level: number;
  /* Counts the starts, each with a new puzzle. */
  round: number;
  puzzle: Puzzle;
  /* Mistakes found so far, in the order they were found. */
  found: number[];
  /* Squares tapped that are no mistake, oldest first. */
  misses: number[];
  /*
   * Time played before `runningSince`. It runs from the start, not from the
   * first tap, as looking is the game (0003).
   */
  playedMs: number;
  /* Since when the clock runs; null while it stands still. */
  runningSince: number | null;
  randomInt: RandomInt;
};

export type FindMistakesInput = { level: number; randomInt?: RandomInt };

export type FindMistakesEvent =
  /* A tap on either screen: a square is the same place on both. */
  | { type: "TAP"; square: number }
  | { type: "GIVE_UP" }
  /* The page is hidden, or back again: only time in view counts. */
  | { type: "PAUSE" }
  | { type: "RESUME" }
  /* Starts over, on a new level if given (from any state, mid-game too). */
  | { type: "NEW_GAME"; level?: number };

function freshGame(level: number, randomInt: RandomInt) {
  return {
    level,
    puzzle: createPuzzle(level, randomInt),
    found: [],
    misses: [],
    playedMs: 0,
    runningSince: performance.now(),
  };
}

/* Game flow: playing → won | gaveUp. The rules live in logic.ts. */
export const findMistakesMachine = setup({
  types: {
    context: {} as FindMistakesContext,
    events: {} as FindMistakesEvent,
    input: {} as FindMistakesInput,
  },
  guards: {
    // Tapping a found mistake or a missed square again costs nothing.
    isNewTap: ({ context, event }) => {
      if (event.type !== "TAP") return false;

      const { level, found, misses } = context;
      const { columns, rows } = LEVELS[level];

      return (
        Number.isInteger(event.square) &&
        event.square >= 0 &&
        event.square < columns * rows &&
        !misses.includes(event.square) &&
        !found.includes(event.square)
      );
    },
    isAllFound: ({ context }) => context.found.length === MISTAKE_COUNT,
  },
  actions: {
    tap: assign(({ context, event }) => {
      if (event.type !== "TAP") return {};

      const { puzzle, found, misses } = context;

      return puzzle.mistakes.includes(event.square)
        ? { found: [...found, event.square] }
        : { misses: [...misses, event.square] };
    }),
    stopClock: assign(({ context: { playedMs, runningSince } }) => ({
      playedMs:
        runningSince === null
          ? playedMs
          : playedMs + performance.now() - runningSince,
      runningSince: null,
    })),
    startClock: assign(({ context }) => ({
      runningSince: context.runningSince ?? performance.now(),
    })),
    resetGame: assign(({ context, event }) => {
      if (event.type !== "NEW_GAME") return {};

      return {
        ...freshGame(event.level ?? context.level, context.randomInt),
        round: context.round + 1,
      };
    }),
  },
}).createMachine({
  id: "findMistakes",
  context: ({ input }) => {
    const randomInt = input.randomInt ?? cryptoRandomInt;

    return { ...freshGame(input.level, randomInt), round: 0, randomInt };
  },
  initial: "playing",
  on: {
    NEW_GAME: { target: ".playing", actions: "resetGame" },
  },
  states: {
    playing: {
      always: { guard: "isAllFound", target: "won" },
      on: {
        TAP: { guard: "isNewTap", actions: "tap" },
        GIVE_UP: { target: "gaveUp" },
        PAUSE: { actions: "stopClock" },
        RESUME: { actions: "startClock" },
      },
    },
    won: { entry: "stopClock" },
    gaveUp: { entry: "stopClock" },
  },
});
