import { cryptoRandomInt, type RandomInt } from "@/features/game-shell/random";
import { and, assign, emit, setup } from "xstate";
import { type ItemKind } from "./cast";
import { LEVELS, SWAP_LESSON_LEVEL } from "./levels";
import {
  drawLineUp,
  findLoss,
  flyersFrom,
  isEveryoneHome,
  isHomeShore,
  itemsStartingAcross,
  seatsTaken,
  whyStuck,
  type Loss,
  type Win,
} from "./logic";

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

/*
 * A hint is offered once a game takes this many times the fewest trips (0008),
 * or after some losses: `hintAfterLosses`.
 */
export const HINT_AFTER_TIMES_TRIPS = 2;

export type Side = "start" | "goal";

export type RiverCrossingContext = {
  level: number;
  /* Counts the starts, each with a new line-up. */
  round: number;
  /* The order the items stand in ashore; the window decides on the rows. */
  lineUp: readonly number[];
  /* Items by index in the level; the rest are on the start shore. */
  aboard: readonly number[];
  crossed: readonly number[];
  /*
   * Who the last trip brought home: they hop. Not saved, or everyone who is
   * home would hop again after a reload.
   */
  landed: readonly number[];
  /*
   * Who flew across as the boat left, until it lands. They are in `crossed`, or
   * out of it, at once.
   */
  flown: readonly number[];
  /* Where the boat is, or where it is heading while it sails. */
  boatSide: Side;
  trips: number;
  /* Items taken away from where they belong, counted every time. */
  broughtBack: number;
  /* Who sailed on each trip. Null for a game saved before this was kept. */
  loads: readonly (readonly number[])[] | null;
  /* Set on a loss: what went wrong. */
  loss: Loss | null;
  /* On this level since it was opened or last won. */
  losses: number;
  /*
   * Earned by being stuck; the UI may offer a hint sooner, or never. Stays on
   * until the level is won or left, or the player starts over mid-game (0008).
   */
  isHintOffered: boolean;
  /* Until the boat leaves. What it points at is worked out by hint.ts. */
  isHintShown: boolean;
  /* Which tap did nothing just now, on whom or on "sail", until the next move. */
  refusedTap: number | "sail" | null;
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
  | "aboard"
  | "crossed"
  | "boatSide"
  | "trips"
  | "broughtBack"
  | "loads"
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
  /* The page is hidden, or back again: only time in view counts. */
  | { type: "PAUSE" }
  | { type: "RESUME" }
  /* Starts a level over, or another one (from any state, mid-trip too). */
  | { type: "START"; level?: number };

/* What just happened, for the sounds. */
export type RiverCrossingEmitted =
  | { type: "toggled"; item: number; kind: ItemKind; isAboard: boolean }
  /* A tap that does nothing, in the same place again: it shakes (0001). */
  | { type: "refused" }
  | { type: "departed"; flown: readonly number[] }
  | { type: "landed" }
  | { type: "won" }
  | { type: "lost"; loss: Loss | null }
  /* Over again, or another level. */
  | { type: "restarted" };

/* How many losses on a level bring the hint: more on a harder one (0008). */
export function hintAfterLosses(level: number): number {
  const { score } = LEVELS[level];
  if (score < 6) return 3;

  return score < 10 ? 4 : 5;
}

function freshLevel(
  level: number,
  randomInt: RandomInt,
  previous?: RiverCrossingContext,
) {
  const puzzle = LEVELS[level];
  /*
   * The one the arrow is for stands on the left: from the middle it would run
   * through the boat.
   */
  const first = level === SWAP_LESSON_LEVEL ? puzzle.startAcross : undefined;
  const isSameLevel = previous?.level === level;
  // Starting over in the middle of a game turns the offered hint down (0008).
  const isHintDeclined = previous?.isHintOffered && !previous.loss;

  return {
    level,
    round: previous ? previous.round + 1 : 0,
    lineUp: drawLineUp(puzzle, randomInt, first),
    aboard: [],
    crossed: itemsStartingAcross(puzzle),
    landed: [],
    flown: [],
    boatSide: "start",
    trips: 0,
    broughtBack: 0,
    loads: [],
    loss: null,
    losses: isSameLevel && !isHintDeclined ? previous.losses : 0,
    isHintOffered: isSameLevel && !isHintDeclined && previous.isHintOffered,
    isHintShown: false,
    refusedTap: null,
    playedMs: 0,
    runningSince: null,
    randomInt,
  } satisfies RiverCrossingContext;
}

/* The game so far, as its stars count it. */
export function winOf({
  trips,
  broughtBack,
  loads,
}: RiverCrossingContext): Win {
  return { trips, broughtBack, carried: loads?.flat().length };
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

/* Who is across the river once these have got to a shore. */
function moveAcross(
  crossed: readonly number[],
  items: readonly number[],
  side: Side,
): number[] {
  return side === "goal"
    ? [...crossed, ...items]
    : crossed.filter((item) => !items.includes(item));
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
    seatsTaken(LEVELS[level], [...aboard, item]) <= LEVELS[level].seats
  );
}

/*
 * Whether the player tapped someone the boat has to fetch first. A boat that
 * can't leave shows what is wrong instead.
 */
export function isBoatCalled(context: RiverCrossingContext): boolean {
  const { level, aboard, refusedTap } = context;

  return (
    typeof refusedTap === "number" &&
    whyStuck(LEVELS[level], aboard) === null &&
    itemsOn(farSide(context), context).includes(refusedTap)
  );
}

function tapOf(event: RiverCrossingEvent): RiverCrossingContext["refusedTap"] {
  if (event.type === "TOGGLE") return event.item;

  return event.type === "SAIL" ? "sail" : null;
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
    canToggle: ({ context, event }) =>
      event.type === "TOGGLE" && canToggle(context, event.item),
    isRefusedAgain: ({ context, event }) => context.refusedTap === tapOf(event),
    isStuck: ({ context: { level, aboard } }) =>
      whyStuck(LEVELS[level], aboard) !== null,
    leavesTrouble: ({ context }) =>
      findLoss(LEVELS[context.level], itemsOn(context.boatSide, context)) !==
      null,
    // Coming back before the first move starts nothing.
    hasPlayed: ({ context: { playedMs } }) => playedMs !== 0,
    isEveryoneHome: ({ context: { level, crossed } }) =>
      isEveryoneHome(LEVELS[level], crossed),
  },
  actions: {
    toggle: assign(({ context, event }) => {
      if (event.type !== "TOGGLE") return {};

      const { aboard } = context;

      return {
        ...runningClock(context),
        refusedTap: null,
        aboard: aboard.includes(event.item)
          ? aboard.filter((item) => item !== event.item)
          : [...aboard, event.item],
      };
    }),
    depart: assign(({ context }) => {
      const { aboard, boatSide, crossed, trips, broughtBack, loads } = context;
      const puzzle = LEVELS[context.level];
      const left = itemsOn(boatSide, context);
      const flown = flyersFrom(puzzle, left);

      return {
        ...runningClock(context),
        loss: findLoss(puzzle, left),
        flown,
        crossed: moveAcross(crossed, flown, farSide(context)),
        boatSide: farSide(context),
        trips: trips + 1,
        isHintShown: false,
        refusedTap: null,
        // Flying is free, also away from home (0005).
        broughtBack:
          broughtBack +
          aboard.filter((item) => isHomeShore(puzzle, item, boatSide)).length,
        loads: loads && [...loads, aboard],
      };
    }),
    // Everyone gets off by themselves, which saves many taps on long levels.
    land: assign(({ context }) => {
      const { level, aboard, crossed, flown, boatSide, trips } = context;

      return {
        aboard: [],
        landed: [...aboard, ...flown].filter((item) =>
          isHomeShore(LEVELS[level], item, boatSide),
        ),
        flown: [],
        isHintOffered:
          context.isHintOffered ||
          trips >= LEVELS[level].minTrips * HINT_AFTER_TIMES_TRIPS,
        crossed: moveAcross(crossed, aboard, boatSide),
      };
    }),
    countLoss: assign(({ context: { level, losses, isHintOffered } }) => ({
      losses: losses + 1,
      isHintOffered: isHintOffered || losses + 1 >= hintAfterLosses(level),
    })),
    // After `depart`, which finds out who flies.
    reportDeparture: emit(({ context: { flown } }) => ({
      type: "departed" as const,
      flown,
    })),
    // Playing it again starts without help, as the first time.
    forgetLosses: assign({ losses: 0, isHintOffered: false }),
    stopClock: assign(({ context }) => ({
      playedMs: playedMsOf(context),
      runningSince: null,
    })),
    startClock: assign(({ context }) => runningClock(context)),
    showHint: assign({ isHintShown: true }),
    refuse: assign(({ event }) => ({ refusedTap: tapOf(event) })),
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
        HINT: { actions: "showHint" },
        SAIL: [
          // The scene shows what is wrong.
          {
            guard: and(["isStuck", "isRefusedAgain"]),
            actions: emit({ type: "refused" }),
          },
          { guard: "isStuck", actions: "refuse" },
          {
            guard: "leavesTrouble",
            target: "lost",
            actions: ["depart", "countLoss", "reportDeparture"],
          },
          {
            target: "sailing",
            actions: ["depart", "reportDeparture"],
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
