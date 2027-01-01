import { seededRandomInt } from "@/features/game-shell/seededRandom";
import { markingCountOf } from "./components/ItemPicture";
import { BLADES, FLOWERS, MUSHROOMS, STONES } from "./components/Decorations";
import { BRANCHES } from "./components/Snowman";
import { LEVELS } from "./engine/levels";
import {
  BEHIND_FLAG_X,
  BRANCHES_PER_KIND,
  drawCoats,
  drawScenery,
  drawSceneryOf,
  LOOK_NAMES,
  LOOKS,
  SHAPE_COUNTS,
  type Look,
  type Scenery,
} from "./scenery";

/* The looks of many levels in a row, none of them the first. */
function playThrough(count: number) {
  const randomInt = seededRandomInt(1);
  let previous: Scenery | null = null;

  return Array.from({ length: count }, () => {
    previous = drawScenery(1, previous, randomInt);

    return previous.look;
  });
}

test("the next level never looks like the last one, and every look comes up", () => {
  const looks = playThrough(200);

  // By colour: a snowy look and its slow twin look much alike.
  const colours = looks.map((look) => LOOKS[look].grass);

  expect(
    colours.filter((colour, index) => colour === colours[index - 1]),
  ).toEqual([]);
  expect(new Set(looks)).toEqual(new Set(LOOK_NAMES));
});

test("the first level is sunny, whatever came before", () => {
  const randomInt = seededRandomInt(1);
  const looks = Array.from(
    { length: 50 },
    () => drawScenery(0, drawScenery(1, null, randomInt), randomInt).look,
  );

  expect(new Set(looks)).toEqual(new Set(["sunny"]));
});

test.each(["slowSnow", "slowSnowyMorning"] as const)(
  "%s has the same things in the same places on the start shore every time",
  (look) => {
    const randomInt = seededRandomInt(1);
    const drawStartShore = () =>
      drawSceneryOf(look, randomInt)
        .decorations.filter(({ shore }) => shore === "start")
        .map(({ kind, x, depth }) => ({ kind, x, depth }));

    expect(drawStartShore()).toHaveLength(4);
    expect(drawStartShore()).toEqual(drawStartShore());
  },
);

// Listed by hand, not read from LOOKS: that a snowman needs snow is the rule.
const SNOWY_LOOKS: Look[] = [
  "snow",
  "snowyMorning",
  "slowSnow",
  "slowSnowyMorning",
];

test.each(LOOK_NAMES)(
  "at most one snowman, on the goal's shore, and only in snow: %s",
  (look) => {
    const randomInt = seededRandomInt(1);
    const snowmen = Array.from({ length: 50 }, () =>
      drawSceneryOf(look, randomInt).decorations.filter(
        ({ kind }) => kind === "snowman",
      ),
    );

    expect(new Set(snowmen.map(({ length }) => length))).toEqual(
      new Set(SNOWY_LOOKS.includes(look) ? [0, 1] : [0]),
    );
    expect(snowmen.flat().filter(({ shore }) => shore !== "goal")).toEqual([]);
  },
);

test.each(SNOWY_LOOKS)(
  "the snowman is at the back, at the left end or behind the flag, and shares no spot: %s",
  (look) => {
    const randomInt = seededRandomInt(1);
    const goalShores = Array.from({ length: 200 }, () =>
      drawSceneryOf(look, randomInt).decorations.filter(
        ({ shore }) => shore === "goal",
      ),
    );
    const snowmen = goalShores.flat().filter(({ kind }) => kind === "snowman");
    const places = snowmen.map(({ x }) => x);

    expect(snowmen.filter(({ depth }) => depth > 0.1)).toEqual([]);
    expect(places.filter((x) => x > 0.2 && x !== BEHIND_FLAG_X)).toEqual([]);
    expect(places.some((x) => x <= 0.2)).toBe(true);
    expect(places).toContain(BEHIND_FLAG_X);
    for (const shore of goalShores) {
      expect(new Set(shore.map(({ x }) => x)).size).toBe(4);
    }
  },
);

test.each([
  ["storm", "grass"],
  ["storm", "stone"],
  ["snow", "snowyGrass"],
  ["snow", "snowyStone"],
  ["rain", "mushroom"],
  ["sunny", "flower"],
  ["sunny", "daisy"],
] as const)(
  "no shape comes back before all have been used, and every one comes up: %s, %s",
  (look, varied) => {
    const randomInt = seededRandomInt(1);
    const scenes = Array.from({ length: 100 }, () =>
      drawSceneryOf(look, randomInt).decorations.flatMap(({ kind, shape }) =>
        kind === varied ? [shape] : [],
      ),
    );
    const twins = scenes.filter(
      (shapes) =>
        new Set(shapes).size < Math.min(shapes.length, SHAPE_COUNTS[varied]),
    );

    expect(twins).toEqual([]);
    expect(new Set(scenes.flat()).size).toBe(SHAPE_COUNTS[varied]);
  },
);

test("no two mushrooms look the same, even when every plant is one", () => {
  // Always the first of the plants, which in rain is the mushroom.
  const { decorations } = drawSceneryOf("rain", () => 0);

  expect(new Set(decorations.map(({ kind }) => kind))).toEqual(
    new Set(["mushroom"]),
  );
  expect(new Set(decorations.map(({ shape }) => shape)).size).toBe(
    decorations.length,
  );
});

