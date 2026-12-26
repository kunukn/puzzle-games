import { seededRandomInt } from "@/features/game-shell/seededRandom";
import { markingCountOf } from "./components/ItemPicture";
import { LEVELS } from "./logic";
import { drawCoats, drawScenery, LOOK_NAMES, type Scenery } from "./scenery";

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

  expect(looks.filter((look, index) => look === looks[index - 1])).toEqual([]);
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
