import { cryptoRandomInt, type RandomInt } from "@/features/game-shell/random";
import { assign, setup } from "xstate";
import {
  createPuzzle,
  LEVELS,
  MISTAKE_COUNT,
  mistakeNear,
  type Puzzle,
} from "./logic";

export type FindMistakesContext = {
  level: number;
  puzzle: Puzzle;
  /* Mistakes found so far, in the order they were found. */
  found: number[];
  /* Squares tapped with no mistake near, oldest first. */
  misses: number[];
  /* Creation time: the game's id for the high scores, and its start. */
  startedAt: number;
  finishedAt: number;
  randomInt: RandomInt;
};

export type FindMistakesInput = { level: number; randomInt?: RandomInt };

export type FindMistakesEvent =
  /* A tap on either screen: a square is the same place on both. */
  | { type: "TAP"; square: number }
  | { type: "GIVE_UP" }
  /* Starts over, on a new level if given (from any state, mid-game too). */
  | { type: "NEW_GAME"; level?: number };

function freshGame(level: number, randomInt: RandomInt) {
  return {
    level,
    puzzle: createPuzzle(level, randomInt),
    found: [],
    misses: [],
    startedAt: Date.now(),
    finishedAt: 0,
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

      const { level, puzzle, found, misses } = context;
      const { columns, rows } = LEVELS[level];
      const mistake = mistakeNear(level, puzzle.mistakes, event.square);

      return (
        Number.isInteger(event.square) &&
        event.square >= 0 &&
        event.square < columns * rows &&
        !misses.includes(event.square) &&
        (mistake === null || !found.includes(mistake))
      );
    },
    isAllFound: ({ context }) => context.found.length === MISTAKE_COUNT,
  },
  actions: {
    tap: assign(({ context, event }) => {
      if (event.type !== "TAP") return {};

      const { level, puzzle, found, misses } = context;
      const mistake = mistakeNear(level, puzzle.mistakes, event.square);

      return mistake === null
        ? { misses: [...misses, event.square] }
        : { found: [...found, mistake] };
    }),
    markFinished: assign({ finishedAt: () => Date.now() }),
    resetGame: assign(({ context, event }) => {
      if (event.type !== "NEW_GAME") return {};

      return freshGame(event.level ?? context.level, context.randomInt);
    }),
  },
}).createMachine({
  id: "findMistakes",
  context: ({ input }) => {
    const randomInt = input.randomInt ?? cryptoRandomInt;

    return { ...freshGame(input.level, randomInt), randomInt };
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
      },
    },
    won: { entry: "markFinished" },
    gaveUp: { entry: "markFinished" },
  },
});
