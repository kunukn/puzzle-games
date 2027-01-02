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
  type EatingPair,
  type ItemKind,
  calmsScarer,
  carriesRider,
  fearsCrowds,
  fliesAcross,
  guardOf,
  hidesSmall,
  isCompany,
  isFood,
  isRider,
  isSmall,
  isTheft,
  needsCompany,
  needsFood,
  scaresOthers,
  sendsAcross,
  shunsCompany,
} from "./cast";

/*
 * All the rules need to know, so that they can be asked about any group, on a
 * level or not. An item is its index in `items`, as there may be two of a kind.
 */
export type Puzzle = {
  seats: number;
  /* In any order: the line-up on the shore is drawn at random. */
  items: readonly ItemKind[];
  /*
   * The kinds that start across the river. They belong on the start shore and
   * the rest on the goal's, so the two sides trade places (0005).
   */
  startAcross?: readonly ItemKind[];
  /*
   * The kinds that start across the river and belong there: already home, but
   * the others may need their help (0005). Never beside `startAcross`.
   */
  startHome?: readonly ItemKind[];
};

/* Who there is: enough for the rules that don't ask about seats or sides. */
export type Group = Pick<Puzzle, "items">;

/* Whether some start across the river, and the two sides trade places. */
export function isTradingPlaces({ startAcross }: Puzzle): boolean {
  return startAcross !== undefined;
}

/* Who is across the river at the start. */
export function itemsStartingAcross({
  items,
  startAcross = [],
  startHome = [],
}: Puzzle): number[] {
  const across = [...startAcross, ...startHome];

  return [...items.keys()].filter((item) => across.includes(items[item]));
}

/*
 * Whether the item belongs on this shore: the one it doesn't start on, unless
 * it starts at home.
 */
export function isHomeShore(
  { items, startAcross }: Puzzle,
  item: number,
  shore: "start" | "goal",
): boolean {
  const isFromAcross = startAcross?.includes(items[item]) ?? false;

  return shore === (isFromAcross ? "start" : "goal");
}

/* Whether everyone has got to where they belong, given who is across. */
export function isEveryoneHome(
  puzzle: Puzzle,
  crossed: readonly number[],
): boolean {
  return [...puzzle.items.keys()].every((item) =>
    isHomeShore(puzzle, item, crossed.includes(item) ? "goal" : "start"),
  );
}

/* Places these items take on a shore, where nobody rides on anybody. */
export function placesTaken(
  { items: kinds }: Group,
  items: readonly number[],
): number {
  return items.reduce((sum, item) => sum + CAST[kinds[item]].seats, 0);
}

/* Who rides on whom in the boat, if anyone. Of several riders only one does. */
export function rideOf(
  { items: kinds }: Group,
  aboard: readonly number[],
): { rider: number; carrier: number } | null {
  const rider = aboard.find((item) => isRider(kinds[item]));
  const carrier = aboard.find((item) => carriesRider(kinds[item]));

  return rider === undefined || carrier === undefined
    ? null
    : { rider, carrier };
}

/* Seats taken by these items in the boat together. */
export function seatsTaken(group: Group, aboard: readonly number[]): number {
  const ride = rideOf(group, aboard);

  return placesTaken(
    group,
    aboard.filter((item) => item !== ride?.rider),
  );
}

/*
 * Why the boat won't leave with these passengers, if so: someone needs company
 * or food and has none, or shuns company and has some.
 */
export function whyStuck(
  { items }: Group,
  aboard: readonly number[],
): "lonely" | "crowded" | "hungry" | null {
  const kinds = aboard.map((item) => items[item]);
  // The one who needs or shuns company counts itself.
  const companyCount = kinds.filter(isCompany).length;
  if (companyCount > 1 && kinds.some(shunsCompany)) return "crowded";

  if (companyCount === 1 && kinds.some(needsCompany)) return "lonely";

  const isHungry = companyCount === kinds.length && kinds.some(needsFood);

  return isHungry ? "hungry" : null;
}

/* Whether any two of them can share the boat. */
export function canTwoSail(puzzle: Puzzle): boolean {
  const { items, seats } = puzzle;

  return items.some((_, first) =>
    items.slice(0, first).some((_, second) => {
      const aboard = [first, second];

      return seatsTaken(puzzle, aboard) <= seats && !whyStuck(puzzle, aboard);
    }),
  );
}

export type Eaten = { pair: EatingPair; eater: number; prey: number };

/* Whom this eater of the pair gets on a shore without the captain, if anyone. */
export function findPrey(
  { items: kinds }: Group,
  shore: readonly number[],
  pair: EatingPair,
  eater: number,
): number | undefined {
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
  group: Group,
  shore: readonly number[],
): Eaten | null {
  const { items: kinds } = group;

  for (const pair of EATING_PAIRS) {
    const eater = shore.find((item) => kinds[item] === pair.eater);
    if (eater === undefined) continue;

    const prey = findPrey(group, shore, pair, eater);
    if (prey !== undefined) return { pair, eater, prey };
  }

  return null;
}

/* Whether it eats some food on this shore once the boat is gone. */
export function isTempted(
  group: Group,
  shore: readonly number[],
  item: number,
): boolean {
  return EATING_PAIRS.some(
    (pair) =>
      pair.eater === group.items[item] &&
      isFood(pair.prey) &&
      findPrey(group, shore, pair, item) !== undefined,
  );
}

