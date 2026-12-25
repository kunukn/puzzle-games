import type { RandomInt } from "@/features/game-shell/random";
import {
  createPuzzle,
  distanceBetween,
  LEVELS,
  MISTAKE_COUNT,
  mistakeNear,
  VALUE_COUNT,
} from "./logic";

/* Repeatable random numbers (mulberry32), so a failure can be replayed. */
function seededRandomInt(seed: number): RandomInt {
  let state = seed;

  return (max) => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;

    return ((mixed ^ (mixed >>> 14)) >>> 0) % max;
  };
}

const SEEDS = Array.from({ length: 200 }, (_, seed) => seed);

describe.each(LEVELS.map((config, level) => ({ ...config, level })))(
  "level $level ($columns×$rows)",
  ({ level, columns, rows, minGap, tolerance }) => {
    test("the screens differ in exactly the five mistakes", () => {
      for (const seed of SEEDS) {
        const { left, right, mistakes } = createPuzzle(
          level,
          seededRandomInt(seed),
        );
        const different = left.flatMap((value, square) =>
          value === right[square] ? [] : [square],
        );

        expect(left).toHaveLength(columns * rows);
        expect(different).toHaveLength(MISTAKE_COUNT);
        expect(different).toEqual(mistakes.toSorted((a, b) => a - b));
        expect(
          [...left, ...right].every(
            (value) => value >= 0 && value < VALUE_COUNT,
          ),
        ).toBe(true);
      }
    });

    test("keeps the mistakes apart", () => {
      for (const seed of SEEDS) {
        const { mistakes } = createPuzzle(level, seededRandomInt(seed));
        const gaps = mistakes.flatMap((mistake, index) =>
          mistakes
            .slice(index + 1)
            .map((other) => distanceBetween(mistake, other, columns)),
        );

        expect(Math.min(...gaps)).toBeGreaterThanOrEqual(minGap);
      }
    });

    /* Otherwise a puzzle could run out of squares, on rare bad luck. */
    test("always has room for the last mistake", () => {
      const ruledOut = (MISTAKE_COUNT - 1) * (2 * minGap - 1) ** 2;

      expect(ruledOut).toBeLessThan(columns * rows);
    });

    test("a tap is never near two mistakes", () => {
      expect(minGap).toBeGreaterThan(2 * tolerance);
    });
  },
);

describe("mistakeNear", () => {
  const exactLevel = LEVELS.findIndex(({ tolerance }) => tolerance === 0);
  const nearLevel = LEVELS.findIndex(({ tolerance }) => tolerance === 1);

  test("needs an exact tap on a level with large squares", () => {
    expect(mistakeNear(exactLevel, [10], 10)).toBe(10);
    expect(mistakeNear(exactLevel, [10], 11)).toBeNull();
  });

  test("accepts a neighbour, diagonals too, on a level with small squares", () => {
    const { columns } = LEVELS[nearLevel];
    const mistake = 2 * columns + 2;

    expect(mistakeNear(nearLevel, [mistake], mistake + 1)).toBe(mistake);
    expect(mistakeNear(nearLevel, [mistake], mistake - columns - 1)).toBe(
      mistake,
    );
    expect(mistakeNear(nearLevel, [mistake], mistake + 2)).toBeNull();
  });

  test("doesn't reach around the edge to the next row", () => {
    const { columns } = LEVELS[nearLevel];

    // The last square of row 0 and the first of row 1 are neighbours by index.
    expect(mistakeNear(nearLevel, [columns], columns - 1)).toBeNull();
  });
});
