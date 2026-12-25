import { cryptoRandomInt, type RandomInt } from "@/features/game-shell/random";

/*
 * Find 5 Mistakes rules: two screens show the same grid of values, except in
 * five squares. Pure functions only; the machine owns flow.
 */

export const MISTAKE_COUNT = 5;

/* Squares hold values from 0 up to, not including, this: one per icon. */
export const VALUE_COUNT = 6;

export type LevelConfig = {
  columns: number;
  rows: number;
  /*
   * How far off a tap may be, in king moves. Only small squares get leeway:
   * on the 8×6 grid it would turn most of the board into a hit.
   */
  tolerance: number;
  /*
   * Least king moves between two mistakes. Always over 2 × tolerance, so a
   * tap is never near two of them.
   */
  minGap: number;
  /* Patches of one value that make up the pattern. */
  patches: number;
  /* Lone odd squares, the same on both screens, that look like mistakes. */
  decoys: number;
};

/* One entry per star level; level 0 is one star. All grids are 4:3. */
export const LEVELS: readonly LevelConfig[] = [
  {
    columns: 8,
    rows: 6,
    tolerance: 0,
    minGap: 2,
    patches: 8,
    decoys: 4,
  },
  {
    columns: 12,
    rows: 9,
    tolerance: 0,
    minGap: 3,
    patches: 14,
    decoys: 10,
  },
  {
    columns: 16,
    rows: 12,
    tolerance: 1,
    minGap: 3,
    patches: 22,
    decoys: 20,
  },
  {
    columns: 20,
    rows: 15,
    tolerance: 1,
    minGap: 4,
    patches: 32,
    decoys: 34,
  },
];

/* Squares are indexes into a grid: row × columns + column. */
export type Puzzle = {
  left: readonly number[];
  right: readonly number[];
  /* The squares where the two screens differ. */
  mistakes: readonly number[];
};

/* King moves between two squares, diagonals included. */
export function distanceBetween(a: number, b: number, columns: number): number {
  return Math.max(
    Math.abs(Math.floor(a / columns) - Math.floor(b / columns)),
    Math.abs((a % columns) - (b % columns)),
  );
}

/* A random value other than `value`. */
function otherValue(value: number, randomInt: RandomInt) {
  return (value + 1 + randomInt(VALUE_COUNT - 1)) % VALUE_COUNT;
}

/* Patches (every square takes its nearest seed's value), then the decoys. */
function createPattern(level: number, randomInt: RandomInt): number[] {
  const { columns, rows, patches, decoys } = LEVELS[level];
  const squareCount = columns * rows;
  const seeds = Array.from({ length: patches }, () => ({
    row: randomInt(rows),
    column: randomInt(columns),
    value: randomInt(VALUE_COUNT),
  }));

  const pattern = Array.from({ length: squareCount }, (_, square) => {
    const row = Math.floor(square / columns);
    const column = square % columns;
    const squaredDistance = (seed: (typeof seeds)[number]) =>
      (seed.row - row) ** 2 + (seed.column - column) ** 2;

    return seeds.reduce((nearest, seed) =>
      squaredDistance(seed) < squaredDistance(nearest) ? seed : nearest,
    ).value;
  });

  for (let count = 0; count < decoys; count++) {
    const square = randomInt(squareCount);
    pattern[square] = otherValue(pattern[square], randomInt);
  }

  return pattern;
}

/*
 * Picks each mistake among the squares far enough from the earlier ones. One
 * mistake rules out at most (2 × minGap − 1)² squares, and every level's grid
 * is larger than four times that, so a free square is always left (guarded
 * by logic.test.ts).
 */
function placeMistakes(level: number, randomInt: RandomInt): number[] {
  const { columns, rows, minGap } = LEVELS[level];
  const mistakes: number[] = [];
  let free = Array.from({ length: columns * rows }, (_, square) => square);

  while (mistakes.length < MISTAKE_COUNT) {
    const mistake = free[randomInt(free.length)];
    mistakes.push(mistake);
    free = free.filter(
      (square) => distanceBetween(square, mistake, columns) >= minGap,
    );
  }

  return mistakes;
}

export function createPuzzle(
  level: number,
  randomInt: RandomInt = cryptoRandomInt,
): Puzzle {
  const left = createPattern(level, randomInt);
  const right = [...left];
  const mistakes = placeMistakes(level, randomInt);

  // Either screen may hold the odd square, so neither one is "the right one".
  for (const square of mistakes) {
    const screen = randomInt(2) === 0 ? left : right;
    screen[square] = otherValue(screen[square], randomInt);
  }

  return { left, right, mistakes };
}

/* The mistake a tap on `square` counts for, if it is close enough to one. */
export function mistakeNear(
  level: number,
  mistakes: readonly number[],
  square: number,
): number | null {
  const { columns, tolerance } = LEVELS[level];

  return (
    mistakes.find(
      (mistake) => distanceBetween(mistake, square, columns) <= tolerance,
    ) ?? null
  );
}
