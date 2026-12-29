import { cryptoRandomInt, type RandomInt } from "@/features/game-shell/random";
import { assign, emit, setup } from "xstate";
import {
  drawLineUp,
  findLoss,
  isEveryoneHome,
  isHomeShore,
  itemsStartingAcross,
  LEVELS,
  seatsTaken,
  whyStuck,
  type ItemKind,
  type Loss,
  type Win,
} from "./logic";
import {
  drawOtherScenery,
  drawScenery,
  drawCoats,
  type Coats,
  type Scenery,
} from "./scenery";

/* How long a crossing takes; the scene moves the boat over the same time. */
export const SAIL_MS = 900;
/*
 * On a loss a warning sign shows on the eater, with the tune, once the boat has
 * landed: all eyes are on the boat until then. The eater strikes after it has
 * been seen. Starting over never waits for any of it (0007).
 */
export const ALERT_DELAY_MS = SAIL_MS + 100;
export const STRIKE_DELAY_MS = ALERT_DELAY_MS + 500;
/* After the strike begins: the prey is being eaten up, or runs away. */
export const EAT_DELAY_MS = 400;
export const FLEE_DELAY_MS = 200;
/* After the warning sign: the lion breathes in first. `roar` in index.css. */
export const ROAR_DELAY_MS = 150;

/* A hint is offered after this many losses in a row on a level (0008), */
export const HINT_AFTER_LOSSES = 3;
/* or once a game takes this many times the fewest trips. */
export const HINT_AFTER_TIMES_TRIPS = 2;

export type Side = "start" | "goal";

export type RiverCrossingContext = {
  level: number;
  /* Counts the starts, each with a new line-up. */
  round: number;
  /* The order the items stand in ashore; the window decides on the rows. */
  lineUp: readonly number[];
  /*
   * Weather and plants: kept on a restart, drawn again for another level or
   * when the player asks.
   */
  scenery: Scenery;
  /*
   * Kept on a restart too, and when the weather is shuffled: nobody changes
   * their looks in the middle of a puzzle.
   */
  coats: Coats;
  /* Items by index in the level; the rest are on the start shore. */
  aboard: readonly number[];
  crossed: readonly number[];
  /*
   * Who the last trip brought home: they hop. Not saved, or everyone who is
   * home would hop again after a reload.
   */
  landed: readonly number[];
  /* Where the boat is, or where it is heading while it sails. */
  boatSide: Side;
  trips: number;
  /* How many items each trip took away from where they belong, in order. */
  returns: readonly number[];
  /* Set on a loss: what went wrong. */
  loss: Loss | null;
  /* On this level since it was opened or last won. */
  losses: number;
  /* Stays on until the level is won or left, also when starting over. */
  isHintOffered: boolean;
  /* Until the boat leaves. What it points at is worked out by hint.ts. */
  isHintShown: boolean;
  /* Whose tap did nothing just now, until the next move. */
  refusedItem: number | null;
  /*
   * Time played before `runningSince`, from the first move (0003). Null for a
   * game saved before time was kept: it stays without one.
   */
  playedMs: number | null;
  /* By `performance.now()`; null while the clock stands still. */
  runningSince: number | null;
  randomInt: RandomInt;
};

/* What it takes to carry on with a game after a reload (0009). */
export type GameInProgress = Pick<
  RiverCrossingContext,
  | "lineUp"
  | "scenery"
  | "coats"
  | "aboard"
  | "crossed"
  | "boatSide"
  | "trips"
  | "returns"
  | "losses"
  | "isHintOffered"
  | "playedMs"
>;

export type RiverCrossingInput = {
  level: number;
  /* A game on this level to carry on with, instead of a new one. */
  game?: GameInProgress;
  randomInt?: RandomInt;
};

export type RiverCrossingEvent =
  /* Into the boat, or back out of it. */
  | { type: "TOGGLE"; item: number }
  | { type: "SAIL" }
  /* Shows what to tap for the next trip. */
  | { type: "HINT" }
  /* Another weather, in the middle of anything (0007). */
  | { type: "SHUFFLE_SCENERY" }
  /* The page is hidden, or back again: only time in view counts. */
  | { type: "PAUSE" }
  | { type: "RESUME" }
  /* Starts a level over, or another one (from any state, mid-trip too). */
  | { type: "START"; level?: number };

