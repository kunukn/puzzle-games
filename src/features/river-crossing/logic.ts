/*
 * River Crossing rules: ferry every item across in a small boat, never
 * leaving two together where one eats the other. Pure functions only; the
 * machine owns flow.
 */

import {
  difficultyOf,
  type Difficulty,
} from "@/features/game-shell/difficulty";
import {
  cryptoRandomInt,
  shuffle,
  type RandomInt,
} from "@/features/game-shell/random";

/*
 * Seats each kind takes in the boat, and places on a shore. The captain has a
 * seat of their own.
 */
export const ITEM_SEATS = {
  wolf: 1,
  sheep: 1,
  corn: 1,
  fox: 1,
  hen: 1,
  dog: 1,
  cat: 1,
  mouse: 1,
  cheese: 1,
  cow: 2,
  chick: 1,
  skunk: 1,
  goose: 1,
  rooster: 1,
  elephant: 2,
  owl: 1,
  lion: 1,
  sparrow: 1,
} as const;

export type ItemKind = keyof typeof ITEM_SEATS;

/*
 * Who eats whom when the captain is away: the same on every level, so a pair
 * learned once stays true. `key` names the pair's sentence in the locale files.
 * A `guard` on the same shore keeps the pair apart (0005); a goose is guarded by
 * another goose. With `isChase` the prey runs away and isn't eaten; the rules
 * are the same (0002). Two roosters quarrel: a pair of one kind takes two of it.
 */
export const EATING_PAIRS = [
  { key: "wolfSheep", eater: "wolf", prey: "sheep", guard: "dog" },
  { key: "foxHen", eater: "fox", prey: "hen" },
  { key: "foxGoose", eater: "fox", prey: "goose", guard: "goose" },
  { key: "sheepCorn", eater: "sheep", prey: "corn" },
  { key: "henCorn", eater: "hen", prey: "corn" },
  { key: "gooseCorn", eater: "goose", prey: "corn" },
  { key: "roosterCorn", eater: "rooster", prey: "corn" },
  { key: "sparrowCorn", eater: "sparrow", prey: "corn" },
  { key: "roosters", eater: "rooster", prey: "rooster", isChase: true },
  { key: "dogCat", eater: "dog", prey: "cat", isChase: true },
  { key: "catMouse", eater: "cat", prey: "mouse" },
  { key: "catChick", eater: "cat", prey: "chick" },
  { key: "catSparrow", eater: "cat", prey: "sparrow" },
  { key: "mouseElephant", eater: "mouse", prey: "elephant", isChase: true },
  { key: "mouseCheese", eater: "mouse", prey: "cheese" },
] as const satisfies readonly {
  key: string;
  eater: ItemKind;
  prey: ItemKind;
  guard?: ItemKind;
  isChase?: true;
}[];

export type EatingPair = (typeof EATING_PAIRS)[number];

export type Guard = Extract<EatingPair, { guard: ItemKind }>["guard"];

export function guardOf(pair: EatingPair): Guard | null {
  return "guard" in pair ? pair.guard : null;
}

export function isChase(pair: EatingPair): boolean {
  return "isChase" in pair;
}

/* Whether it is between two of a kind, so that neither is the eater (0002). */
export function isQuarrel(pair: EatingPair): boolean {
  return pair.eater === pair.prey;
}

/* The pairs it plays a part in, also as the guard; those it eats come first. */
export function pairsOf(kind: ItemKind): EatingPair[] {
  return [
    ...EATING_PAIRS.filter((pair) => pair.eater === kind),
    ...EATING_PAIRS.filter(
      (pair) =>
        pair.eater !== kind && (pair.prey === kind || guardOf(pair) === kind),
    ),
  ];
}

/* Whether it never sails without an animal beside it (0005). */
export function needsCompany(kind: ItemKind): boolean {
  return kind === "chick";
}

/* Whether it counts as company, wanted or not: any animal, but no food (0005). */
export function isCompany(kind: ItemKind): boolean {
  return kind !== "corn" && kind !== "cheese";
}

/* Whether it never sails with an animal beside it, only with food (0005). */
export function shunsCompany(kind: ItemKind): boolean {
  return kind === "skunk";
}

/* Whether it flies off when left with more than one other animal (0005). */
export function fearsCrowds(kind: ItemKind): boolean {
  return kind === "owl";
}

/* Whether it scares off every other animal left with it (0005). */
export function scaresOthers(kind: ItemKind): boolean {
  return kind === "lion";
}

/* Whether it keeps a lion on the same shore calm (0005). */
export function calmsLion(kind: ItemKind): boolean {
  return kind === "elephant";
}

/* Whether it rides on a cow in the boat, and then takes no seat (0005). */
export function ridesOnCow(kind: ItemKind): boolean {
  return kind === "sparrow";
}

export function carriesRider(kind: ItemKind): boolean {
  return kind === "cow";
}

export type LevelConfig = {
  /* Saved progress is kept under this id, so levels can be reordered. */
  id: string;
  seats: number;
  /* In any order: the line-up on the shore is drawn at random. */
  items: readonly ItemKind[];
  /*
   * The kinds that start across the river. They belong on the start shore and
   * the rest on the goal's, so the two sides trade places (0005).
   */
  startAcross?: readonly ItemKind[];
  /* Fewest trips that solve it; logic.test.ts checks each with a solver. */
  minTrips: number;
  /* Fewest items taken away from home on the way there; checked like `minTrips`. */
  minBroughtBack: number;
  /* How hard it is, to one decimal (0005); analysis.test.ts measures each. */
  score: number;
};

/*
 * Played in order: winning one opens the next. Which levels and in what order
 * is decided in 0005; docs/river-crossing/levels.md measures each.
 */
