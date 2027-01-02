import {
  cryptoRandomInt,
  shuffle,
  type RandomInt,
} from "@/features/game-shell/random";
import { LEVELS } from "./engine/levels";

/*
 * How a level looks: weather, time of day, what grows on the shores. It never
 * says anything about the puzzle (0007).
 */
export type Look =
  | "morning"
  | "sunny"
  | "afternoon"
  | "cloudy"
  | "rain"
  | "storm"
  | "snow"
  | "snowyMorning"
  | "slowSnow"
  | "slowSnowyMorning";

export type DecorationKind =
  | "flower"
  | "daisy"
  | "grass"
  | "stone"
  | "reed"
  | "mushroom"
  | "snowyGrass"
  | "snowyStone"
  | "snowman";

/* What comes in several shapes and shades. */
const VARIED_KINDS = [
  "flower",
  "daisy",
  "grass",
  "snowyGrass",
  "stone",
  "snowyStone",
  "mushroom",
] as const satisfies DecorationKind[];

export type VariedKind = (typeof VARIED_KINDS)[number];

export type Visitor =
  | "fish"
  | "duck"
  | "butterfly"
  | "snail"
  | "ladybird"
  | "leaves"
  | "iceFloes";

export type Fall = "rain" | "storm" | "snow" | "lightSnow";

type LookConfig = {
  grass: string;
  sand: string;
  /* One is drawn per scene. */
  waters: readonly string[];
  wave: string;
  flag: string;
  fall?: Fall;
  /* The same rain or snow, at half the speed. */
  isFallSlow?: boolean;
  hasCloudShadow?: boolean;
  /* Rocks the boat and shakes the flag. */
  isWindy?: boolean;
  plants: readonly DecorationKind[];
  /* Only one, on the goal's shore, in every other scene. */
  landmark?: DecorationKind;
  /* In every other scene. */
  canHaveWaterLilies?: boolean;
  /* What stands where on the start shore; drawn from `plants` if left out. */
  startShore?: readonly Omit<Decoration, "shore">[];
  visitors: readonly Visitor[];
};

const RED = "#b91c1c";
const DEEP_RED = "#991b1b";
const SUMMER_PLANTS = [
  "flower",
  "daisy",
  "grass",
  "stone",
  "reed",
] as const satisfies DecorationKind[];

const SNOW: LookConfig = {
  grass: "#d3e2f0",
  sand: "#b7cadd",
  waters: ["#8fc3e6"],
  wave: "#f8fafc",
  flag: RED,
  fall: "snow",
  plants: ["snowyGrass", "snowyStone"],
  landmark: "snowman",
  visitors: ["duck", "iceFloes"],
};

const SNOWY_MORNING: LookConfig = {
  grass: "#eaf2f7",
  sand: "#c3d3dd",
  waters: ["#86cfd3"],
  wave: "#f0fdfa",
  flag: RED,
  fall: "lightSnow",
  plants: ["snowyGrass", "snowyStone"],
  landmark: "snowman",
  visitors: ["duck", "iceFloes"],
};

/*
 * Contrast rule (0002): the flag on the grass, and sky-950 (the empty seats at
 * 75%, the focus ring) on the grass, the sand and every water, are ≥ 3:1. That
 * is why the storm isn't darker.
 */