test("no two flowers in a scene have the same shape, whatever their colours", () => {
  const randomInt = seededRandomInt(1);
  const scenes = Array.from({ length: 200 }, () =>
    drawSceneryOf("sunny", randomInt).decorations.filter(
      ({ kind }) => kind === "flower" || kind === "daisy",
    ),
  );
  const twins = scenes.filter(
    (flowers) =>
      new Set(flowers.map(({ shape }) => shape)).size < flowers.length,
  );

  expect(twins).toEqual([]);
});

test("every shape of flower, grass, stone and mushroom has a drawing", () => {
  expect(FLOWERS).toHaveLength(SHAPE_COUNTS.flower);
  expect(FLOWERS).toHaveLength(SHAPE_COUNTS.daisy);
  expect(BLADES).toHaveLength(SHAPE_COUNTS.grass);
  expect(STONES).toHaveLength(SHAPE_COUNTS.stone);
  expect(MUSHROOMS).toHaveLength(SHAPE_COUNTS.mushroom);
});

test("the snowman looks to either side", () => {
  const randomInt = seededRandomInt(1);
  const snowmen = Array.from(
    { length: 50 },
    () => drawSceneryOf("snow", randomInt).decorations,
  )
    .flat()
    .filter(({ kind }) => kind === "snowman");

  expect(new Set(snowmen.map(({ isTurned }) => isTurned))).toEqual(
    new Set([true, false]),
  );
});

test("the snowman's scarf has any shade, from one end to the other", () => {
  const randomInt = seededRandomInt(1);
  const shades = Array.from(
    { length: 400 },
    () => drawSceneryOf("snow", randomInt).decorations,
  )
    .flat()
    .flatMap(({ kind, shade }) =>
      kind === "snowman" && shade !== undefined ? [shade] : [],
    );

  expect(Math.min(...shades)).toBeLessThan(0.1);
  expect(Math.max(...shades)).toBeGreaterThan(0.9);
  expect(new Set(shades).size).toBeGreaterThan(20);
});

test.each(["fish", "duck", "butterfly"])(
  "the %s has any shade, from one end to the other",
  (colourful) => {
    const randomInt = seededRandomInt(1);
    const shades = Array.from({ length: 400 }, () =>
      drawSceneryOf("sunny", randomInt),
    ).flatMap(({ visitor, visitorShade }) =>
      visitor === colourful ? [visitorShade ?? NaN] : [],
    );

    expect(Math.min(...shades)).toBeLessThan(0.1);
    expect(Math.max(...shades)).toBeGreaterThan(0.9);
    expect(new Set(shades).size).toBeGreaterThan(20);
  },
);

test.each(["tilt", "bend"] as const)(
  "the snowman's nose has any %s, from one end to the other",
  (part) => {
    const randomInt = seededRandomInt(1);
    const values = Array.from(
      { length: 400 },
      () => drawSceneryOf("snow", randomInt).decorations,
    )
      .flat()
      .flatMap(({ nose }) => (nose ? [nose[part]] : []));

    expect(Math.min(...values)).toBeLessThan(0.1);
    expect(Math.max(...values)).toBeGreaterThan(0.9);
    expect(new Set(values).size).toBeGreaterThan(20);
  },
);

test("the snowman has one arm with two tips and one with three, on either side", () => {
  const randomInt = seededRandomInt(1);
  const arms = Array.from(
    { length: 400 },
    () => drawSceneryOf("snow", randomInt).decorations,
  )
    .flat()
    .flatMap(({ kind, arms: pair }) =>
      kind === "snowman" && pair ? [pair] : [],
    );
  const hasTwoTips = (branch: number) => branch < BRANCHES_PER_KIND;

  expect(BRANCHES).toHaveLength(2 * BRANCHES_PER_KIND);
  expect(
    arms.filter(([left, right]) => hasTwoTips(left) === hasTwoTips(right)),
  ).toEqual([]);
  // Every branch, on both sides.
  expect(new Set(arms.map(([left]) => left)).size).toBe(BRANCHES.length);
  expect(new Set(arms.map(([, right]) => right)).size).toBe(BRANCHES.length);
});

test.each(LOOK_NAMES)(
  "water lilies now and then in the morning and the sun, never else: %s",
  (look) => {
    const randomInt = seededRandomInt(1);
    const draws = Array.from(
      { length: 50 },
      () => drawSceneryOf(look, randomInt).hasWaterLilies,
    );

    expect(new Set(draws)).toEqual(
      new Set(look === "morning" || look === "sunny" ? [true, false] : [false]),
    );
  },
);

test("two of a kind are never close in shade", () => {
  const randomInt = seededRandomInt(1);
  const level = LEVELS.findIndex(
    ({ items }) => items.filter((kind) => kind === "wolf").length === 2,
  );
  const wolves = [...LEVELS[level].items.keys()].filter(
    (item) => LEVELS[level].items[item] === "wolf",
  );

  for (let draw = 0; draw < 100; draw++) {
    const { items } = drawCoats(level, randomInt);
    const [first, second] = wolves.map((item) => items[item].shade);
    expect(Math.abs(first - second)).toBeGreaterThan(0.4);
  }
});

test("three of a kind get three different markings", () => {
  const randomInt = seededRandomInt(1);
  const level = LEVELS.findIndex(
    ({ items }) => items.filter((kind) => kind === "cat").length === 3,
  );
  const cats = [...LEVELS[level].items.keys()].filter(
    (item) => LEVELS[level].items[item] === "cat",
  );

  for (let draw = 0; draw < 100; draw++) {
    const { items } = drawCoats(level, randomInt);
    const markings = cats.map(
      (item) => items[item].marking % markingCountOf("cat"),
    );
    expect(new Set(markings).size).toBe(3);
  }
});
