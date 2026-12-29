import { seededRandomInt } from "@/features/game-shell/seededRandom";
import { markingCountOf } from "./components/ItemPicture";
import { LEVELS } from "./logic";
import {
  BEHIND_FLAG_X,
  drawCoats,
  drawScenery,
  drawSceneryOf,
  LOOK_NAMES,
  LOOKS,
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
  "%s has the same start shore every time",
  (look) => {
    const randomInt = seededRandomInt(1);
    const drawStartShore = () =>
      drawSceneryOf(look, randomInt).decorations.filter(
        ({ shore }) => shore === "start",
      );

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
  "the snowman is at the left end or behind the flag, and shares no spot: %s",
  (look) => {
    const randomInt = seededRandomInt(1);
    const goalShores = Array.from({ length: 200 }, () =>
      drawSceneryOf(look, randomInt).decorations.filter(
        ({ shore }) => shore === "goal",
      ),
    );
    const places = goalShores
      .flat()
      .filter(({ kind }) => kind === "snowman")
      .map(({ x }) => x);

    expect(places.filter((x) => x > 0.2 && x !== BEHIND_FLAG_X)).toEqual([]);
    expect(places.some((x) => x <= 0.2)).toBe(true);
    expect(places).toContain(BEHIND_FLAG_X);
    for (const shore of goalShores) {
      expect(new Set(shore.map(({ x }) => x)).size).toBe(4);
    }
  },
);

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
