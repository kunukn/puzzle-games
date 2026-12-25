import { cryptoRandomInt, type RandomInt } from "@/features/game-shell/random";
import { assign, setup } from "xstate";
import { clueFor, hideTreasure, LEVELS, type Dig } from "./logic";

export type TreasureDigContext = {
  level: number;
  /* The hidden square; the UI shows it only once the game is over. */
  treasure: number;
  digs: Dig[];
  /* Creation time: the game's id for the high scores, and its start. */
  startedAt: number;
  finishedAt: number;
  randomInt: RandomInt;
};

export type TreasureDigInput = { level: number; randomInt?: RandomInt };

export type TreasureDigEvent =
  | { type: "DIG"; square: number }
  /* Starts over, on a new level if given (from any state, mid-game too). */
  | { type: "NEW_GAME"; level?: number };

function freshGame(level: number, randomInt: RandomInt) {
  return {
    level,
    treasure: hideTreasure(level, randomInt),
    digs: [],
    startedAt: Date.now(),
    finishedAt: 0,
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
    markFinished: assign({ finishedAt: () => Date.now() }),
    resetGame: assign(({ context, event }) => {
      if (event.type !== "NEW_GAME") return {};

      return freshGame(event.level ?? context.level, context.randomInt);
    }),
  },
}).createMachine({
  id: "treasureDig",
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
      on: {
        DIG: { guard: "isNewSquare", actions: "dig", target: "checking" },
      },
    },
    checking: {
      always: [
        { guard: "isFound", target: "won" },
        { guard: "isOutOfDigs", target: "lost" },
        { target: "playing" },
      ],
    },
    won: { entry: "markFinished" },
    lost: { entry: "markFinished" },
  },
});
