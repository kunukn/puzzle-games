import { seededRandomInt } from "@/features/game-shell/seededRandom";
import { COLORS, partsOf, type Color, type Figure } from "./figures";
import {
  createPuzzle,
  distanceBetween,
  LEVELS,
  MISTAKE_COUNT,
  type LevelConfig,
} from "./logic";

const SEEDS = Array.from({ length: 200 }, (_, seed) => seed);

function figuresOf({ figures, oddFigures = [] }: LevelConfig): Figure[] {
  return [...figures, ...oddFigures];
}

describe.each(
  LEVELS.map((config, level) => ({ config, level, id: config.id })),
)("level $level ($id)", ({ config, level }) => {
  const { columns, rows, minGap } = config;

  test("the screens differ in exactly the five mistakes", () => {
    const known = figuresOf(config);

    for (const seed of SEEDS) {
      const { left, right, mistakes } = createPuzzle(
        level,
        seededRandomInt(seed),
      );
      const different = left.flatMap((figure, square) =>
        figure === right[square] ? [] : [square],
      );

      expect(left).toHaveLength(columns * rows);
      expect(different).toHaveLength(MISTAKE_COUNT);
      expect(different).toEqual(mistakes.toSorted((a, b) => a - b));
      expect(
        [...left, ...right].filter((figure) => !known.includes(figure)),
      ).toEqual([]);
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
});

test("the first level is one figure everywhere but in the mistakes", () => {
  const { left, right, mistakes } = createPuzzle(0, seededRandomInt(1));
  const others = [left, right].flatMap((screen) =>
    screen.filter((_, square) => !mistakes.includes(square)),
  );

  expect(new Set(others).size).toBe(1);
});

test("every level is harder than the one before it, and has its own id", () => {
  const scores = LEVELS.map(({ score }) => score);

  expect(scores).toEqual(scores.toSorted((a, b) => a - b));
  expect(new Set(scores).size).toBe(LEVELS.length);
  expect(new Set(LEVELS.map(({ id }) => id)).size).toBe(LEVELS.length);
});

/*
 * How colours look with the common kinds of colour blindness, on linear RGB
 * (Machado, Oliveira and Fernandes, 2009).
 */
const VISIONS = {
  normal: [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ],
  protanopia: [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  deuteranopia: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
  tritanopia: [
    [1.255528, -0.076749, -0.178779],
    [-0.078411, 0.930809, 0.147602],
    [0.004733, 0.691367, 0.3039],
  ],
} as const;

type Vision = keyof typeof VISIONS;
type Vector = readonly [number, number, number];

function multiply(rows: readonly Vector[], [x, y, z]: Vector) {
  return rows.map((row) => row[0] * x + row[1] * y + row[2] * z) as [
    number,
    number,
    number,
  ];
}

/* The colour in Oklab, where a distance is how different two colours look. */
function seenAs(color: Color, vision: Vision): Vector {
  const linear = [1, 3, 5].map((start) => {
    const channel =
      Number.parseInt(COLORS[color].slice(start, start + 2), 16) / 255;

    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  const seen = multiply(VISIONS[vision], linear).map((channel) =>
    Math.max(0, channel),
  ) as [number, number, number];
  const cones = multiply(
    [
      [0.4122214708, 0.5363325363, 0.0514459929],
      [0.2119034982, 0.6806995451, 0.1073969566],
      [0.0883024619, 0.2817188376, 0.6299787005],
    ],
    seen,
  ).map(Math.cbrt) as [number, number, number];

  return multiply(
    [
      [0.2104542553, 0.793617785, -0.0040720468],
      [1.9779984951, -2.428592205, 0.4505937099],
      [0.0259040371, 0.7827717662, -0.808675766],
    ],
    cones,
  );
}

function differenceOf(a: Color, b: Color, vision: Vision): number {
  const [first, second] = [seenAs(a, vision), seenAs(b, vision)];

  return Math.hypot(...first.map((value, axis) => value - second[axis]));
}

describe("colours", () => {
  /* Red and green are 0.09 apart for some, blue and purple 0.01. */
  const LEAST_DIFFERENCE = 0.2;

  test.each(Object.keys(VISIONS) as Vision[])(
    "two figures of one shape look different with %s vision",
    (vision) => {
      const tooAlike = LEVELS.flatMap((config) => {
        const parts = figuresOf(config).map(partsOf);

        return parts.flatMap((a, index) =>
          parts
            .slice(index + 1)
            .filter(
              (b) =>
                a.shape === b.shape &&
                differenceOf(a.color, b.color, vision) < LEAST_DIFFERENCE,
            )
            .map((b) => `${config.id}: ${a.color} and ${b.color}`),
        );
      });

      expect(tooAlike).toEqual([]);
    },
  );
});