/* What just happened, for the sounds. */
export type RiverCrossingEmitted =
  | { type: "toggled"; item: number; kind: ItemKind; isAboard: boolean }
  /* A tap that does nothing, on the same item again: it shakes (0001). */
  | { type: "refused" }
  | { type: "departed" }
  | { type: "landed" }
  | { type: "won" }
  | { type: "lost"; loss: Loss | null }
  /* Over again, or another level. */
  | { type: "restarted" };

function freshLevel(
  level: number,
  randomInt: RandomInt,
  previous?: RiverCrossingContext,
) {
  const isSameLevel = previous?.level === level;
  // Starting over in the middle of a game turns the offered hint down (0008).
  const isHintDeclined = previous?.isHintOffered && !previous.loss;

  return {
    level,
    round: previous ? previous.round + 1 : 0,
    lineUp: drawLineUp(level, randomInt),
    scenery: isSameLevel
      ? previous.scenery
      : drawScenery(level, previous?.scenery ?? null, randomInt),
    coats: isSameLevel ? previous.coats : drawCoats(level, randomInt),
    aboard: [],
    crossed: itemsStartingAcross(level),
    landed: [],
    boatSide: "start",
    trips: 0,
    returns: [],
    loss: null,
    losses: isSameLevel && !isHintDeclined ? previous.losses : 0,
    isHintOffered: isSameLevel && !isHintDeclined && previous.isHintOffered,
    isHintShown: false,
    refusedItem: null,
    playedMs: 0,
    runningSince: null,
    randomInt,
  } satisfies RiverCrossingContext;
}

/* The game so far, as its stars count it. */
export function winOf({ trips, returns }: RiverCrossingContext): Win {
  return { trips, broughtBack: returns.reduce((sum, count) => sum + count, 0) };
}

/* How long the game has taken so far. */
export function playedMsOf({
  playedMs,
  runningSince,
}: RiverCrossingContext): number | null {
  if (playedMs === null || runningSince === null) return playedMs;

  return playedMs + performance.now() - runningSince;
}

