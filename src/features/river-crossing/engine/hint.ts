import { LEVELS } from "./levels";
import { fliesAcross } from "./cast";
import {
  findLoss,
  flyersFrom,
  isHomeShore,
  itemsStartingAcross,
  seatsTaken,
  whyStuck,
  type Puzzle,
} from "./logic";
import type { RiverCrossingContext } from "./machine";

type Position = Pick<
  RiverCrossingContext,
  "level" | "aboard" | "crossed" | "boatSide"
>;

/* A set of items as bits: item 0 is 1, item 1 is 2, item 2 is 4, … */
type Bits = number;

function toBits(items: readonly number[]): Bits {
  return items.reduce((bits, item) => bits | (1 << item), 0);
}

function toItems(bits: Bits): number[] {
  return Array.from({ length: 32 }, (_, item) => item).filter(
    (item) => (bits >> item) & 1,
  );
}

/* Where the boat is and who is across, as a key. */
function keyOf(crossed: Bits, isAtStart: boolean): string {
  return `${crossed}:${isAtStart}`;
}

/* What it still takes to win: trips, and items carried on them. */
type Cost = { trips: number; carried: number };

/* Fewer trips first, then fewer items carried: what three stars take (0003). */
function compareCosts(one: Cost, other: Cost): number {
  return one.trips - other.trips || one.carried - other.carried;
}

/* Who belongs on the start shore, where the sides trade places. */
function belongingAtStart(puzzle: Puzzle): Bits {
  return toBits(
    [...puzzle.items.keys()].filter((item) =>
      isHomeShore(puzzle, item, "start"),
    ),
  );
}

/* Every group of these items, none and all of them included. */
function groupsOf(items: Bits): Bits[] {
  return toItems(items).reduce(
    (groups, item) => groups.flatMap((group) => [group, group | (1 << item)]),
    [0],
  );
}

/* Every group of items that may sail together, an empty boat included. */
function loadsOf(puzzle: Puzzle): number[][] {
  const { items, seats } = puzzle;

  return Array.from({ length: 2 ** items.length }, (_, bits) =>
    toItems(bits),
  ).filter(
    (load) =>
      seatsTaken(puzzle, load) <= seats && whyStuck(puzzle, load) === null,
  );
}

/* Who flies across as the boat leaves these behind. */
function flyersIn(puzzle: Puzzle, left: Bits): Bits {
  return toBits(flyersFrom(puzzle, toItems(left)));
}

/*
 * What a win still takes from every safe position. Searched backwards from the
 * win, one trip at a time: who sailed here, and who flew. Mostly a trip can be
 * undone by sailing the same items back, so no position is ever lost. Whoever
 * flew may not go back with them, so levels with a flyer are tested for that.
 */
function costsToWin(puzzle: Puzzle): Map<string, Cost> {
  const everyone = 2 ** puzzle.items.length - 1;
  const homeAtStart = belongingAtStart(puzzle);
  const loads = loadsOf(puzzle).map(toBits);
  const flyers = toBits(
    [...puzzle.items.keys()].filter((item) => fliesAcross(puzzle.items[item])),
  );
  const costs = new Map<string, Cost>();
  const isAloneSafe = (crossed: Bits, isAtStart: boolean) =>
    !findLoss(puzzle, toItems(isAtStart ? crossed : everyone & ~crossed));
  // Where the sides trade places the boat may end on either shore, unless the
  // trip to it would lose.
  const home = everyone & ~homeAtStart;
  let positions = new Map(
    [false, true]
      .filter((isAtStart) => homeAtStart > 0 || !isAtStart)
      .filter((isAtStart) => isAloneSafe(home, isAtStart))
      .map((isAtStart) => [
        keyOf(home, isAtStart),
        { crossed: home, isAtStart, cost: { trips: 0, carried: 0 } },
      ]),
  );

  while (positions.size > 0) {
    for (const [key, { cost }] of positions) costs.set(key, cost);
    const before: typeof positions = new Map();

    for (const { crossed, isAtStart, cost } of positions.values()) {
      const here = isAtStart ? everyone & ~crossed : crossed;
      const behind = everyone & ~here;
      // Nobody gets here: whoever is still behind would have flown.
      if (flyersIn(puzzle, behind) !== 0) continue;

      for (const bits of loads) {
        if ((bits & ~here) !== 0) continue;

        // The boat came from the other side, with these items. Whoever flies and
        // is here now came over just then, or was here before.
        for (const flown of groupsOf(here & flyers & ~bits)) {
          if (flyersIn(puzzle, behind | flown) !== flown) continue;

          const from = {
            crossed: crossed ^ bits ^ flown,
            isAtStart: !isAtStart,
          };
          const key = keyOf(from.crossed, from.isAtStart);
          if (costs.has(key)) continue;

          if (!isAloneSafe(from.crossed, from.isAtStart)) continue;

          const fromCost = {
            trips: cost.trips + 1,
            carried: cost.carried + toItems(bits).length,
          };
          const known = before.get(key);
          if (known && compareCosts(known.cost, fromCost) <= 0) continue;

          before.set(key, { ...from, cost: fromCost });
        }
      }
    }
    positions = before;
  }

  return costs;
}