export const LOOKS: Record<Look, LookConfig> = {
  morning: {
    grass: "#b4d6a0",
    sand: "#fbd9bd",
    waters: ["#a9cdf0", "#b9c8f2", "#a5d8e6"],
    wave: "#fdf2f8",
    flag: RED,
    plants: SUMMER_PLANTS,
    canHaveWaterLilies: true,
    visitors: ["fish", "duck", "butterfly", "ladybird"],
  },
  sunny: {
    grass: "#a3d977",
    sand: "#fde68a",
    waters: ["#7dd3fc", "#7ddfe8", "#93c5fd"],
    wave: "#e0f2fe",
    flag: RED,
    plants: SUMMER_PLANTS,
    canHaveWaterLilies: true,
    visitors: ["fish", "duck", "butterfly", "ladybird"],
  },
  afternoon: {
    grass: "#cdd272",
    sand: "#fccf85",
    waters: ["#7cc9dc", "#86c5ee", "#7fd0c4"],
    wave: "#fef3c7",
    flag: RED,
    plants: [...SUMMER_PLANTS, "mushroom"],
    visitors: ["fish", "duck", "butterfly", "leaves"],
  },
  cloudy: {
    grass: "#9cc488",
    sand: "#e6d8ab",
    waters: ["#93bdd4"],
    wave: "#e2eef5",
    flag: RED,
    hasCloudShadow: true,
    plants: [...SUMMER_PLANTS, "mushroom"],
    visitors: ["fish", "duck", "leaves"],
  },
  rain: {
    grass: "#8bb87a",
    sand: "#d6c493",
    waters: ["#82b1cb"],
    wave: "#d8e8f1",
    flag: DEEP_RED,
    fall: "rain",
    plants: ["mushroom", "grass", "stone", "reed"],
    visitors: ["fish", "duck", "snail"],
  },
  storm: {
    grass: "#7fa877",
    sand: "#c2b189",
    waters: ["#7ba0b8"],
    wave: "#dbe7ef",
    flag: DEEP_RED,
    fall: "storm",
    hasCloudShadow: true,
    isWindy: true,
    plants: ["grass", "stone", "reed"],
    visitors: ["fish", "snail"],
  },
  snow: SNOW,
  snowyMorning: SNOWY_MORNING,
  /* Both keep the middle of the start shore free, where the animals stand. */
  slowSnow: {
    ...SNOW,
    isFallSlow: true,
    startShore: [
      { kind: "snowyStone", x: 0.05, depth: 0.9 },
      { kind: "snowyStone", x: 0.13, depth: 1 },
      { kind: "snowyGrass", x: 0.88, depth: 0 },
      { kind: "snowyGrass", x: 0.95, depth: 0.25 },
    ],
  },
  slowSnowyMorning: {
    ...SNOWY_MORNING,
    isFallSlow: true,
    startShore: [
      { kind: "snowyGrass", x: 0.05, depth: 0.1 },
      { kind: "snowyStone", x: 0.12, depth: 0 },
      { kind: "snowyGrass", x: 0.87, depth: 1 },
      { kind: "snowyStone", x: 0.95, depth: 0.85 },
    ],
  },
};

export const LOOK_NAMES = Object.keys(LOOKS) as Look[];

export type Arms = readonly [left: number, right: number];

/* The snowman's carrot, each 0 to 1: from up to down, and from bent up to bent down. */
export type Nose = { tilt: number; bend: number };

export type Decoration = {
  kind: DecorationKind;
  shore: "start" | "goal";
  /* How far along the shore its middle is: 0 is the left end, 1 the right. */
  x: number;
  /* How far down the shore: 0 is its top, 1 its bottom. */
  depth: number;
  /* The snowman's, left and right: which of `BRANCHES` (`Snowman.tsx`). */
  arms?: Arms;
  nose?: Nose;
  /* Which one it is, of `FLOWERS`, `BLADES`, `STONES` or `MUSHROOMS` (`Decorations.tsx`). */
  shape?: number;
  /* Whether the snowman looks to the left, or the plant is mirrored. */
  isTurned?: boolean;
  /* Of the snowman's scarf, the petals, the grass, a stone or a mushroom's cap, 0 to 1 (`components/coats.ts`). */
  shade?: number;
};

export type Scenery = {
  look: Look;
  water: string;
  decorations: readonly Decoration[];
  visitor: Visitor;
  /*
   * The fish's or the butterfly's, 0 to 1 (`components/coats.ts`). For the
   * duck, which one it is (`components/DuckPicture.tsx`).
   */
  visitorShade?: number;
  /* Missing in a game saved before there were any. */
  hasWaterLilies?: boolean;
};

