import { analyse, fingerprintOf, shapeOf } from "./analysis";
import { levelsDoc } from "./levelsDoc";
import {
  CHAPTER_COUNT,
  findEaten,
  isLonely,
  LEVELS,
  levelsOf,
  seatsTaken,
} from "./logic";

const levels = LEVELS.map(({ id }, level) => ({ id, level }));

/* Played by the game's own rules, which the analysis doesn't share. */
test.each(levels)("the solution of $id wins in minTrips", ({ level }) => {
  const { items, seats, minTrips } = LEVELS[level];
  const solution = analyse(LEVELS[level])?.solution ?? [];
  let here = [...items.keys()];
  let there: number[] = [];

  for (const aboard of solution) {
    expect(here).toEqual(expect.arrayContaining(aboard));
    expect(seatsTaken(level, aboard)).toBeLessThanOrEqual(seats);
    expect(isLonely(level, aboard)).toBe(false);

    const left = here.filter((item) => !aboard.includes(item));
    expect(findEaten(level, left)).toBeNull();

    [here, there] = [[...there, ...aboard], left];
  }

  expect(solution).toHaveLength(minTrips);
  expect(there).toEqual([]);
  expect(here).toHaveLength(items.length);
});

test("a boat too small for the pairs has no solution", () => {
  expect(
    analyse({ seats: 1, items: ["dog", "cat", "mouse", "cheese"] }),
  ).toBeNull();
});

test("the average for random trips matches a sum done by hand", () => {
  // Half the time the sheep is left behind, which costs two trips: x = 3.
  const analysis = analyse({ seats: 1, items: ["sheep"] });

  expect(analysis?.randomTrips).toBeCloseTo(3);
  expect(analysis?.score).toBeCloseTo(Math.log2(3));
});

test("the classic has one way to solve it, bringing one item back", () => {
  expect(analyse({ seats: 1, items: ["wolf", "sheep", "corn"] })).toMatchObject(
    { minTrips: 7, broughtBack: 1, smallestBoat: 1 },
  );
});

test("a fingerprint ignores names and order, not numbers or seats", () => {
  const classic = fingerprintOf({ seats: 1, items: ["wolf", "sheep", "corn"] });

  expect(fingerprintOf({ seats: 1, items: ["cat", "dog", "mouse"] })).toBe(
    classic,
  );
  expect(fingerprintOf({ seats: 1, items: ["hen", "fox", "fox"] })).toBe(
    classic,
  );
  expect(
    fingerprintOf({ seats: 2, items: ["wolf", "sheep", "corn"] }),
  ).not.toBe(classic);
  expect(fingerprintOf({ seats: 1, items: ["wolf", "sheep"] })).not.toBe(
    classic,
  );
  expect(fingerprintOf({ seats: 1, items: ["wolf", "sheep", "cat"] })).not.toBe(
    classic,
  );
});

test("a guard that matters makes it another puzzle", () => {
  const guarded = fingerprintOf({ seats: 1, items: ["wolf", "sheep", "dog"] });

  // A cat guards nothing, and neither does a dog without the wolf.
  expect(fingerprintOf({ seats: 1, items: ["wolf", "sheep", "cat"] })).not.toBe(
    guarded,
  );
  expect(fingerprintOf({ seats: 1, items: ["fox", "hen", "dog"] })).toBe(
    fingerprintOf({ seats: 1, items: ["wolf", "sheep", "cat"] }),
  );
  // With the dog, the wolf and the corn are no longer the same to the sheep.
  expect(
    fingerprintOf({ seats: 1, items: ["wolf", "wolf", "sheep", "dog"] }),
  ).not.toBe(
    fingerprintOf({ seats: 1, items: ["wolf", "sheep", "corn", "dog"] }),
  );
});

test("a chick makes it another puzzle than someone who sails alone", () => {
  expect(
    fingerprintOf({ seats: 2, items: ["wolf", "sheep", "chick"] }),
  ).not.toBe(fingerprintOf({ seats: 2, items: ["wolf", "sheep", "mouse"] }));
});

test("a shape ignores numbers too", () => {
  const pair = shapeOf({ seats: 1, items: ["wolf", "sheep"] });

  expect(shapeOf({ seats: 1, items: ["fox", "fox", "hen"] })).toBe(pair);
  expect(shapeOf({ seats: 1, items: ["fox", "hen", "cat"] })).not.toBe(pair);
});

/* How levels are chosen and ordered: decision 0005. */
describe("the levels", () => {
  const shapes = LEVELS.map(shapeOf);
  const scores = LEVELS.map((level) => analyse(level)?.score ?? NaN);

  test("never repeat a puzzle", () => {
    const firstWith = new Map<string, string>();
    const repeats: string[] = [];

    for (const level of LEVELS) {
      const fingerprint = fingerprintOf(level);
      const first = firstWith.get(fingerprint);
      if (first) repeats.push(`${level.id} repeats ${first}`);
      else firstWith.set(fingerprint, level.id);
    }

    expect(repeats).toEqual([]);
  });

  test("carry the score they were measured at", () => {
    const stored = LEVELS.map(({ id, score }) => `${id}: ${score.toFixed(1)}`);
    const measured = LEVELS.map(
      ({ id }, level) => `${id}: ${scores[level].toFixed(1)}`,
    );

    expect(stored).toEqual(measured);
  });

  test("share a shape at most three times, and never two in a row", () => {
    const crowded = LEVELS.filter(
      (_, level) =>
        shapes.filter((shape) => shape === shapes[level]).length > 3,
    );
    const inARow = LEVELS.filter(
      (_, level) => level > 0 && shapes[level] === shapes[level - 1],
    );

    expect(crowded).toEqual([]);
    expect(inARow).toEqual([]);
  });

  test("come in chapters that end on their hardest and restart easier", () => {
    const chapters = Array.from({ length: CHAPTER_COUNT }, (_, chapter) =>
      levelsOf(chapter).map((level) => scores[level]),
    );
    const peaks = chapters.map((chapter) => chapter[chapter.length - 1]);

    expect(peaks).toEqual(chapters.map((chapter) => Math.max(...chapter)));
    expect(
      chapters.slice(1).filter(([first], chapter) => first >= peaks[chapter]),
    ).toEqual([]);
  });

  test("are never too hard, and chapters from the fifth on end hard", () => {
    const tooHard = LEVELS.filter((_, level) => scores[level] > 12.5);
    const chapters = [...Array(CHAPTER_COUNT).keys()];
    const tooEasy = chapters.slice(4).filter((chapter) => {
      const peak = levelsOf(chapter).at(-1);

      return peak !== undefined && scores[peak] < 10;
    });

    expect(tooHard).toEqual([]);
    expect(tooEasy).toEqual([]);
  });
});

/* Failing after a level changed? Run: pnpm test:run analysis -u */
test("docs/river-crossing/levels.md is up to date", async () => {
  await expect(levelsDoc()).toMatchFileSnapshot(
    "../../../docs/river-crossing/levels.md",
  );
});
