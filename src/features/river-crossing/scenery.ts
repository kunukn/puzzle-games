import {
  cryptoRandomInt,
  shuffle,
  type RandomInt,
} from "@/features/game-shell/random";
import { SHORE_COLUMNS } from "./logic";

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
  | "snowyMorning";

export type DecorationKind =
  | "flower"
  | "daisy"
  | "grass"
  | "stone"
  | "reed"
  | "mushroom"
  | "snowyGrass"
  | "snowyStone";

export type Visitor = "fish" | "duck" | "butterfly";

export type Fall = "rain" | "storm" | "snow" | "lightSnow";

type LookConfig = {
  grass: string;
  sand: string;
  /* One is drawn per scene. */
  waters: readonly string[];
  wave: string;
  flag: string;
  fall?: Fall;
  hasCloudShadow?: boolean;
  /* Rocks the boat and shakes the flag. */
  isWindy?: boolean;
  plants: readonly DecorationKind[];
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
    visitors: ["fish", "duck", "butterfly"],
  },
  sunny: {
    grass: "#a3d977",
    sand: "#fde68a",
    waters: ["#7dd3fc", "#7ddfe8", "#93c5fd"],
    wave: "#e0f2fe",
    flag: RED,
    plants: SUMMER_PLANTS,
    visitors: ["fish", "duck", "butterfly"],
  },
  afternoon: {
    grass: "#cdd272",
    sand: "#fccf85",
    waters: ["#7cc9dc", "#86c5ee", "#7fd0c4"],
    wave: "#fef3c7",
    flag: RED,
    plants: [...SUMMER_PLANTS, "mushroom"],
    visitors: ["fish", "duck", "butterfly"],
  },
  cloudy: {
    grass: "#9cc488",
    sand: "#e6d8ab",
    waters: ["#93bdd4"],
    wave: "#e2eef5",
    flag: RED,
    hasCloudShadow: true,
    plants: [...SUMMER_PLANTS, "mushroom"],
    visitors: ["fish", "duck"],
  },
  rain: {
    grass: "#8bb87a",
    sand: "#d6c493",
    waters: ["#82b1cb"],
    wave: "#d8e8f1",
    flag: DEEP_RED,
    fall: "rain",
    plants: ["mushroom", "grass", "stone", "reed"],
    visitors: ["fish", "duck"],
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
    visitors: ["fish"],
  },
  snow: {
    grass: "#d3e2f0",
    sand: "#b7cadd",
    waters: ["#8fc3e6"],
    wave: "#f8fafc",
    flag: RED,
    fall: "snow",
    plants: ["snowyGrass", "snowyStone"],
    visitors: ["duck"],
  },
  snowyMorning: {
    grass: "#eaf2f7",
    sand: "#c3d3dd",
    waters: ["#86cfd3"],
    wave: "#f0fdfa",
    flag: RED,
    fall: "lightSnow",
    plants: ["snowyGrass", "snowyStone"],
    visitors: ["duck"],
  },
};

export const LOOK_NAMES = Object.keys(LOOKS) as Look[];

export type Decoration = {
  kind: DecorationKind;
  shore: "start" | "goal";
  /* Its middle, in cells from the left. */
  x: number;
  /* How far down the shore: 0 is its top, 1 its bottom. */
  depth: number;
};

export type Scenery = {
  look: Look;
  water: string;
  decorations: readonly Decoration[];
  visitor: Visitor;
};

const PLANTS_PER_SHORE = 4;
const PLANT_SPOTS = 9;
/* The goal's flag stands right of this. */
const FLAG_X = 4.1;

function drawDecorations(
  shore: Decoration["shore"],
  plants: readonly DecorationKind[],
  randomInt: RandomInt,
): Decoration[] {
  const gap = SHORE_COLUMNS / PLANT_SPOTS;
  const spots = Array.from(
    { length: PLANT_SPOTS },
    (_, spot) => (spot + 0.5) * gap,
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

/* A new scene with the given look. */
export function drawSceneryOf(look: Look, randomInt: RandomInt): Scenery {
  const { waters, plants, visitors } = LOOKS[look];

  return {
    look,
    water: waters[randomInt(waters.length)],
    decorations: [
      ...drawDecorations("goal", plants, randomInt),
      ...drawDecorations("start", plants, randomInt),
    ],
    visitor: visitors[randomInt(visitors.length)],
  };
}

/* A new scene with any look but the last one. */
export function drawOtherScenery(
  previous: Scenery | null,
  randomInt: RandomInt,
): Scenery {
  const looks = LOOK_NAMES.filter((look) => look !== previous?.look);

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