/* A move starts the clock, unless it runs already. */
function runningClock({ runningSince }: RiverCrossingContext) {
  return { runningSince: runningSince ?? performance.now() };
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

/* The shore the boat is not at. */
function farSide({ boatSide }: RiverCrossingContext): Side {
  return boatSide === "start" ? "goal" : "start";
}

/* Whether a tap on the item moves it: out of the boat, or in if it fits. */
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
 * Whether the player tapped someone the boat has to fetch first. A boat that
 * can't leave shows what is wrong instead.
 */
export function isBoatCalled(context: RiverCrossingContext): boolean {
  const { level, aboard, refusedItem } = context;

  return (
    refusedItem !== null &&
    whyStuck(level, aboard) === null &&
    itemsOn(farSide(context), context).includes(refusedItem)
  );
}

const riverCrossingSetup = setup({
  types: {
    context: {} as RiverCrossingContext,
    events: {} as RiverCrossingEvent,
    emitted: {} as RiverCrossingEmitted,
    input: {} as RiverCrossingInput,
  },
  delays: { crossing: SAIL_MS },
  guards: {
    isHintOffered: ({ context }) => context.isHintOffered,
    canToggle: ({ context, event }) =>
      event.type === "TOGGLE" && canToggle(context, event.item),
    isRefusedAgain: ({ context, event }) =>
      event.type === "TOGGLE" && context.refusedItem === event.item,
    isStuck: ({ context: { level, aboard } }) =>
      whyStuck(level, aboard) !== null,
    leavesTrouble: ({ context }) =>
      findLoss(context.level, itemsOn(context.boatSide, context)) !== null,
    // Coming back before the first move starts nothing.
    hasPlayed: ({ context: { playedMs } }) => playedMs !== 0,
    isEveryoneHome: ({ context: { level, crossed } }) =>
      isEveryoneHome(level, crossed),
  },
  actions: {
    toggle: assign(({ context, event }) => {
      if (event.type !== "TOGGLE") return {};

      const { aboard } = context;

      return {
        ...runningClock(context),
        refusedItem: null,
        aboard: aboard.includes(event.item)
          ? aboard.filter((item) => item !== event.item)
          : [...aboard, event.item],
      };
    }),
    depart: assign(({ context }) => ({
      ...runningClock(context),
      loss: findLoss(context.level, itemsOn(context.boatSide, context)),
      boatSide: farSide(context),
      trips: context.trips + 1,
      isHintShown: false,
      refusedItem: null,
      returns: [
        ...context.returns,
        context.aboard.filter((item) =>
          isHomeShore(context.level, item, context.boatSide),
        ).length,
      ],
    })),
    // Everyone gets off by themselves, which saves many taps on long levels.
    land: assign(({ context }) => {
      const { level, aboard, crossed, boatSide, trips } = context;

      return {
        aboard: [],
        landed: aboard.filter((item) => isHomeShore(level, item, boatSide)),
        isHintOffered:
          context.isHintOffered ||
          trips >= LEVELS[level].minTrips * HINT_AFTER_TIMES_TRIPS,
        crossed:
          boatSide === "goal"
            ? [...crossed, ...aboard]
            : crossed.filter((item) => !aboard.includes(item)),
      };
    }),
    countLoss: assign(({ context: { losses, isHintOffered } }) => ({
      losses: losses + 1,
      isHintOffered: isHintOffered || losses + 1 >= HINT_AFTER_LOSSES,
    })),
    // Playing it again starts without help, as the first time.
    forgetLosses: assign({ losses: 0, isHintOffered: false }),
    stopClock: assign(({ context }) => ({
      playedMs: playedMsOf(context),
      runningSince: null,
    })),
    startClock: assign(({ context }) => runningClock(context)),
    showHint: assign({ isHintShown: true }),
    refuse: assign(({ event }) =>
      event.type === "TOGGLE" ? { refusedItem: event.item } : {},
    ),
    shuffleScenery: assign(({ context: { scenery, randomInt } }) => ({
      scenery: drawOtherScenery(scenery, randomInt),
    })),
    startLevel: assign(({ context, event }) =>
      event.type === "START"
        ? freshLevel(event.level ?? context.level, context.randomInt, context)
        : {},
    ),
  },
});

/* Not once a level has ended: its time stands. */
const clockEvents = {
  PAUSE: { actions: "stopClock" },
  RESUME: { guard: "hasPlayed", actions: "startClock" },
} as const;

/*
 * Game flow: playing → sailing → playing | won, or playing → lost. The boat
 * leaving is what makes a shore unsafe, so that is when it is checked.
 */
export const riverCrossingMachine = riverCrossingSetup.createMachine({
  id: "riverCrossing",
  context: ({ input: { level, game, randomInt = cryptoRandomInt } }) => ({
    ...freshLevel(level, randomInt),
    ...game,
  }),
  initial: "playing",
  on: {
    START: {
      target: ".playing",
      actions: ["startLevel", emit({ type: "restarted" })],
    },
    // No target: the game, and a crossing under way, carry on.
    SHUFFLE_SCENERY: { actions: "shuffleScenery" },
  },
  states: {
    playing: {
      always: { guard: "isEveryoneHome", target: "won" },
      on: {
        ...clockEvents,
        TOGGLE: [
          {
            guard: "canToggle",
            actions: [
              "toggle",
              emit(({ context, event: { item } }) => ({
                type: "toggled",
                item,
                kind: LEVELS[context.level].items[item],
                isAboard: context.aboard.includes(item),
              })),
            ],
          },
          { guard: "isRefusedAgain", actions: emit({ type: "refused" }) },
          { actions: "refuse" },
        ],
        HINT: { guard: "isHintOffered", actions: "showHint" },
        SAIL: [
          // Nothing happens: the scene shows what is wrong.
          { guard: "isStuck" },
          {
            guard: "leavesTrouble",
            target: "lost",
            actions: ["depart", "countLoss", emit({ type: "departed" })],
          },
          {
            target: "sailing",
            actions: ["depart", emit({ type: "departed" })],
          },
        ],
      },
    },
    sailing: {
      on: clockEvents,
      after: {
        crossing: {
          target: "playing",
          actions: ["land", emit({ type: "landed" })],
        },
      },
    },
    won: { entry: ["stopClock", "forgetLosses", emit({ type: "won" })] },
    lost: {
      entry: emit(({ context: { loss } }) => ({ type: "lost", loss })),
    },
  },
});
