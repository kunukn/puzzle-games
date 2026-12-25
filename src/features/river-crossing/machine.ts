import { cryptoRandomInt, type RandomInt } from "@/features/game-shell/random";
import { assign, emit, setup } from "xstate";
import {
  drawLineUp,
  findEaten,
  isLonely,
  LEVELS,
  seatsTaken,
  type Cell,
  type Eaten,
  type Win,
} from "./logic";
import { drawScenery, type Scenery } from "./scenery";

/* How long a crossing takes; the scene moves the boat over the same time. */
export const SAIL_MS = 900;
/* On a loss: the boat gets clear, then the eater strikes, with its sound. */
export const STRIKE_DELAY_MS = 450;

export type Side = "start" | "goal";

export type RiverCrossingContext = {
  level: number;
  /* Counts the starts, each with a new line-up. */
  round: number;
  /* Every item's place ashore, by index in the level. */
  lineUp: readonly Cell[];
  /* Weather and plants: kept on a restart, drawn again for another level. */
  scenery: Scenery;
  /* Items by index in the level; the rest wait on the start shore. */
  aboard: readonly number[];
  crossed: readonly number[];
  /* Where the boat is, or where it is heading while it sails. */
  boatSide: Side;
  trips: number;
  /* How many items came along on each trip back, in order. */
  returns: readonly number[];
  /* Set on a loss: who ate whom. */
  eaten: Eaten | null;
  randomInt: RandomInt;
};

export type RiverCrossingInput = { level: number; randomInt?: RandomInt };

export type RiverCrossingEvent =
  /* Into the boat, or back out of it. */
  | { type: "TOGGLE"; item: number }
  | { type: "SAIL" }
  /* Starts a level over, or another one (from any state, mid-trip too). */
  | { type: "START"; level?: number };

/* What just happened, for the sounds. Taps that do nothing emit nothing. */
export type RiverCrossingEmitted =
  | { type: "toggled"; item: number; isAboard: boolean }
  | { type: "departed" }
  | { type: "landed" }
  | { type: "won" }
  | { type: "lost" };

function freshLevel(
  level: number,
  randomInt: RandomInt,
  previous?: RiverCrossingContext,
) {
  return {
    level,
    round: previous ? previous.round + 1 : 0,
    lineUp: drawLineUp(level, randomInt),
    scenery:
      previous?.level === level
        ? previous.scenery
        : drawScenery(level, previous?.scenery ?? null, randomInt),
    aboard: [],
    crossed: [],
    boatSide: "start",
    trips: 0,
    returns: [],
    eaten: null,
    randomInt,
  } satisfies RiverCrossingContext;
}

/* The game so far, as its stars count it. */
export function winOf({ trips, returns }: RiverCrossingContext): Win {
  return { trips, broughtBack: returns.reduce((sum, count) => sum + count, 0) };
}

/* The items ashore on one side; those in the boat are on neither. */
export function itemsOn(
  side: Side,
  { level, aboard, crossed }: RiverCrossingContext,
): number[] {
  return [...LEVELS[level].items.keys()].filter(
    (item) =>
      !aboard.includes(item) && crossed.includes(item) === (side === "goal"),
  );
}

/* Whether a tap on the item does something: get out, or in if it fits. */
export function canToggle(
  context: RiverCrossingContext,
  item: number,
): boolean {
  const { level, aboard, boatSide } = context;
  if (aboard.includes(item)) return true;

  return (
    itemsOn(boatSide, context).includes(item) &&
    seatsTaken(level, [...aboard, item]) <= LEVELS[level].seats
  );
}

/*
 * Game flow: playing → sailing → playing | won, or playing → lost. The boat
 * leaving is what makes a shore unsafe, so that is when it is checked.
 */
export const riverCrossingMachine = setup({
  types: {
    context: {} as RiverCrossingContext,
    events: {} as RiverCrossingEvent,
    emitted: {} as RiverCrossingEmitted,
    input: {} as RiverCrossingInput,
  },
  delays: { crossing: SAIL_MS },
  guards: {
    canToggle: ({ context, event }) =>
      event.type === "TOGGLE" && canToggle(context, event.item),
    hasLonelyPassenger: ({ context: { level, aboard } }) =>
      isLonely(level, aboard),
    leavesPairAlone: ({ context }) =>
      findEaten(context.level, itemsOn(context.boatSide, context)) !== null,
    isEveryoneAcross: ({ context }) =>
      context.crossed.length === LEVELS[context.level].items.length,
  },
  actions: {
    toggle: assign(({ context, event }) => {
      if (event.type !== "TOGGLE") return {};

      const { aboard } = context;

      return {
        aboard: aboard.includes(event.item)
          ? aboard.filter((item) => item !== event.item)
          : [...aboard, event.item],
      };
    }),
    depart: assign(({ context }) => ({
      eaten: findEaten(context.level, itemsOn(context.boatSide, context)),
      boatSide: context.boatSide === "start" ? "goal" : "start",
      trips: context.trips + 1,
      returns:
        context.boatSide === "goal"
          ? [...context.returns, context.aboard.length]
          : context.returns,
    })),
    // Everyone gets off by themselves, which saves many taps on long levels.
    land: assign(({ context: { aboard, crossed, boatSide } }) => ({
      aboard: [],
      crossed:
        boatSide === "goal"
          ? [...crossed, ...aboard]
          : crossed.filter((item) => !aboard.includes(item)),
    })),
    startLevel: assign(({ context, event }) =>
      event.type === "START"
        ? freshLevel(event.level ?? context.level, context.randomInt, context)
        : {},
    ),
  },
}).createMachine({
  id: "riverCrossing",
  context: ({ input }) =>
    freshLevel(input.level, input.randomInt ?? cryptoRandomInt),
  initial: "playing",
  on: {
    START: { target: ".playing", actions: "startLevel" },
  },
  states: {
    playing: {
      always: { guard: "isEveryoneAcross", target: "won" },
      on: {
        TOGGLE: {
          guard: "canToggle",
          actions: [
            "toggle",
            emit(({ context, event: { item } }) => ({
              type: "toggled",
              item,
              isAboard: context.aboard.includes(item),
            })),
          ],
        },
        SAIL: [
          // Nothing happens: the scene shows what is missing.
          { guard: "hasLonelyPassenger" },
          {
            guard: "leavesPairAlone",
            target: "lost",
            actions: ["depart", emit({ type: "departed" })],
          },
          {
            target: "sailing",
            actions: ["depart", emit({ type: "departed" })],
          },
        ],
      },
    },
    sailing: {
      after: {
        crossing: {
          target: "playing",
          actions: ["land", emit({ type: "landed" })],
        },
      },
    },
    won: { entry: emit({ type: "won" }) },
    lost: { entry: emit({ type: "lost" }) },
  },
});
