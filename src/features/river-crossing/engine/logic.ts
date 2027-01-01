/*
 * River Crossing rules: ferry every item across in a small boat, never
 * leaving two together where one eats the other. Pure functions only; the
 * machine owns flow.
 */

import {
  cryptoRandomInt,
  shuffle,
  type RandomInt,
} from "@/features/game-shell/random";
import {
  CAST,
  EATING_PAIRS,
  type Carrier,
  type EatingPair,
  type Guard,
  calmsScarer,
  carriesRider,
  fearsCrowds,
  guardOf,
  isCompany,
  isRider,
  isTheft,
  needsCompany,
  needsFood,
  scaresOthers,
  shunsCompany,
} from "./cast";
import { LEVELS, SWAP_LESSON_LEVEL } from "./levels";

/*
 * An item is its index in the level's `items`, since a level may hold two of
 * a kind.
 */

/* Whether some start across the river, and the two sides trade places. */
export function isTradingPlaces(level: number): boolean {
  return LEVELS[level].startAcross !== undefined;
}

/* Who is across the river when the level starts. */
export function itemsStartingAcross(level: number): number[] {
  const { items, startAcross } = LEVELS[level];

  return [...items.keys()].filter((item) => startAcross?.includes(items[item]));
}

/* Whether the item belongs on this shore: the one it doesn't start on. */
export function isHomeShore(
  level: number,
  item: number,
  shore: "start" | "goal",
): boolean {
  const { items, startAcross } = LEVELS[level];
  const isFromAcross = startAcross?.includes(items[item]) ?? false;

  return shore === (isFromAcross ? "start" : "goal");
}

/* Whether everyone has got to where they belong, given who is across. */
export function isEveryoneHome(
  level: number,
  crossed: readonly number[],
): boolean {
  return [...LEVELS[level].items.keys()].every((item) =>
    isHomeShore(level, item, crossed.includes(item) ? "goal" : "start"),
  );
}

/* Places these items take on a shore, where nobody rides on anybody. */
export function placesTaken(level: number, items: readonly number[]): number {
  const kinds = LEVELS[level].items;

  return items.reduce((sum, item) => sum + CAST[kinds[item]].seats, 0);
}

/* Who rides on whom in the boat, if anyone. A level has one rider at most. */
export function rideOf(
  level: number,
  aboard: readonly number[],
): { rider: number; carrier: number } | null {
  const kinds = LEVELS[level].items;
  const rider = aboard.find((item) => isRider(kinds[item]));
  const carrier = aboard.find((item) => carriesRider(kinds[item]));

  return rider === undefined || carrier === undefined
    ? null
    : { rider, carrier };
}

/* Seats taken by these items in the boat together. */
export function seatsTaken(level: number, aboard: readonly number[]): number {
  const ride = rideOf(level, aboard);

  return placesTaken(
    level,
    aboard.filter((item) => item !== ride?.rider),
  );
}

/*
 * Why the boat won't leave with these passengers, if so: someone needs company
 * or food and has none, or shuns company and has some.
 */
export function whyStuck(
  level: number,
  aboard: readonly number[],
): "lonely" | "crowded" | "hungry" | null {
  const kinds = aboard.map((item) => LEVELS[level].items[item]);
  // The one who needs or shuns company counts itself.
  const companyCount = kinds.filter(isCompany).length;
  if (companyCount > 1 && kinds.some(shunsCompany)) return "crowded";

  if (companyCount === 1 && kinds.some(needsCompany)) return "lonely";

  const isHungry = companyCount === kinds.length && kinds.some(needsFood);

  return isHungry ? "hungry" : null;
}

/* Whether any two of a level's items can share the boat. */
export function canTwoSail(level: number): boolean {
  const { items, seats } = LEVELS[level];

  return items.some((_, first) =>
    items.slice(0, first).some((_, second) => {
      const aboard = [first, second];

      return seatsTaken(level, aboard) <= seats && !whyStuck(level, aboard);
    }),
  );
}

/* Whom the sparrow rides on, on a level that has one: never both (0005). */
export function carrierOnLevel(level: number): Carrier | null {
  const { items } = LEVELS[level];

  return items.some(isRider) ? (items.find(carriesRider) ?? null) : null;
}

export type Eaten = { pair: EatingPair; eater: number; prey: number };

/* Whom this eater of the pair gets on a shore without the captain, if anyone. */
export function findPrey(
  level: number,
  shore: readonly number[],
  pair: EatingPair,
  eater: number,
): number | undefined {
  const kinds = LEVELS[level].items;
  const prey = shore.find(
    (item) => item !== eater && kinds[item] === pair.prey,
  );
  const isGuarded = shore.some(
    (item) =>
      (item !== prey && kinds[item] === guardOf(pair)) ||
      (isTheft(pair) && item !== eater && isCompany(kinds[item])),
  );

  return isGuarded ? undefined : prey;
}

