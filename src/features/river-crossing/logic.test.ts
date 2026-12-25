import { seededRandomInt } from "@/features/game-shell/seededRandom";
import {
  drawLineUp,
  findEaten,
  ITEM_SEATS,
  LEVELS,
  seatsTaken,
  SHORE_COLUMNS,
  SHORE_ROWS,
  starsFor,
} from "./logic";

const SEEDS = Array.from({ length: 200 }, (_, seed) => seed);

const levels = LEVELS.map(({ id }, level) => ({ id, level }));

/*
 * Breadth-first search over every position (who has crossed, which side the
 * boat is on): the fewest trips that solve a level, or null if none do.
 */
function solve(level: number): number | null {
  const { items, seats } = LEVELS[level];
  const all = [...items.keys()];
  const everyone = 2 ** items.length - 1;
  const has = (set: number, item: number) => ((set >> item) & 1) === 1;
  const seen = new Set(["0:start"]);
  let positions = [{ crossed: 0, isAtStart: true }];

  for (let trips = 0; positions.length > 0; trips++) {
    if (positions.some(({ crossed }) => crossed === everyone)) return trips;

    const next: typeof positions = [];
    for (const { crossed, isAtStart } of positions) {
      const here = isAtStart ? everyone & ~crossed : crossed;

      for (let load = 0; load <= everyone; load++) {
        if ((load & ~here) !== 0) continue;

        const aboard = all.filter((item) => has(load, item));
        const left = all.filter((item) => has(here & ~load, item));
        if (seatsTaken(level, aboard) > seats) continue;
        if (findEaten(level, left)) continue;

        const position = { crossed: crossed ^ load, isAtStart: !isAtStart };
        const key = `${position.crossed}:${position.isAtStart ? "start" : "goal"}`;
        if (seen.has(key)) continue;

        seen.add(key);
        next.push(position);
      }
    }
    positions = next;
  }

  return null;
}

describe.each(levels)("level $level ($id)", ({ level }) => {
  test("can be solved, in minTrips at best", () => {
    expect(solve(level)).toBe(LEVELS[level].minTrips);
  });

  test("every line-up fits on a shore, with no item split or overlapping", () => {
    for (const seed of SEEDS) {
      const taken = new Set<string>();

      for (const [item, { x, row }] of drawLineUp(
        level,
        seededRandomInt(seed),
      ).entries()) {
        const width = ITEM_SEATS[LEVELS[level].items[item]];
        expect(x).toBeGreaterThanOrEqual(0);
        expect(x + width).toBeLessThanOrEqual(SHORE_COLUMNS);
        expect(row).toBeLessThan(SHORE_ROWS);

        for (let column = x; column < x + width; column++) {
          expect(taken).not.toContain(`${row}:${column}`);
          taken.add(`${row}:${column}`);
        }
      }
    }
  });

  test("every line-up keeps a kind side by side", () => {
    const { items } = LEVELS[level];

    for (const seed of SEEDS) {
      const lineUp = drawLineUp(level, seededRandomInt(seed));

      for (const kind of new Set(items)) {
        const group = lineUp
          .filter((_, item) => items[item] === kind)
          .toSorted((a, b) => a.x - b.x);

        for (const [index, { x, row }] of group.entries()) {
          expect(row).toBe(group[0].row);
          expect(x).toBe(group[0].x + index * ITEM_SEATS[kind]);
        }
      }
    }
  });
});

test("any kind can stand first or last in line", () => {
  const level = LEVELS.findIndex(({ id }) => id === "second-seat");
  const { items } = LEVELS[level];
  const first = new Set<string>();
  const last = new Set<string>();

  for (const seed of SEEDS) {
    const inLine = [...drawLineUp(level, seededRandomInt(seed)).entries()]
      .toSorted(([, a], [, b]) => a.x - b.x)
      .map(([item]) => items[item]);
    first.add(inLine[0]);
    last.add(inLine[inLine.length - 1]);
  }

  expect(first).toEqual(new Set(items));
  expect(last).toEqual(new Set(items));
});

test("level ids are unique, since progress is saved under them", () => {
  expect(new Set(LEVELS.map(({ id }) => id)).size).toBe(LEVELS.length);
});

test("only the wolf with the sheep, and the sheep with the corn, are unsafe", () => {
  const classic = LEVELS.findIndex(({ id }) => id === "classic");
  const [wolf, sheep, corn] = [0, 1, 2];

  expect(findEaten(classic, [wolf, sheep])).toMatchObject({
    eater: wolf,
    prey: sheep,
  });
  expect(findEaten(classic, [corn, sheep])).toMatchObject({
    eater: sheep,
    prey: corn,
  });
  expect(findEaten(classic, [wolf, corn])).toBeNull();
  expect(findEaten(classic, [sheep])).toBeNull();
});

test("a dog on the same shore keeps the wolf from the sheep, nothing else", () => {
  const farm = LEVELS.findIndex(({ id }) => id === "farm-dog");
  const [wolf, sheep, corn, , dog, cat] = LEVELS[farm].items.keys();

  expect(findEaten(farm, [wolf, sheep])).toMatchObject({
    eater: wolf,
    prey: sheep,
  });
  expect(findEaten(farm, [wolf, sheep, dog])).toBeNull();
  expect(findEaten(farm, [sheep, corn, dog])).toMatchObject({
    eater: sheep,
    prey: corn,
  });
  expect(findEaten(farm, [wolf, sheep, dog, cat])).toMatchObject({
    eater: dog,
    prey: cat,
  });
});

test("stars drop as trips are wasted, but a win always earns one", () => {
  const classic = LEVELS.findIndex(({ id }) => id === "classic");

  expect([7, 9, 11, 41].map((trips) => starsFor(classic, trips))).toEqual([
    3, 2, 1, 1,
  ]);
});
