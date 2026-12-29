import {
  pausedClock,
  resumedClock,
  startedClock,
  type Clock,
} from "@/features/game-shell/clock";
import { cryptoRandomInt, type RandomInt } from "@/features/game-shell/random";
import { assign, setup } from "xstate";
import { clueFor, drawMap, LEVELS, type Dig, type TreasureMap } from "./logic";

/* The treasure is shown only once the game is over. */
export type TreasureDigContext = Clock &
  TreasureMap & {
    level: number;
    /* Counts the starts, each with a new treasure. */
    round: number;
    /* The player's own digs; those of an old map are in `oldDigs`. */
    digs: Dig[];
    /* Digs that missed on the old maps just before this one (0013). */
    missedDigs: number;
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
    ...drawMap(level, randomInt),
    digs: [],
    ...startedClock(),
  };
}

function isFound({ digs }: Pick<TreasureDigContext, "digs">): boolean {
  return digs.at(-1)?.clue.kind === "found";
}

/*
 * An old map has one dig, and a miss brings a new map. So the misses are
 * counted from map to map, until a win or another level.
 */
function missedDigsAfter(context: TreasureDigContext, nextLevel: number) {
  const { level, digs, missedDigs } = context;
  if (!LEVELS[level].oldClues) return 0;
  if (nextLevel !== level || isFound(context)) return 0;

  return missedDigs + digs.length;
}

/* The digs a win took, with the misses on the old maps before it. */
export function digCountOf({
  digs,
  missedDigs,
}: Pick<TreasureDigContext, "digs" | "missedDigs">): number {
  return missedDigs + digs.length;
}

/* Game flow: playing → won | lost. The rules live in logic.ts. */
export const treasureDigMachine = setup({
  types: {
    context: {} as TreasureDigContext,
    events: {} as TreasureDigEvent,
    input: {} as TreasureDigInput,
  },
  guards: {
    // A square already dug, with a palm or off the grid costs nothing.
    isNewSquare: ({ context, event }) => {
      if (event.type !== "DIG") return false;

      const { size } = LEVELS[context.level];

      return (
        Number.isInteger(event.square) &&
        event.square >= 0 &&
        event.square < size * size &&
        !context.palms.includes(event.square) &&
        ![...context.oldDigs, ...context.digs].some(
          (dig) => dig.square === event.square,
        )
      );
    },
    isFound: ({ context }) => isFound(context),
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

      const level = event.level ?? context.level;

      return {
        ...freshGame(level, context.randomInt),
        missedDigs: missedDigsAfter(context, level),
        round: context.round + 1,
      };
    }),
  },
}).createMachine({
  id: "treasureDig",
  context: ({ input }) => {
    const randomInt = input.randomInt ?? cryptoRandomInt;

    return {
      ...freshGame(input.level, randomInt),
      missedDigs: 0,
      round: 0,
      randomInt,
    };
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