/*
 * Who should sail next to win in the fewest trips. Between equally good trips
 * it is the one closest to who is in the boat already, so a player who takes
 * the other of two wolves isn't told to swap them.
 */
export function bestLoad({
  level,
  aboard,
  crossed,
  boatSide,
}: Position): number[] {
  const puzzle = LEVELS[level];
  const costs = costsToWin(puzzle);
  const isAtStart = boatSide === "start";
  const everyone = 2 ** puzzle.items.length - 1;
  const across = toBits(crossed);
  const here = isAtStart ? everyone & ~across : across;
  const boat = toBits(aboard);

  const trips = loadsOf(puzzle).flatMap((load) => {
    const bits = toBits(load);
    if ((bits & ~here) !== 0) return [];

    const flown = flyersIn(puzzle, here & ~bits);
    const rest = costs.get(keyOf(across ^ bits ^ flown, !isAtStart));
    if (!rest) return [];

    const cost = { trips: rest.trips, carried: rest.carried + load.length };

    return [{ load, cost, taps: toItems(bits ^ boat).length }];
  });
  const [best] = trips.toSorted(
    (one, other) => compareCosts(one.cost, other.cost) || one.taps - other.taps,
  );

  return best.load;
}

/*
 * Which trips of a won game carried more than they had to: one just as quick
 * would have left someone ashore, or spared a later trip from taking them back.
 * A trip too many isn't one of them.
 */
export function needlessTrips(
  level: number,
  loads: readonly (readonly number[])[],
): boolean[] {
  const puzzle = LEVELS[level];
  const costs = costsToWin(puzzle);
  const everyone = 2 ** puzzle.items.length - 1;
  let across = toBits(itemsStartingAcross(puzzle));

  return loads.map((load, trip) => {
    const isAtStart = trip % 2 === 0;
    const best = costs.get(keyOf(across, isAtStart));
    const bits = toBits(load);
    const here = isAtStart ? everyone & ~across : across;
    across ^= bits ^ flyersIn(puzzle, here & ~bits);
    const rest = costs.get(keyOf(across, !isAtStart));
    if (!best || !rest) return false;

    return (
      rest.trips + 1 === best.trips && rest.carried + load.length > best.carried
    );
  });
}

export type Pointers = {
  /* Items to tap next. */
  items: readonly number[];
  isSail: boolean;
};

/*
 * What to tap for the best trip. Those who should get out come first: while
 * they fill the boat, a tap on someone ashore does nothing.
 */
export function pointersFor(position: Position): Pointers {
  const load = bestLoad(position);
  const { aboard } = position;
  const leaving = aboard.filter((item) => !load.includes(item));
  const boarding = load.filter((item) => !aboard.includes(item));
  const items = leaving.length > 0 ? leaving : boarding;

  return { items, isSail: items.length === 0 };
}
