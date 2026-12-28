import { cryptoRandomInt, type RandomInt } from "@/features/game-shell/random";
import type { Level } from "@/features/game-shell/levels";
import { partsOf, type Figure } from "./figures";

/*
 * Find 5 Mistakes rules: two screens show the same grid of figures, except in
 * five squares. Pure functions only; the machine owns flow.
 */

export const MISTAKE_COUNT = 5;

/* A recipe: every start draws a new puzzle from it (0012). */
type Recipe = {
  /* Progress is saved by it: never rename one. */
  id: string;
  columns: number;
  rows: number;
  /* The figures in the pattern, and in the mistakes unless `oddFigures` is set. */
  figures: readonly Figure[];
  /* Figures that are only ever a mistake. */
  oddFigures?: readonly Figure[];
  /* Least king moves between two mistakes. */
  minGap: number;
  /* Patches of one figure that make up the pattern. */
  patches: number;
  /* Lone odd squares, the same on both screens, that look like mistakes. */
  decoys: number;
};

export type LevelConfig = Recipe & Level;

/* All grids are 4:3. */
const SMALL = { columns: 8, rows: 6, minGap: 2 } as const;
const MEDIUM = { columns: 12, rows: 9, minGap: 3 } as const;

/* They differ in both shape and colour, so they are the easiest to tell apart. */
const SIX_FIGURES: readonly Figure[] = [
  "red circle",
  "blue square",
  "green triangle",
  "orange star",
  "purple heart",
  "slate plus",
];

/*
 * Ordered by score. Where only the colour differs, every two colours of the
 * level must look different to colour-blind players too (0012, tested).
 */
const RECIPES: readonly Recipe[] = [
  {
    id: "circles",
    ...SMALL,
    figures: ["red circle"],
    oddFigures: ["blue circle"],
    patches: 1,
    decoys: 0,
  },
  {
    id: "two-colors",
    ...SMALL,
    figures: ["blue square", "orange square"],
    patches: 6,
    decoys: 0,
  },
  {
    id: "three-figures",
    ...SMALL,
    figures: ["red circle", "blue square", "green triangle"],
    patches: 6,
    decoys: 0,
  },
  {
    id: "two-shapes",
    ...SMALL,
    figures: ["green circle", "green triangle"],
    patches: 6,
    decoys: 0,
  },
  {
    id: "six-figures",
    ...SMALL,
    figures: SIX_FIGURES,
    patches: 8,
    decoys: 0,
  },
  {
    id: "three-shapes",
    ...SMALL,
    figures: ["purple heart", "purple star", "purple plus"],
    patches: 8,
    decoys: 3,
  },
  {
    id: "first-decoys",
    ...SMALL,
    figures: SIX_FIGURES,
    patches: 8,
    decoys: 4,
  },
  {
    id: "larger-grid",
    ...MEDIUM,
    figures: SIX_FIGURES,
    patches: 14,
    decoys: 0,
  },
  {
    id: "three-colors",
    ...MEDIUM,
    figures: ["blue circle", "orange circle", "slate circle"],
    patches: 14,
    decoys: 6,
  },
  {
    id: "many-decoys",
    ...MEDIUM,
    figures: SIX_FIGURES,
    patches: 14,
    decoys: 10,
  },
];

/*
 * How hard a level is, on River Crossing's scale: a guess until we have
 * watched children play (0012). Twice the squares, or twice the figures, is a
 * point more.
 */
function scoreOf(recipe: Recipe): number {
  const { columns, rows, figures, oddFigures = [], decoys } = recipe;
  const parts = [...figures, ...oddFigures].map(partsOf);
  const isOneColor = new Set(parts.map(({ color }) => color)).size === 1;
  const isOneShape = new Set(parts.map(({ shape }) => shape)).size === 1;

  const score =
    1 +
    Math.log2((columns * rows) / (SMALL.columns * SMALL.rows)) +
    Math.log2(figures.length) +
    Math.log2(1 + decoys) / 2 +
    // A wrong colour catches the eye sooner than a wrong shape.
    (isOneColor ? 1 : 0) +
    (isOneShape ? 0.5 : 0);

  return Math.round(score * 10) / 10;
}

export const LEVELS: readonly LevelConfig[] = RECIPES.map((recipe) => ({
  ...recipe,
  score: scoreOf(recipe),
}));

/* Squares are indexes into a grid: row × columns + column. */
export type Puzzle = {
  left: readonly Figure[];
  right: readonly Figure[];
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

/* A random one of `figures`, but not `figure`. */
function otherFigure(
  figure: Figure,
  figures: readonly Figure[],
  randomInt: RandomInt,
): Figure {
  const others = figures.filter((other) => other !== figure);

  return others[randomInt(others.length)];
}

/* Patches (every square takes its nearest seed's figure), then the decoys. */
function createPattern(level: number, randomInt: RandomInt): Figure[] {
  const { columns, rows, figures, patches, decoys } = LEVELS[level];
  const squareCount = columns * rows;
  const seeds = Array.from({ length: patches }, (_, index) => ({
    row: randomInt(rows),
    column: randomInt(columns),
    // One patch of each first, or a level could come without its own figures.
    figure: figures[index] ?? figures[randomInt(figures.length)],
  }));

  const pattern = Array.from({ length: squareCount }, (_, square) => {
    const row = Math.floor(square / columns);
    const column = square % columns;
    const squaredDistance = (seed: (typeof seeds)[number]) =>
      (seed.row - row) ** 2 + (seed.column - column) ** 2;

    return seeds.reduce((nearest, seed) =>
      squaredDistance(seed) < squaredDistance(nearest) ? seed : nearest,
    ).figure;
  });

  for (let count = 0; count < decoys; count++) {
    const square = randomInt(squareCount);
    pattern[square] = otherFigure(pattern[square], figures, randomInt);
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
  const { figures, oddFigures = figures } = LEVELS[level];
  const left = createPattern(level, randomInt);
  const right = [...left];
  const mistakes = placeMistakes(level, randomInt);

  // Either screen may hold the odd square, so neither one is "the right one".
  for (const square of mistakes) {
    const screen = randomInt(2) === 0 ? left : right;
    screen[square] = otherFigure(screen[square], oddFigures, randomInt);
  }

  return { left, right, mistakes };
}