const PLANTS_PER_SHORE = 4;
const PLANT_SPOTS = 9;
/* A shore's flag stands right of this. */
export const FLAG_X = 0.82;
/* A landmark here is drawn behind the flag, wherever that is. */
export const BEHIND_FLAG_X = 1;
/* At the back, with a little air above its head. */
const LANDMARK_DEPTH = 0.1;
/* The snowman's branches: these many with two tips, then as many with three. */
export const BRANCHES_PER_KIND = 3;
/*
 * As many flowers and mushrooms as a scene can have plants, so that no two look
 * the same: they stand out more than grass and stones.
 */
export const SHAPE_COUNTS: Record<VariedKind, number> = {
  flower: 2 * PLANTS_PER_SHORE,
  daisy: 2 * PLANTS_PER_SHORE,
  grass: 5,
  snowyGrass: 5,
  stone: 5,
  snowyStone: 5,
  mushroom: 2 * PLANTS_PER_SHORE,
};
/* Divisible by each of those, so a kind's shapes are equally likely. */
const SHAPE_STARTS = 40;
/* Those that don't always look the same. */
const COLOURFUL_VISITORS: readonly Visitor[] = ["fish", "duck", "butterfly"];

/* The middle of a plant's spot, counted from the left. */
function spotX(spot: number) {
  return (spot + 0.5) / PLANT_SPOTS;
}

function drawDecorations(
  shore: Decoration["shore"],
  plants: readonly DecorationKind[],
  randomInt: RandomInt,
): Decoration[] {
  const spots = Array.from({ length: PLANT_SPOTS }, (_, spot) =>
    spotX(spot),
  ).filter((x) => shore === "start" || x < FLAG_X);

  // One per column, so none overlap.
  return shuffle(spots, randomInt)
    .slice(0, PLANTS_PER_SHORE)
    .map((x) => ({
      kind: plants[randomInt(plants.length)],
      shore,
      x,
      depth: randomInt(101) / 100,
    }));
}

function drawShade(randomInt: RandomInt) {
  return randomInt(101) / 100;
}

function isVaried(kind: DecorationKind): kind is VariedKind {
  return VARIED_KINDS.some((varied) => varied === kind);
}

/*
 * Each kind's shapes simply count on from its first: drawn one by one, two
 * tufts, stones or mushrooms in a scene would often look the same. The two
 * flowers share their shapes, so they are counted together.
 */
function varyPlants(
  decorations: readonly Decoration[],
  randomInt: RandomInt,
): Decoration[] {
  const firstShape = randomInt(SHAPE_STARTS);
  const counts = new Map<DecorationKind, number>();

  return decorations.map((decoration) => {
    const { kind } = decoration;
    if (!isVaried(kind)) return decoration;

    const countedAs = kind === "daisy" ? "flower" : kind;
    const count = counts.get(countedAs) ?? 0;
    counts.set(countedAs, count + 1);

    return {
      ...decoration,
      shape: (firstShape + count) % SHAPE_COUNTS[kind],
      isTurned: randomInt(2) === 0,
      shade: drawShade(randomInt),
    };
  });
}

/* One arm with two tips and one with three, so that they never look mirrored. */
function drawArms(randomInt: RandomInt): Arms {
  const twoTips = randomInt(BRANCHES_PER_KIND);
  const threeTips = BRANCHES_PER_KIND + randomInt(BRANCHES_PER_KIND);

  return randomInt(2) === 0 ? [twoTips, threeTips] : [threeTips, twoTips];
}

/*
 * Puts the landmark at the left end or behind the flag, never in the middle,
 * where it draws the eye. It replaces a plant: the one in its spot, if any, so
 * that it overlaps none of the others. Always at the back, as it is smaller
 * than the animals: further down it would look like a tiny one in front.
 */
