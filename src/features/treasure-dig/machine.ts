import {
  pausedClock,
  resumedClock,
  startedClock,
  type Clock,
} from "@/features/game-shell/clock";
import { cryptoRandomInt, type RandomInt } from "@/features/game-shell/random";
import { assign, setup } from "xstate";
import { clueFor, hideTreasure, LEVELS, type Dig } from "./logic";

export type TreasureDigContext = Clock & {
  level: number;
  /* Counts the starts, each with a new treasure. */
  round: number;
  /* The hidden square; the UI shows it only once the game is over. */
  treasure: number;
  digs: Dig[];
  randomInt: RandomInt;
};

export type TreasureDigInput = { level: number; randomInt?: RandomInt };

export type TreasureDigEvent =
  | { type: "DIG"; square: number }
  /* The page is hidden, or back again: only time in view counts. */
  | { type: "PAUSE" }
  | { type: "RESUME" }
  /* Starts over, on a new level if given (from any state, mid-game too). */
  | { type: "NEW_GAME"; level?: number };

function freshGame(level: number, randomInt: RandomInt) {
  return {
    level,
    treasure: hideTreasure(level, randomInt),
    digs: [],
    ...startedClock(),
  };
}

/* Game flow: playing → won | lost. The rules live in logic.ts. */
export const treasureDigMachine = setup({
  types: {
    context: {} as TreasureDigContext,
    events: {} as TreasureDigEvent,
    input: {} as TreasureDigInput,
  },
  guards: {
    // A square already dug, or off the grid, costs nothing.
    isNewSquare: ({ context, event }) => {
      if (event.type !== "DIG") return false;

      const { size } = LEVELS[context.level];

      return (
        Number.isInteger(event.square) &&
        event.square >= 0 &&
        event.square < size * size &&
        !context.digs.some((dig) => dig.square === event.square)
      );
    },
    isFound: ({ context }) => context.digs.at(-1)?.clue.kind === "found",
    isOutOfDigs: ({ context }) =>
      context.digs.length >= LEVELS[context.level].maxDigs,
  },
  actions: {
    dig: assign(({ context, event }) => {
      if (event.type !== "DIG") return {};

      return {
        digs: [
          ...context.digs,
          {
            square: event.square,
            clue: clueFor(context.level, context.treasure, event.square),
          },
        ],
      };
    }),
    stopClock: assign(({ context }) => pausedClock(context)),
    startClock: assign(({ context }) => resumedClock(context)),
    resetGame: assign(({ context, event }) => {
      if (event.type !== "NEW_GAME") return {};

      return {
        ...freshGame(event.level ?? context.level, context.randomInt),
        round: context.round + 1,
      };
    }),
  },
}).createMachine({
  id: "treasureDig",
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
      on: {
        DIG: { guard: "isNewSquare", actions: "dig", target: "checking" },
        PAUSE: { actions: "stopClock" },
        RESUME: { actions: "startClock" },
      },
    },
    checking: {
      always: [
        { guard: "isFound", target: "won" },
        { guard: "isOutOfDigs", target: "lost" },
        { target: "playing" },
      ],
    },
    won: { entry: "stopClock" },
    lost: { entry: "stopClock" },
  },
});