/* The other animals on its shore; food doesn't count (0005). */
export function othersBeside(
  { items: kinds }: Group,
  shore: readonly number[],
  item: number,
): number[] {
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
  group: Group,
  shore: readonly number[],
): { culprit: number; scared: number[] } | null {
  const { items: kinds } = group;
  const culprit = shore.find((item) => scaresOthers(kinds[item]));
  if (culprit === undefined) return null;
  if (shore.some((item) => calmsScarer(kinds[item]))) return null;

  const scared = othersBeside(group, shore, culprit);

  return scared.length > 0 ? { culprit, scared } : null;
}

/* Who brings the loss about, and so gets the warning sign (0007). */
export function culpritOf(loss: Loss): number {
  return loss.type === "pair" ? loss.eater : loss.culprit;
}

/*
 * Who hides with whom on a shore without the captain: as if it weren't there,
 * so nobody gets it and it gets nobody. One fits. Of several it is the one whose
 * hiding keeps the shore safe, if any does.
 */
export function hideOf(
  group: Group,
  shore: readonly number[],
): { hidden: number; hider: number } | null {
  const { items: kinds } = group;
  const hider = shore.find((item) => hidesSmall(kinds[item]));
  if (hider === undefined) return null;

  const small = shore.filter((item) => isSmall(kinds[item]));
  const hidden =
    small.find((item) => !findLossInSight(group, without(shore, item))) ??
    small.at(0);

  return hidden === undefined ? null : { hidden, hider };
}

function without(shore: readonly number[], item: number): number[] {
  return shore.filter((other) => other !== item);
}

/*
 * Who flies to the other shore as the boat leaves this one. That is where the
 * boat is heading, so they always land beside the captain.
 */
export function flyersFrom(
  { items: kinds }: Group,
  shore: readonly number[],
): number[] {
  return shore.some((item) => sendsAcross(kinds[item]))
    ? shore.filter((item) => fliesAcross(kinds[item]))
    : [];
}

/*
 * What goes wrong on a shore without the captain, if anything. Whoever flies
 * across is gone before it does.
 */
export function findLoss(group: Group, shore: readonly number[]): Loss | null {
  const flyers = flyersFrom(group, shore);
  const staying = shore.filter((item) => !flyers.includes(item));
  const hide = hideOf(group, staying);

  return findLossInSight(group, hide ? without(staying, hide.hidden) : staying);
}

/* The same, among those who don't hide. */
function findLossInSight(group: Group, shore: readonly number[]): Loss | null {
  // First, as everyone runs from the lion before they can do anything else.
  const scare = findScare(group, shore);
  if (scare) return { type: "scare", ...scare };

  const eaten = findEaten(group, shore);
  if (eaten) return { type: "pair", ...eaten };

  const culprit = shore.find(
    (item) =>
      fearsCrowds(group.items[item]) &&
      othersBeside(group, shore, item).length > MAX_OTHERS,
  );

  return culprit === undefined ? null : { type: "crowd", culprit };
}

export const MAX_STARS = 3;

/* The best a win can do, which the stars compare it with. */
export type Target = {
  /* Fewest trips that solve it; logic.test.ts checks each with a solver. */
  minTrips: number;
  /* Fewest items taken away from home on the way there; checked like `minTrips`. */
  minBroughtBack: number;
  /*
   * Fewest items carried in that many trips, each counted every time; checked
   * likewise. It follows from who is brought back, unless someone can fly.
   */
  minCarried: number;
};

/* What a win is judged by. */
export type Win = {
  trips: number;
  /* Items taken away from the shore they belong on, counted every time. */
  broughtBack: number;
  /*
   * Items that sailed, all trips together. Missing on wins from before it was
   * kept, which are judged by who was brought back.
   */
  carried?: number;
};

/*
 * Three stars for the fewest trips without carrying more than needed. Two
 * for the fewest trips anyway, or for up to two more trips with at most one more
 * brought back. Else one (0003). The boat ends on the far side, so
 * a win takes an odd number of trips and the next best is always two more. Where
 * the two sides trade places it may end on either, so there it can be one more.
 */
export function starsFor(
  { minTrips, minBroughtBack, minCarried }: Target,
  { trips, broughtBack, carried }: Win,
): number {
  if (trips <= minTrips) {
    const isLight =
      carried === undefined
        ? broughtBack <= minBroughtBack
        : carried <= minCarried;

    return isLight ? 3 : 2;
  }

  const isClose = trips <= minTrips + 2 && broughtBack <= minBroughtBack + 1;

  return isClose ? 2 : 1;
}

/*
 * Draws the order the items stand in, the same on both shores, so nothing
 * reshuffles when others come and go. The kinds come in random order, but one
 * kind always stands together. Whoever is in `first` stands on the left.
 */
export function drawLineUp(
  { items }: Group,
  randomInt: RandomInt = cryptoRandomInt,
  first: readonly ItemKind[] = [],
): number[] {
  const kinds = shuffle([...new Set(items)], randomInt);
  const inLine = [...first, ...kinds.filter((kind) => !first.includes(kind))];

  return inLine.flatMap((kind) =>
    [...items.keys()].filter((item) => items[item] === kind),
  );
}