/* What happens on a shore without the captain: the first pair found, if any. */
export function findEaten(
  level: number,
  shore: readonly number[],
): Eaten | null {
  const kinds = LEVELS[level].items;

  for (const pair of EATING_PAIRS) {
    const eater = shore.find((item) => kinds[item] === pair.eater);
    if (eater === undefined) continue;

    const prey = findPrey(level, shore, pair, eater);
    if (prey !== undefined) return { pair, eater, prey };
  }

  return null;
}

/* The other animals on its shore; food doesn't count (0005). */
export function othersBeside(
  level: number,
  shore: readonly number[],
  item: number,
): number[] {
  const kinds = LEVELS[level].items;

  return shore.filter((other) => other !== item && isCompany(kinds[other]));
}

/* What an owl sleeps through: one other animal. */
const MAX_OTHERS = 1;

/*
 * Why a level is lost: someone is eaten or chased away, the owl flies off, or
 * the lion scares everyone away.
 */
export type Loss =
  | ({ type: "pair" } & Eaten)
  | { type: "crowd"; culprit: number }
  | { type: "scare"; culprit: number; scared: number[] };

/* Who scares the others on this shore, and everyone it scares off, if any. */
function findScare(
  level: number,
  shore: readonly number[],
): { culprit: number; scared: number[] } | null {
  const kinds = LEVELS[level].items;
  const culprit = shore.find((item) => scaresOthers(kinds[item]));
  if (culprit === undefined) return null;
  if (shore.some((item) => calmsScarer(kinds[item]))) return null;

  const scared = othersBeside(level, shore, culprit);

  return scared.length > 0 ? { culprit, scared } : null;
}

/* Who brings the loss about, and so gets the warning sign (0007). */
export function culpritOf(loss: Loss): number {
  return loss.type === "pair" ? loss.eater : loss.culprit;
}

/* What goes wrong on a shore without the captain, if anything. */
export function findLoss(level: number, shore: readonly number[]): Loss | null {
  // First, as everyone runs from the lion before they can do anything else.
  const scare = findScare(level, shore);
  if (scare) return { type: "scare", ...scare };

  const eaten = findEaten(level, shore);
  if (eaten) return { type: "pair", ...eaten };

  const culprit = shore.find(
    (item) =>
      fearsCrowds(LEVELS[level].items[item]) &&
      othersBeside(level, shore, item).length > MAX_OTHERS,
  );

  return culprit === undefined ? null : { type: "crowd", culprit };
}

/* The pairs that can meet on this level, for the pictures of its rules. */
export function pairsOnLevel(level: number): EatingPair[] {
  const kinds = LEVELS[level].items;

  return EATING_PAIRS.filter(({ eater, prey }) => {
    const first = kinds.indexOf(eater);

    return (
      first >= 0 && kinds.some((kind, item) => item !== first && kind === prey)
    );
  });
}

/* Who can keep this pair apart on this level, if anyone. */
export function guardOnLevel(level: number, pair: EatingPair): Guard | null {
  const guard = guardOf(pair);

  return guard && LEVELS[level].items.includes(guard) ? guard : null;
}

export const MAX_STARS = 3;

/* What a win is judged by. */
export type Win = {
  trips: number;
  /* Items taken away from the shore they belong on, counted every time. */
  broughtBack: number;
};

/*
 * Three stars for the fewest trips without bringing back more than needed. Two
 * for the fewest trips anyway, or for up to two more trips with at most one more
 * brought back. Else one (0003). The boat ends on the far side, so
 * a win takes an odd number of trips and the next best is always two more. Where
 * the two sides trade places it may end on either, so there it can be one more.
 */
export function starsFor(level: number, { trips, broughtBack }: Win): number {
  const { minTrips, minBroughtBack } = LEVELS[level];
  if (trips <= minTrips) return broughtBack <= minBroughtBack ? 3 : 2;

  const isClose = trips <= minTrips + 2 && broughtBack <= minBroughtBack + 1;

  return isClose ? 2 : 1;
}

/*
 * Draws the order the items stand in, the same on both shores, so nothing
 * reshuffles when others come and go. The kinds come in random order, but one
 * kind always stands together. On the level with the arrow, the one it is for
 * stands on the left: from the middle it would run through the boat.
 */
export function drawLineUp(
  level: number,
  randomInt: RandomInt = cryptoRandomInt,
): number[] {
  const { items, startAcross = [] } = LEVELS[level];
  const kinds = shuffle([...new Set(items)], randomInt);
  const inLine =
    level === SWAP_LESSON_LEVEL
      ? [...startAcross, ...kinds.filter((kind) => !startAcross.includes(kind))]
      : kinds;

  return inLine.flatMap((kind) =>
    [...items.keys()].filter((item) => items[item] === kind),
  );
}
