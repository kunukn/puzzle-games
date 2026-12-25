import { assign, emit, setup } from "xstate";
import { findEaten, LEVELS, seatsTaken, type Eaten } from "./logic";

/* How long a crossing takes; the scene moves the boat over the same time. */
export const SAIL_MS = 900;
/* On a loss: the boat gets clear, then the eater strikes, with its sound. */
export const STRIKE_DELAY_MS = 450;

export type Side = "start" | "goal";

export type RiverCrossingContext = {
  level: number;
  /* Items by index in the level; the rest wait on the start shore. */
  aboard: readonly number[];
  crossed: readonly number[];
  /* Where the boat is, or where it is heading while it sails. */
  boatSide: Side;
  trips: number;
  /* Set on a loss: who ate whom. */
  eaten: Eaten | null;
};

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

function freshLevel(level: number): RiverCrossingContext {
  return {
    level,
    aboard: [],
    crossed: [],
    boatSide: "start",
    trips: 0,
    eaten: null,
  };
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
    input: {} as { level: number },
  },
  delays: { crossing: SAIL_MS },
  guards: {
    canToggle: ({ context, event }) =>
      event.type === "TOGGLE" && canToggle(context, event.item),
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
      event.type === "START" ? freshLevel(event.level ?? context.level) : {},
    ),
  },
}).createMachine({
  id: "riverCrossing",
  context: ({ input }) => freshLevel(input.level),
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