export const LEVELS: readonly LevelConfig[] = [
  {
    id: "first-trip",
    seats: 1,
    items: ["sheep"],
    minTrips: 1,
    minBroughtBack: 0,
    score: 1.6,
  },
  {
    id: "two-trips",
    seats: 1,
    items: ["wolf", "sheep"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 3.2,
  },
  {
    id: "first-cow",
    seats: 2,
    items: ["sheep", "cow"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 3.6,
  },
  {
    id: "first-chick",
    seats: 2,
    items: ["wolf", "sheep", "chick"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 3.3,
  },
  {
    id: "mouse-cheese-cow",
    seats: 3,
    items: ["mouse", "cheese", "cow"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 3.5,
  },
  {
    id: "cat-mouse-cheese",
    seats: 2,
    items: ["cat", "mouse", "cheese"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 3.3,
  },
  {
    id: "dog-and-sheep",
    seats: 2,
    items: ["wolf", "sheep", "dog"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 3.6,
  },
  {
    id: "cat-mouse-chick",
    seats: 2,
    items: ["cat", "mouse", "chick"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 3.3,
  },
  {
    id: "chain-three-seats",
    seats: 3,
    items: ["dog", "cat", "mouse", "cheese"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 3.7,
  },
  {
    id: "two-geese",
    seats: 2,
    items: ["fox", "goose", "goose"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 3.5,
  },
  {
    id: "hen-and-geese",
    seats: 3,
    items: ["fox", "hen", "goose", "goose"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 3.7,
  },
  {
    id: "two-mice-elephant",
    seats: 2,
    items: ["mouse", "mouse", "elephant"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 3.7,
  },
  {
    id: "two-roosters",
    seats: 2,
    items: ["hen", "rooster", "rooster"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 3.5,
  },
  {
    id: "fox-and-mouse",
    seats: 3,
    items: ["fox", "hen", "mouse", "cheese"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 3.8,
  },
  {
    id: "elephant-two-mice-cheese",
    seats: 3,
    items: ["mouse", "mouse", "cheese", "elephant"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 4.2,
  },
  {
    id: "two-cats-owl",
    seats: 2,
    items: ["cat", "cat", "owl"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 3.4,
  },
  {
    id: "roosters-and-corn",
    seats: 2,
    items: ["corn", "rooster", "rooster"],
    minTrips: 3,
    minBroughtBack: 1,
    score: 4.3,
  },
  {
    id: "corn-hens-owl",
    seats: 3,
    items: ["corn", "hen", "hen", "owl"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 3.6,
  },
  {
    id: "sparrow-cat-cow",
    seats: 2,
    items: ["cat", "cow", "sparrow"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 4,
  },
  {
    id: "lion-and-wolves",
    seats: 3,
    items: ["wolf", "wolf", "sheep", "lion"],
    minTrips: 3,
    minBroughtBack: 1,
    score: 4.5,
  },
  {
    id: "chick-in-a-crowd",
    seats: 3,
    items: ["wolf", "wolf", "sheep", "sheep", "chick"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 4.4,
  },
  {
    id: "trade-classic",
    seats: 1,
    items: ["wolf", "sheep", "corn"],
    startAcross: ["sheep"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 4.4,
  },
  {
    id: "two-cats-chick",
    seats: 2,
    items: ["cat", "cat", "chick"],
    minTrips: 3,
    minBroughtBack: 1,
    score: 4.6,
  },
  {
    id: "lion-classic",
    seats: 3,
    items: ["wolf", "sheep", "corn", "lion"],
    minTrips: 3,
    minBroughtBack: 1,
    score: 4.7,
  },
  {
    id: "corn-hen-cat-chick",
    seats: 2,
    items: ["corn", "hen", "cat", "chick"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 4.9,
  },
  {
    id: "chick-and-dog",
    seats: 3,
    items: ["wolf", "sheep", "corn", "dog", "chick"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 4.7,
  },
  {
    id: "lion-cat-chick",
    seats: 2,
    items: ["cat", "chick", "lion"],
    minTrips: 3,
    minBroughtBack: 1,
    score: 4.3,
  },
  {
    id: "first-skunk",
    seats: 2,
    items: ["wolf", "sheep", "skunk"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 4.8,
  },
  {
    id: "dog-cat-chick",
    seats: 3,
    items: ["wolf", "sheep", "dog", "cat", "chick"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 4.8,
  },
  {
    id: "fox-and-hen",
    seats: 2,
    items: ["fox", "hen", "corn", "sheep"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 4.9,
  },
  {
    id: "lion-and-elephant",
    seats: 2,
    items: ["sheep", "elephant", "lion"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 4.9,
  },
  {
    id: "dog-cow-chick",
    seats: 3,
    items: ["wolf", "sheep", "dog", "cow", "chick"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 5.1,
  },
  {
    id: "bystander",
    seats: 1,
    items: ["wolf", "sheep", "cat"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 5.1,
  },
  {
    id: "skunk-and-dog",
    seats: 2,
    items: ["wolf", "sheep", "dog", "skunk"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 5.2,
  },
  {
    id: "lion-wolves-owl",
    seats: 3,
    items: ["wolf", "wolf", "owl", "lion"],
    minTrips: 3,
    minBroughtBack: 1,
    score: 4.6,
  },
  {
    id: "sparrow-cow-lion",
    seats: 3,
    items: ["cat", "cow", "lion", "sparrow"],
    minTrips: 3,
    minBroughtBack: 1,
    score: 4.9,
  },
  {
    id: "trade-chain",
    seats: 1,
    items: ["dog", "cat", "mouse", "cheese"],
    startAcross: ["dog", "cheese"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 5.1,
  },
  {
    id: "wolves-sheep-cow",
    seats: 3,
    items: ["wolf", "wolf", "sheep", "sheep", "cow"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 5.2,
  },
  {
    id: "guard-dog",
    seats: 1,
    items: ["wolf", "sheep", "dog"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 5.3,
  },
  {
    id: "chain-cow-chick",
    seats: 3,
    items: ["cat", "mouse", "cheese", "cow", "chick"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 5.4,
  },
  {
    id: "lion-cat-chicks",
    seats: 3,
    items: ["cat", "chick", "chick", "elephant", "lion"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 5.4,
  },
  {
    id: "classic-cow",
    seats: 2,
    items: ["wolf", "sheep", "corn", "cow"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 5.4,
  },
  {
    id: "sparrow-skunk-corn",
    seats: 2,
    items: ["corn", "cow", "skunk", "sparrow"],
    minTrips: 3,
    minBroughtBack: 0,
    score: 5.1,
  },
  {
    id: "wolves-and-owl",
    seats: 3,
    items: ["wolf", "wolf", "sheep", "sheep", "owl"],
    minTrips: 3,
    minBroughtBack: 1,
    score: 5.6,
  },
  {
    id: "lion-two-cows",
    seats: 3,
    items: ["cow", "cow", "lion"],
    minTrips: 3,
    minBroughtBack: 1,
    score: 5.5,
  },
  {
    id: "trade-skunk-and-chick",
    seats: 2,
    items: ["cat", "chick", "skunk"],
    startAcross: ["chick"],
    minTrips: 5,
    minBroughtBack: 1,
    score: 5.9,
  },
  {
    id: "skunk-and-chick",
    seats: 2,
    items: ["cat", "mouse", "chick", "skunk"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 5.6,
  },
  {
    id: "sheep-and-hens",
    seats: 3,
    items: ["sheep", "sheep", "corn", "hen", "hen"],
    minTrips: 3,
    minBroughtBack: 1,
    score: 5.7,
  },
  {
    id: "lion-mouse-cheese-elephant",
    seats: 3,
    items: ["mouse", "cheese", "elephant", "lion"],
    minTrips: 3,
    minBroughtBack: 1,
    score: 5.6,
  },
  {
    id: "mouse-cheese-elephant",
    seats: 2,
    items: ["mouse", "cheese", "elephant"],
    minTrips: 5,
    minBroughtBack: 1,
    score: 5.8,
  },
  {
    id: "second-seat",
    seats: 2,
    items: ["wolf", "sheep", "corn", "corn"],
    minTrips: 5,
    minBroughtBack: 1,
    score: 5.9,
  },
  {
    id: "cat-cow-chick",
    seats: 2,
    items: ["cat", "cow", "chick"],
    minTrips: 5,
    minBroughtBack: 1,
    score: 5.9,
  },
  {
    id: "lion-loop",
    seats: 3,
    items: ["cat", "mouse", "elephant", "lion"],
    minTrips: 5,
    minBroughtBack: 1,
    score: 5.9,
  },
  {
    id: "chicks-and-cows",
    seats: 3,
    items: ["wolf", "sheep", "cow", "cow", "chick", "chick"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 6,
  },
  {
    id: "skunk-cheese-cow",
    seats: 2,
    items: ["mouse", "cheese", "cow", "skunk"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 5.6,
  },
  {
    id: "dog-and-cheese",
    seats: 1,
    items: ["wolf", "sheep", "dog", "mouse"],
    minTrips: 7,
    minBroughtBack: 0,
    score: 6.2,
  },
  {
    id: "lion-chick-skunk",
    seats: 3,
    items: ["chick", "skunk", "lion"],
    minTrips: 5,
    minBroughtBack: 1,
    score: 5.6,
  },
  {
    id: "cat-in-the-middle",
    seats: 2,
    items: ["hen", "cat", "mouse", "cheese", "chick"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 6.2,
  },
  {
    id: "skunk-fox-dog-cats",
    seats: 2,
    items: ["fox", "dog", "cat", "cat", "skunk"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 6.2,
  },
  {
    id: "hens-corn-chick",
    seats: 2,
    items: ["corn", "hen", "hen", "chick"],
    minTrips: 5,
    minBroughtBack: 1,
    score: 6.3,
  },
  {
    id: "lion-guard-dog",
    seats: 2,
    items: ["wolf", "sheep", "dog", "lion"],
    minTrips: 5,
    minBroughtBack: 1,
    score: 6.2,
  },
  {
    id: "third-seat",
    seats: 3,
    items: ["wolf", "sheep", "corn", "fox", "hen", "cow"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 6.4,
  },
  {
    id: "geese-and-skunk",
    seats: 3,
    items: ["fox", "mouse", "cheese", "skunk", "goose", "goose"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 6.1,
  },
  {
    id: "classic-dog",
    seats: 1,
    items: ["wolf", "sheep", "corn", "dog"],
    minTrips: 7,
    minBroughtBack: 0,
    score: 6.5,
  },
  {
    id: "sparrow-two-cats",
    seats: 3,
    items: ["cat", "cat", "cow", "cow", "sparrow"],
    minTrips: 3,
    minBroughtBack: 1,
    score: 6.2,
  },
  {
    id: "hens-cats-owl",
    seats: 2,
    items: ["hen", "hen", "cat", "cat", "owl"],
    minTrips: 5,
    minBroughtBack: 1,
    score: 6.6,
  },
  {
    id: "trade-guard-dog",
    seats: 1,
    items: ["wolf", "sheep", "corn", "corn", "dog"],
    startAcross: ["corn"],
    minTrips: 6,
    minBroughtBack: 0,
    score: 6.5,
  },
  {
    id: "lion-and-geese",
    seats: 2,
    items: ["fox", "goose", "goose", "elephant", "lion"],
    minTrips: 7,
    minBroughtBack: 0,
    score: 6.5,
  },
  {
    id: "classic",
    seats: 1,
    items: ["wolf", "sheep", "corn"],
    minTrips: 7,
    minBroughtBack: 1,
    score: 6.6,
  },
  {
    id: "hen-and-cheeses",
    seats: 2,
    items: ["hen", "cat", "mouse", "cheese", "cheese"],
    minTrips: 5,
    minBroughtBack: 1,
    score: 6.7,
  },
  {
    id: "dog-cat-elephant",
    seats: 2,
    items: ["dog", "cat", "mouse", "elephant"],
    minTrips: 5,
    minBroughtBack: 1,
    score: 6.7,
  },
  {
    id: "lion-wolf-elephant-owl",
    seats: 2,
    items: ["wolf", "elephant", "owl", "lion"],
    minTrips: 5,
    minBroughtBack: 1,
    score: 6.8,
  },
  {
    id: "sparrow-and-chicks",
    seats: 2,
    items: ["corn", "cow", "cow", "chick", "chick", "sparrow"],
    minTrips: 7,
    minBroughtBack: 0,
    score: 6.8,
  },
  {
    id: "skunk-wolves-fox",
    seats: 3,
    items: ["wolf", "wolf", "sheep", "fox", "hen", "skunk"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 6.8,
  },
  {
    id: "chain-cow",
    seats: 2,
    items: ["dog", "cat", "mouse", "cheese", "cow"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 6.8,
  },
  {
    id: "geese-one-seat",
    seats: 1,
    items: ["fox", "goose", "goose"],
    minTrips: 7,
    minBroughtBack: 1,
    score: 7,
  },
  {
    id: "lion-dog-elephant",
    seats: 2,
    items: ["wolf", "sheep", "dog", "elephant", "lion"],
    minTrips: 7,
    minBroughtBack: 0,
    score: 6.9,
  },
  {
    id: "two-wolves-dog",
    seats: 1,
    items: ["wolf", "wolf", "sheep", "sheep", "dog"],
    minTrips: 9,
    minBroughtBack: 0,
    score: 7,
  },
  {
    id: "wolf-mouse-chick",
    seats: 2,
    items: ["wolf", "sheep", "mouse", "cheese", "chick"],
    minTrips: 5,
    minBroughtBack: 1,
    score: 7.1,
  },
  {
    id: "lion-and-roosters",
    seats: 3,
    items: ["corn", "corn", "rooster", "rooster", "lion"],
    minTrips: 5,
    minBroughtBack: 2,
    score: 6.9,
  },
  {
    id: "farm-dog-chick",
    seats: 2,
    items: ["wolf", "sheep", "corn", "hen", "dog", "chick"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 7.2,
  },
  {
    id: "two-chains-cow",
    seats: 3,
    items: ["wolf", "sheep", "corn", "cat", "mouse", "cheese", "cow"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 7.1,
  },
  {
    id: "lion-cat-cow-chick",
    seats: 3,
    items: ["cat", "cow", "chick", "lion"],
    minTrips: 5,
    minBroughtBack: 2,
    score: 6.9,
  },
  {
    id: "wolves-and-hen",
    seats: 2,
    items: ["wolf", "wolf", "sheep", "corn", "hen"],
    minTrips: 5,
    minBroughtBack: 1,
    score: 7.2,
  },
  {
    id: "skunk-cat-cow",
    seats: 2,
    items: ["cat", "cow", "chick", "skunk"],
    minTrips: 7,
    minBroughtBack: 1,
    score: 7,
  },
  {
    id: "hen-and-chicks",
    seats: 2,
    items: ["corn", "hen", "cat", "chick", "chick"],
    minTrips: 5,
    minBroughtBack: 1,
    score: 7.1,
  },
  {
    id: "trade-owl-and-geese",
    seats: 1,
    items: ["fox", "goose", "goose", "owl"],
    startAcross: ["fox", "goose"],
    minTrips: 8,
    minBroughtBack: 1,
    score: 7.2,
  },
  {
    id: "lion-skunk-elephant",
    seats: 3,
    items: ["cat", "mouse", "skunk", "elephant", "lion"],
    minTrips: 7,
    minBroughtBack: 1,
    score: 7.6,
  },
  {
    id: "skunk-wolves-corn",
    seats: 3,
    items: ["wolf", "wolf", "sheep", "corn", "corn", "skunk"],
    minTrips: 5,
    minBroughtBack: 1,
    score: 7.2,
  },
  {
    id: "sparrow-lion-two-seats",
    seats: 2,
    items: ["cat", "cow", "lion", "sparrow"],
    minTrips: 5,
    minBroughtBack: 2,
    score: 7.4,
  },
  {
    id: "dog-and-mouse",
    seats: 1,
    items: ["wolf", "sheep", "dog", "mouse", "cheese"],
    minTrips: 9,
    minBroughtBack: 0,
    score: 7.5,
  },
  {
    id: "hen-and-roosters",
    seats: 2,
    items: ["corn", "hen", "rooster", "rooster"],
    minTrips: 5,
    minBroughtBack: 2,
    score: 7.5,
  },
  {
    id: "hen-dog-three-chicks",
    seats: 2,
    items: ["hen", "dog", "cat", "chick", "chick", "chick"],
    minTrips: 7,
    minBroughtBack: 1,
    score: 7.5,
  },
  {
    id: "hen-cat-mouse-chick",
    seats: 2,
    items: ["corn", "hen", "cat", "mouse", "chick"],
    minTrips: 5,
    minBroughtBack: 1,
    score: 7.6,
  },
  {
    id: "fox-cats-geese",
    seats: 3,
    items: ["fox", "cat", "cat", "mouse", "cheese", "cheese", "goose", "goose"],
    minTrips: 5,
    minBroughtBack: 1,
    score: 7.7,
  },
  {
    id: "skunk-farm-geese",
    seats: 2,
    items: ["sheep", "corn", "fox", "skunk", "goose", "goose"],
    minTrips: 7,
    minBroughtBack: 1,
    score: 7.8,
  },
  {
    id: "two-hens-chick-cow",
    seats: 2,
    items: ["sheep", "corn", "hen", "hen", "cow", "chick"],
    minTrips: 9,
    minBroughtBack: 1,
    score: 8.3,
  },
  {
    id: "classic-cat-owl",
    seats: 2,
    items: ["wolf", "sheep", "corn", "cat", "owl"],
    minTrips: 5,
    minBroughtBack: 1,
    score: 7.5,
  },
  {
    id: "lion-and-owl",
    seats: 2,
    items: ["sheep", "corn", "elephant", "owl", "lion"],
    minTrips: 7,
    minBroughtBack: 1,
    score: 7.9,
  },
  {
    id: "skunk-two-dogs",
    seats: 3,
    items: ["dog", "dog", "cat", "chick", "chick", "skunk"],
    minTrips: 7,
    minBroughtBack: 1,
    score: 7.9,
  },
  {
    id: "dog-and-cat",
    seats: 1,
    items: ["wolf", "sheep", "dog", "cat"],
    minTrips: 9,
    minBroughtBack: 1,
    score: 8.1,
  },
  {
    id: "two-chicks-farm",
    seats: 3,
    items: ["wolf", "sheep", "sheep", "corn", "corn", "hen", "chick", "chick"],
    minTrips: 5,
    minBroughtBack: 0,
    score: 8.3,
  },
  {
    id: "lion-sheep-hens",
    seats: 3,
    items: ["sheep", "sheep", "corn", "hen", "hen", "lion"],
    minTrips: 5,
    minBroughtBack: 2,
    score: 7.7,
  },
  {
    id: "trade-roosters-and-corn",
    seats: 2,
    items: ["corn", "skunk", "rooster", "rooster", "owl"],
    startAcross: ["corn"],
    minTrips: 5,
    minBroughtBack: 2,
    score: 8.0,
  },
  {
    id: "roosters-dog-cow",
    seats: 3,
    items: ["corn", "dog", "cat", "cow", "rooster", "rooster"],
    minTrips: 5,
    minBroughtBack: 2,
    score: 8.5,
  },
  {
    id: "elephant-two-cheeses",
    seats: 2,
    items: ["mouse", "mouse", "cheese", "cheese", "elephant"],
    minTrips: 7,
    minBroughtBack: 2,
    score: 8.5,
  },
  {
    id: "lion-two-mice-elephant",
    seats: 2,
    items: ["mouse", "mouse", "elephant", "lion"],
    minTrips: 7,
    minBroughtBack: 2,
    score: 7.9,
  },
  {
    id: "dog-cat-chick-cow",
    seats: 2,
    items: ["wolf", "sheep", "dog", "cat", "cow", "chick"],
    minTrips: 7,
    minBroughtBack: 1,
    score: 8.5,
  },
  {
    id: "lion-cats-cheese-elephant",
    seats: 3,
    items: ["cat", "cat", "mouse", "cheese", "elephant", "lion"],
    minTrips: 5,
    minBroughtBack: 2,
    score: 8.3,
  },
  {
    id: "fox-cat-geese",
    seats: 1,
    items: ["fox", "cat", "mouse", "goose", "goose"],
    minTrips: 11,
    minBroughtBack: 1,
    score: 8.5,
  },
  {
    id: "corn-hens-owl-two-seats",
    seats: 2,
    items: ["corn", "corn", "hen", "hen", "owl"],
    minTrips: 7,
    minBroughtBack: 2,
    score: 8.6,
  },
  {
    id: "lion-dog-chain",
    seats: 3,
    items: ["wolf", "sheep", "dog", "cat", "mouse", "lion"],
    minTrips: 5,
    minBroughtBack: 2,
    score: 8.4,
  },
  {
    id: "double-classic",
    seats: 2,
    items: ["wolf", "wolf", "sheep", "sheep", "corn", "corn"],
    minTrips: 7,
    minBroughtBack: 2,
    score: 8.6,
  },
  {
    id: "fox-cat-cow",
    seats: 2,
    items: ["fox", "hen", "cat", "mouse", "cheese", "cow"],
    minTrips: 7,
    minBroughtBack: 1,
    score: 8.6,
  },
  {
    id: "lion-geese-corn",
    seats: 2,
    items: ["corn", "fox", "goose", "goose", "lion"],
    minTrips: 7,
    minBroughtBack: 2,
    score: 8.4,
  },
  {
    id: "trade-cat-and-mouse",
    seats: 2,
    items: ["cat", "mouse", "cheese", "cheese", "elephant"],
    startAcross: ["cat"],
    minTrips: 7,
    minBroughtBack: 2,
    score: 8.8,
  },
  {
    id: "dog-chain",
    seats: 2,
    items: ["wolf", "sheep", "dog", "cat", "mouse", "cheese"],
    minTrips: 7,
    minBroughtBack: 1,
    score: 8.9,
  },
  {
    id: "dog-cat-mouse",
    seats: 1,
    items: ["wolf", "sheep", "dog", "cat", "mouse"],
    minTrips: 11,
    minBroughtBack: 1,
    score: 8.9,
  },
  {
    id: "sparrow-wolf-skunk",
    seats: 2,
    items: ["wolf", "corn", "cat", "cow", "cow", "skunk", "sparrow"],
    minTrips: 7,
    minBroughtBack: 1,
    score: 8.9,
  },
  {
    id: "lion-corn-mice",
    seats: 3,
    items: ["sheep", "corn", "mouse", "mouse", "elephant", "lion"],
    minTrips: 5,
    minBroughtBack: 2,
    score: 9,
  },
  {
    id: "hens-and-elephant",
    seats: 2,
    items: ["fox", "hen", "hen", "mouse", "elephant"],
    minTrips: 7,
    minBroughtBack: 2,
    score: 9,
  },
  {
    id: "geese-and-owl",
    seats: 1,
    items: ["fox", "goose", "goose", "owl"],
    minTrips: 11,
    minBroughtBack: 2,
    score: 9.1,
  },
  {
    id: "double-chick",
    seats: 2,
    items: ["wolf", "wolf", "sheep", "sheep", "corn", "chick"],
    minTrips: 7,
    minBroughtBack: 2,
    score: 9.5,
  },
  {
    id: "lion-skunk-corn",
    seats: 2,
    items: ["sheep", "corn", "corn", "skunk", "lion"],
    minTrips: 7,
    minBroughtBack: 2,
    score: 9,
  },
  {
    id: "cats-and-hen",
    seats: 3,
    items: ["corn", "hen", "cat", "cat", "cat", "chick", "chick"],
    minTrips: 5,
    minBroughtBack: 2,
    score: 9.1,
  },
  {
    id: "skunk-three-cats",
    seats: 2,
    items: ["cat", "cat", "cat", "chick", "chick", "skunk"],
    minTrips: 9,
    minBroughtBack: 2,
    score: 9.2,
  },
  {
    id: "dog-three-cats",
    seats: 2,
    items: ["dog", "cat", "cat", "cat", "cheese", "chick"],
    minTrips: 7,
    minBroughtBack: 2,
    score: 9.2,
  },
  {
    id: "lion-sheep-owl",
    seats: 3,
    items: ["sheep", "sheep", "corn", "corn", "owl", "lion"],
    minTrips: 5,
    minBroughtBack: 3,
    score: 9.4,
  },
  {
    id: "farm",
    seats: 2,
    items: ["wolf", "sheep", "corn", "fox", "hen"],
    minTrips: 7,
    minBroughtBack: 2,
    score: 9.4,
  },
  {
    id: "geese-corn-cow",
    seats: 2,
    items: ["corn", "fox", "mouse", "cheese", "cow", "goose", "goose"],
    minTrips: 9,
    minBroughtBack: 1,
    score: 9.5,
  },
  {
    id: "two-chains",
    seats: 2,
    items: ["wolf", "sheep", "corn", "cat", "mouse", "cheese"],
    minTrips: 7,
    minBroughtBack: 2,
    score: 9.6,
  },
  {
    id: "dogs-and-cats",
    seats: 2,
    items: ["wolf", "sheep", "dog", "dog", "cat", "cat"],
    minTrips: 7,
    minBroughtBack: 2,
    score: 9.8,
  },
  {
    id: "dog-two-mice",
    seats: 2,
    items: ["hen", "dog", "cat", "mouse", "mouse", "cheese"],
    minTrips: 7,
    minBroughtBack: 2,
    score: 9.9,
  },
  {
    id: "trade-wolf",
    seats: 1,
    items: ["wolf", "sheep", "corn", "corn", "dog"],
    startAcross: ["wolf"],
    minTrips: 11,
    minBroughtBack: 2,
    score: 9.8,
  },
  {
    id: "lion-dog-cat",
    seats: 2,
    items: ["wolf", "sheep", "dog", "cat", "lion"],
    minTrips: 7,
    minBroughtBack: 3,
    score: 10,
  },
  {
    id: "finale",
    seats: 2,
    items: ["wolf", "wolf", "sheep", "sheep", "corn", "cow", "cow"],
    minTrips: 11,
    minBroughtBack: 2,
    score: 10,
  },
  {
    id: "three-cats-chick",
    seats: 2,
    items: ["cat", "cat", "cat", "chick"],
    minTrips: 7,
    minBroughtBack: 4,
    score: 10,
  },
  {
    id: "skunk-farm",
    seats: 2,
    items: ["wolf", "sheep", "sheep", "corn", "hen", "skunk"],
    minTrips: 9,
    minBroughtBack: 2,
    score: 9.9,
  },
  {
    id: "lion-dog-mice-cheese",
    seats: 3,
    items: ["dog", "cat", "mouse", "mouse", "cheese", "lion"],
    minTrips: 5,
    minBroughtBack: 3,
    score: 10.2,
  },
  {
    id: "elephant-cow-skunk",
    seats: 2,
    items: ["mouse", "mouse", "cheese", "cow", "skunk", "elephant"],
    minTrips: 9,
    minBroughtBack: 2,
    score: 10.2,
  },
  {
    id: "sparrow-corn-lion",
    seats: 2,
    items: ["corn", "cat", "cow", "lion", "sparrow"],
    minTrips: 7,
    minBroughtBack: 3,
    score: 10.2,
  },
  {
    id: "cats-skunk-owl",
    seats: 2,
    items: ["dog", "cat", "cat", "cow", "skunk", "owl"],
    minTrips: 9,
    minBroughtBack: 2,
    score: 10.3,
  },
  {
    id: "chick-mouse-cow",
    seats: 2,
    items: ["wolf", "wolf", "sheep", "corn", "mouse", "cheese", "cow", "chick"],
    minTrips: 9,
    minBroughtBack: 1,
    score: 10.5,
  },
  {
    id: "mice-chicks-cow",
    seats: 2,
    items: ["cat", "mouse", "mouse", "cheese", "cow", "chick", "chick"],
    minTrips: 9,
    minBroughtBack: 2,
    score: 10.4,
  },
  {
    id: "lion-cow-skunk-owl",
    seats: 2,
    items: ["cow", "skunk", "owl", "lion"],
    minTrips: 9,
    minBroughtBack: 4,
    score: 10.6,
  },
  {
    id: "lion-mice-chick",
    seats: 2,
    items: ["mouse", "mouse", "chick", "elephant", "lion"],
    minTrips: 9,
    minBroughtBack: 3,
    score: 10.1,
  },
  {
    id: "sparrow-two-mice",
    seats: 2,
    items: ["cat", "mouse", "mouse", "cheese", "cow", "cow", "sparrow"],
    minTrips: 9,
    minBroughtBack: 2,
    score: 10.7,
  },
  {
    id: "farm-dog",
    seats: 2,
    items: ["wolf", "sheep", "corn", "hen", "dog", "cat"],
    minTrips: 7,
    minBroughtBack: 2,
    score: 10.7,
  },
  {
    id: "two-dogs-cow",
    seats: 2,
    items: ["dog", "dog", "cat", "mouse", "cheese", "cheese", "cow"],
    minTrips: 9,
    minBroughtBack: 2,
    score: 10.9,
  },
  {
    id: "chick-and-mice",
    seats: 2,
    items: [
      "wolf",
      "wolf",
      "sheep",
      "corn",
      "mouse",
      "mouse",
      "cheese",
      "chick",
    ],
    minTrips: 9,
    minBroughtBack: 2,
    score: 11.6,
  },
  {
    id: "lion-big-loop",
    seats: 3,
    items: ["dog", "dog", "cat", "mouse", "mouse", "elephant", "lion"],
    minTrips: 7,
    minBroughtBack: 3,
    score: 11.1,
  },
  {
    id: "chicks-and-cheese",
    seats: 2,
    items: ["cat", "mouse", "cheese", "cheese", "chick", "chick", "chick"],
    minTrips: 9,
    minBroughtBack: 3,
    score: 11,
  },
  {
    id: "two-cats-cow",
    seats: 2,
    items: ["hen", "cat", "cat", "mouse", "cheese", "cow", "chick"],
    minTrips: 9,
    minBroughtBack: 2,
    score: 11.1,
  },
  {
    id: "farm-chicks-cheese",
    seats: 2,
    items: [
      "sheep",
      "corn",
      "hen",
      "cat",
      "cheese",
      "cheese",
      "chick",
      "chick",
    ],
    minTrips: 9,
    minBroughtBack: 2,
    score: 11.3,
  },
  {
    id: "roosters-and-elephant",
    seats: 3,
    items: ["corn", "hen", "mouse", "rooster", "rooster", "elephant"],
    minTrips: 7,
    minBroughtBack: 4,
    score: 11.6,
  },
  {
    id: "dog-skunk-owl",
    seats: 2,
    items: ["wolf", "sheep", "hen", "dog", "cat", "skunk", "owl"],
    minTrips: 9,
    minBroughtBack: 2,
    score: 11.6,
  },
  {
    id: "trade-lion-hen-cat",
    seats: 2,
    items: ["hen", "cat", "cow", "skunk", "lion"],
    startAcross: ["cow", "skunk"],
    minTrips: 9,
    minBroughtBack: 4,
    score: 11.6,
  },
  {
    id: "geese-chain-cow",
    seats: 2,
    items: ["corn", "fox", "cat", "mouse", "cheese", "cow", "goose", "goose"],
    minTrips: 11,
    minBroughtBack: 2,
    score: 11.7,
  },
  {
    id: "geese-and-hens",
    seats: 3,
    items: ["corn", "corn", "fox", "hen", "hen", "cat", "goose", "goose"],
    minTrips: 7,
    minBroughtBack: 3,
    score: 11.8,
  },
  {
    id: "skunk-two-chains",
    seats: 3,
    items: ["dog", "cat", "cat", "mouse", "mouse", "cheese", "cheese", "skunk"],
    minTrips: 7,
    minBroughtBack: 3,
    score: 11.8,
  },
  {
    id: "hens-cats-chicks",
    seats: 3,
    items: ["corn", "hen", "hen", "cat", "cat", "mouse", "chick", "chick"],
    minTrips: 7,
    minBroughtBack: 3,
    score: 12,
  },
  {
    id: "hens-dog-chick-cow",
    seats: 2,
    items: ["corn", "hen", "hen", "dog", "cat", "cheese", "cow", "chick"],
    minTrips: 11,
    minBroughtBack: 2,
    score: 12.2,
  },
  {
    id: "farm-wolves-cow",
    seats: 2,
    items: ["wolf", "wolf", "sheep", "corn", "hen", "dog", "cat", "cow"],
    minTrips: 11,
    minBroughtBack: 2,
    score: 12.3,
  },
  {
    id: "farm-cats-cow",
    seats: 2,
    items: ["wolf", "sheep", "dog", "cat", "cat", "cheese", "cow", "chick"],
    minTrips: 11,
    minBroughtBack: 2,
    score: 12.3,
  },
  {
    id: "elephant-cats-cheeses",
    seats: 2,
    items: ["dog", "cat", "cat", "mouse", "cheese", "cheese", "elephant"],
    minTrips: 11,
    minBroughtBack: 4,
    score: 12.4,
  },
  {
    id: "trade-lion-and-chick",
    seats: 2,
    items: ["cow", "cow", "chick", "lion"],
    startAcross: ["chick"],
    minTrips: 13,
    minBroughtBack: 5,
    score: 12.4,
  },
  {
    id: "dog-mouse-cheeses",
    seats: 2,
    items: ["wolf", "sheep", "hen", "dog", "cat", "mouse", "cheese", "cheese"],
    minTrips: 9,
    minBroughtBack: 2,
    score: 12.5,
  },
  {
    id: "farm-chick-cow",
    seats: 2,
    items: ["wolf", "wolf", "sheep", "corn", "corn", "hen", "cow", "chick"],
    minTrips: 11,
    minBroughtBack: 3,
    score: 12.5,
  },
  {
    id: "dog-two-cats-mice",
    seats: 3,
    items: ["wolf", "sheep", "dog", "cat", "cat", "mouse", "mouse", "cheese"],
    minTrips: 7,
    minBroughtBack: 3,
    score: 12.5,
  },
  {
    id: "hens-dog-mice",
    seats: 3,
    items: ["corn", "hen", "hen", "dog", "cat", "mouse", "mouse", "cheese"],
    minTrips: 7,
    minBroughtBack: 3,
    score: 12.6,
  },
  {
    id: "roosters-and-owl",
    seats: 3,
    items: ["corn", "hen", "cat", "cow", "rooster", "rooster", "owl"],
    minTrips: 7,
    minBroughtBack: 4,
    score: 12.8,
  },
  {
    id: "farm-two-dogs",
    seats: 3,
    items: ["wolf", "sheep", "corn", "hen", "dog", "dog", "cat", "cat"],
    minTrips: 7,
    minBroughtBack: 3,
    score: 12.9,
  },
  {
    id: "two-hens-two-wolves",
    seats: 2,
    items: ["wolf", "wolf", "sheep", "corn", "hen", "hen", "cheese", "chick"],
    minTrips: 11,
    minBroughtBack: 3,
    score: 12.9,
  },
  {
    id: "roosters-cats-chick",
    seats: 3,
    items: [
      "corn",
      "corn",
      "cat",
      "cat",
      "cheese",
      "chick",
      "rooster",
      "rooster",
    ],
    minTrips: 7,
    minBroughtBack: 4,
    score: 12.9,
  },
  {
    id: "roosters-three-chicks",
    seats: 2,
    items: ["corn", "corn", "chick", "chick", "chick", "rooster", "rooster"],
    minTrips: 11,
    minBroughtBack: 5,
    score: 13.1,
  },
  {
    id: "roosters-two-sheep",
    seats: 2,
    items: ["wolf", "sheep", "sheep", "corn", "dog", "rooster", "rooster"],
    minTrips: 11,
    minBroughtBack: 5,
    score: 13.3,
  },
  {
    id: "roosters-farm",
    seats: 3,
    items: [
      "corn",
      "hen",
      "dog",
      "mouse",
      "cheese",
      "cheese",
      "rooster",
      "rooster",
    ],
    minTrips: 7,
    minBroughtBack: 4,
    score: 13.5,
  },
  {
    id: "roosters-wolves-cow",
    seats: 3,
    items: [
      "wolf",
      "wolf",
      "sheep",
      "corn",
      "corn",
      "cow",
      "rooster",
      "rooster",
    ],
    minTrips: 9,
    minBroughtBack: 5,
    score: 13.6,
  },
  {
    id: "roosters-hens-cow",
    seats: 3,
    items: ["corn", "corn", "hen", "hen", "cow", "chick", "rooster", "rooster"],
    minTrips: 9,
    minBroughtBack: 5,
    score: 13.7,
  },
  {
    id: "roosters-guard-dog",
    seats: 2,
    items: ["wolf", "sheep", "corn", "dog", "mouse", "rooster", "rooster"],
    minTrips: 11,
    minBroughtBack: 5,
    score: 13.9,
  },
  {
    id: "lion-guard-dog-skunk",
    seats: 2,
    items: ["wolf", "sheep", "corn", "dog", "cow", "skunk", "lion"],
    minTrips: 13,
    minBroughtBack: 5,
    score: 14.1,
  },
  {
    id: "sparrow-cats-cows-lion",
    seats: 2,
    items: ["cat", "cat", "cow", "cow", "lion", "sparrow"],
    minTrips: 11,
    minBroughtBack: 6,
    score: 14.2,
  },
  {
    id: "lion-cows-chicks",
    seats: 2,
    items: ["mouse", "cheese", "cow", "cow", "chick", "chick", "lion"],
    minTrips: 13,
    minBroughtBack: 5,
    score: 14.2,
  },
  {
    id: "lion-cats-cows-owl",
    seats: 3,
    items: ["dog", "cat", "cat", "cow", "cow", "owl", "lion"],
    minTrips: 9,
    minBroughtBack: 6,
    score: 14.4,
  },
  {
    id: "lion-cheeses-cows",
    seats: 2,
    items: ["mouse", "cheese", "cheese", "cow", "cow", "lion"],
    minTrips: 13,
    minBroughtBack: 6,
    score: 14.7,
  },
  {
    id: "farm-skunk-owl",
    seats: 2,
    items: ["wolf", "sheep", "hen", "dog", "cat", "cow", "skunk", "owl"],
    minTrips: 13,
    minBroughtBack: 4,
    score: 14.8,
  },
  {
    id: "lion-roosters-mouse",
    seats: 3,
    items: ["corn", "corn", "mouse", "cow", "rooster", "rooster", "lion"],
    minTrips: 9,
    minBroughtBack: 7,
    score: 15.2,
  },
  {
    id: "lion-geese-mice",
    seats: 2,
    items: ["fox", "cat", "mouse", "mouse", "goose", "goose", "lion"],
    minTrips: 13,
    minBroughtBack: 7,
    score: 15.3,
  },
  {
    id: "lion-dogs-hen-cat",
    seats: 2,
    items: ["wolf", "sheep", "hen", "dog", "dog", "cat", "lion"],
    minTrips: 13,
    minBroughtBack: 7,
    score: 15.6,
  },
  {
    id: "lion-geese-owl",
    seats: 2,
    items: ["fox", "cat", "goose", "goose", "owl", "lion"],
    minTrips: 13,
    minBroughtBack: 8,
    score: 15.9,
  },
];

/* From what age many children can start on such levels alone: a guess (0005). */
const MIN_AGES: Record<Difficulty, number> = {
  Easy: 5,
  Medium: 8,
  Hard: 10,
  "Very hard": 12,
};

export function minAgeOf(level: number): number {
  const { score } = LEVELS[level];
  const age = MIN_AGES[difficultyOf(score)];

  /* The hardest of the easy levels get a step of their own. */
  return score >= 4 ? Math.max(age, 6) : age;
}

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

/*
 * The first level where the two sides trade places teaches it: an arrow leads
 * from the one across to its faded picture, until the level is won (0001).
 */
export const SWAP_LESSON_LEVEL = LEVELS.findIndex(
  ({ startAcross }) => startAcross,
);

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
function placesTaken(level: number, items: readonly number[]): number {
  const kinds = LEVELS[level].items;

  return items.reduce((sum, item) => sum + ITEM_SEATS[kinds[item]], 0);
}

/* Who rides on whom in the boat, if anyone. A level has one rider at most. */
export function rideOf(
  level: number,
  aboard: readonly number[],
): { rider: number; carrier: number } | null {
  const kinds = LEVELS[level].items;
  const rider = aboard.find((item) => ridesOnCow(kinds[item]));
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
 * and has none, or shuns it and has some.
 */
export function whyStuck(
  level: number,
  aboard: readonly number[],
): "lonely" | "crowded" | null {
  const kinds = aboard.map((item) => LEVELS[level].items[item]);
  // The one who needs or shuns company counts itself.
  const companyCount = kinds.filter(isCompany).length;
  if (companyCount > 1 && kinds.some(shunsCompany)) return "crowded";

  const isLonely = companyCount === 1 && kinds.some(needsCompany);

  return isLonely ? "lonely" : null;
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

export type Eaten = { pair: EatingPair; eater: number; prey: number };

/* What happens on a shore without the captain: the first pair found, if any. */
export function findEaten(
  level: number,
  shore: readonly number[],
): Eaten | null {
  const kinds = LEVELS[level].items;

  for (const pair of EATING_PAIRS) {
    const eater = shore.find((item) => kinds[item] === pair.eater);
    const prey = shore.find(
      (item) => item !== eater && kinds[item] === pair.prey,
    );
    const isGuarded = shore.some(
      (item) => item !== prey && kinds[item] === guardOf(pair),
    );
    if (eater !== undefined && prey !== undefined && !isGuarded) {
      return { pair, eater, prey };
    }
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
  | { type: "crowd"; owl: number }
  | { type: "scare"; lion: number; scared: number[] };

/* The lion on this shore and everyone it scares off, if it does. */
function findScare(
  level: number,
  shore: readonly number[],
): { lion: number; scared: number[] } | null {
  const kinds = LEVELS[level].items;
  const lion = shore.find((item) => scaresOthers(kinds[item]));
  if (lion === undefined) return null;
  if (shore.some((item) => calmsLion(kinds[item]))) return null;

  const scared = othersBeside(level, shore, lion);

  return scared.length > 0 ? { lion, scared } : null;
}

/* Who brings the loss about, and so gets the warning sign (0007). */
export function culpritOf(loss: Loss): number {
  switch (loss.type) {
    case "pair":
      return loss.eater;
    case "crowd":
      return loss.owl;
    case "scare":
      return loss.lion;
  }
}

/* What goes wrong on a shore without the captain, if anything. */
export function findLoss(level: number, shore: readonly number[]): Loss | null {
  // First, as everyone runs from the lion before they can do anything else.
  const scare = findScare(level, shore);
  if (scare) return { type: "scare", ...scare };

  const eaten = findEaten(level, shore);
  if (eaten) return { type: "pair", ...eaten };

  const owl = shore.find(
    (item) =>
      fearsCrowds(LEVELS[level].items[item]) &&
      othersBeside(level, shore, item).length > MAX_OTHERS,
  );

  return owl === undefined ? null : { type: "crowd", owl };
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
 * Three stars for the fewest trips without bringing back more than needed, two
 * for up to two more trips, else one (0003). The boat ends on the far side, so
 * a win takes an odd number of trips and the next best is always two more. Where
 * the two sides trade places it may end on either, so there it can be one more.
 */
export function starsFor(level: number, { trips, broughtBack }: Win): number {
  const { minTrips, minBroughtBack } = LEVELS[level];
  if (trips <= minTrips && broughtBack <= minBroughtBack) return 3;

  return trips <= minTrips + 2 ? 2 : 1;
}

/* A shore's size in cells, where two rows make the items largest. */
export const SHORE_COLUMNS = 5;
/* On a short phone, for levels that need more than five. */
export const SHORT_PHONE_COLUMNS = 6;
export const SHORE_ROWS = 2;

/* The columns that put all of a level's items in one row, for landscape windows. */
export function oneRowColumns(level: number): number {
  const everyone = [...LEVELS[level].items.keys()];

  return Math.max(SHORE_COLUMNS, placesTaken(level, everyone));
}

/* One row for up to six seats' worth of items, else two. */
export function shortPhoneColumns(level: number): number {
  return Math.min(SHORT_PHONE_COLUMNS, oneRowColumns(level));
}

/* An item's place on a shore, in cells from its top left; `x` may be a half. */
export type Cell = { x: number; row: number };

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

/*
 * Every item's place, by index in the level. A kind takes the first row with
 * room for all of it. Rows are then centred.
 */
export function placeLineUp(
  level: number,
  lineUp: readonly number[],
  columns: number,
): Cell[] {
  const { items } = LEVELS[level];
  const cells: Cell[] = [];
  const rowWidths: number[] = [];

  for (const kind of new Set(lineUp.map((item) => items[item]))) {
    const group = lineUp.filter((item) => items[item] === kind);
    const groupWidth = placesTaken(level, group);
    let row = rowWidths.findIndex((width) => width + groupWidth <= columns);
    if (row === -1) row = rowWidths.push(0) - 1;

    for (const item of group) {
      cells[item] = { x: rowWidths[row], row };
      rowWidths[row] += ITEM_SEATS[kind];
    }
  }

  return cells.map(({ x, row }) => ({
    x: x + (columns - rowWidths[row]) / 2,
    row,
  }));
}