function placeLandmark(
  kind: DecorationKind,
  plants: readonly Decoration[],
  randomInt: RandomInt,
): Decoration[] {
  const x = randomInt(2) === 0 ? spotX(randomInt(2)) : BEHIND_FLAG_X;
  const replaced = plants.find((plant) => plant.x === x) ?? plants[0];
  const arms = drawArms(randomInt);
  const isTurned = randomInt(2) === 0;
  const shade = drawShade(randomInt);
  const nose = { tilt: randomInt(101) / 100, bend: randomInt(101) / 100 };

  return plants.map((plant) =>
    plant === replaced
      ? {
          ...plant,
          kind,
          x,
          depth: LANDMARK_DEPTH,
          arms,
          nose,
          isTurned,
          shade,
        }
      : plant,
  );
}

/* A new scene with the given look. */
export function drawSceneryOf(look: Look, randomInt: RandomInt): Scenery {
  const {
    waters,
    plants,
    landmark,
    canHaveWaterLilies = false,
    startShore,
    visitors,
  } = LOOKS[look];
  const goalPlants = drawDecorations("goal", plants, randomInt);
  const goalShore =
    landmark && randomInt(2) === 0
      ? placeLandmark(landmark, goalPlants, randomInt)
      : goalPlants;

  const scenery: Scenery = {
    look,
    water: waters[randomInt(waters.length)],
    decorations: varyPlants(
      [
        ...goalShore,
        ...(startShore?.map((plant) => ({
          ...plant,
          shore: "start" as const,
        })) ?? drawDecorations("start", plants, randomInt)),
      ],
      randomInt,
    ),
    visitor: visitors[randomInt(visitors.length)],
    hasWaterLilies: canHaveWaterLilies && randomInt(2) === 0,
  };

  return COLOURFUL_VISITORS.includes(scenery.visitor)
    ? { ...scenery, visitorShade: drawShade(randomInt) }
    : scenery;
}

/*
 * A new scene that doesn't look like the last one. It compares colours, not
 * names: a snowy look and its slow twin are nearly the same picture.
 */
export function drawOtherScenery(
  previous: Scenery | null,
  randomInt: RandomInt,
): Scenery {
  const looks = LOOK_NAMES.filter(
    (look) => !previous || LOOKS[look].grass !== LOOKS[previous.look].grass,
  );

  return drawSceneryOf(looks[randomInt(looks.length)], randomInt);
}

/*
 * The scene for a level that opens, with another look than the last one. The
 * first level is always sunny: it teaches the controls, so nothing distracts.
 */
export function drawScenery(
  level: number,
  previous: Scenery | null,
  randomInt: RandomInt = cryptoRandomInt,
): Scenery {
  return level === 0
    ? drawSceneryOf("sunny", randomInt)
    : drawOtherScenery(previous, randomInt);
}

/* What tells an item from the others of its kind (0002). */
export type ItemCoat = {
  /* Of its usual colour, 0 to 1 (`components/coats.ts`). */
  shade: number;
  /* Which of the kind's markings, counted around (`pictures/`). */
  marking: number;
};

export type Coats = {
  /* The captain's clothes: only a shade. */
  captain: number;
  /* By index in the level. */
  items: readonly ItemCoat[];
};

/* Everything about a game that only the eye minds. */
export type Looks = { scenery: Scenery; coats: Coats };

/* Divisible by 1 to 7, so a kind's markings are equally likely. */
const MARKING_STARTS = 420;

/*
 * Drawn once per kind and spread evenly from there, wrapping around: drawn one
 * by one, two of a kind would often look the same. The markings simply count on.
 */
export function drawCoats(level: number, randomInt: RandomInt): Coats {
  const { items } = LEVELS[level];
  const coats: ItemCoat[] = [];

  for (const kind of new Set(items)) {
    const group = [...items.keys()].filter((item) => items[item] === kind);
    const start = randomInt(100) / 100;
    const firstMarking = randomInt(MARKING_STARTS);
    for (const [position, item] of group.entries()) {
      coats[item] = {
        shade: (start + position / group.length) % 1,
        marking: firstMarking + position,
      };
    }
  }

  return { captain: randomInt(100) / 100, items: coats };
}
