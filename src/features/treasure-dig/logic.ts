/*
 * Treasure Dig rules: a treasure hides in one square of a grid, and each dig
 * gives a clue about where it is. Pure functions only; the machine owns flow.
 */

import type { Level } from "@/features/game-shell/levels";
import { cryptoRandomInt, type RandomInt } from "@/features/game-shell/random";

export type ClueKind = "arrow" | "ring" | "dots";

/*
 * A win with this many digs left earns the star (0013). Every level leaves
 * careful play as many, wherever the treasure is (guarded by logic.test.ts).
 */
export const SPARE_DIGS = 3;

export type LevelConfig = Level & {
  /* The grid is size × size squares. */
  size: number;
  /* Digs before the game is lost: careful play needs at most 3 / 4 / 4. */
  maxDigs: number;
  /*
   * arrow: the dug square points at the treasure. ring: the squares at the
   * same distance light up. dots: only the distance, as dots in the square.
   */
  clue: ClueKind;
  /* Fade squares that can no longer hold the treasure (the easiest level). */
  isFadingHelp: boolean;
};

/*
 * Ordered by score, which is our guess: how much of the thinking the map does
 * for the player (0013). Progress is saved by id: never rename one.
 */
export const LEVELS: readonly LevelConfig[] = [
  {
    id: "arrows",
    score: 1.5,
    size: 5,
    maxDigs: 6,
    clue: "arrow",
    isFadingHelp: true,
  },
  {
    id: "rings",
    score: 3,
    size: 6,
    maxDigs: 7,
    clue: "ring",
    isFadingHelp: false,
  },
  {
    id: "dots",
    score: 4.5,
    size: 7,
    maxDigs: 7,
    clue: "dots",
    isFadingHelp: false,
  },
];

/* Clockwise from straight up, 45° apart: index × 45 is the arrow's rotation. */
export const DIRECTIONS = [
  "up",
  "upRight",
  "right",
  "downRight",
  "down",
  "downLeft",
  "left",
  "upLeft",
] as const;

export type Direction = (typeof DIRECTIONS)[number];

export type Clue =
  | { kind: "found" }
  | { kind: "arrow"; direction: Direction }
  | { kind: "distance"; distance: number };

/* A dug square, as an index into the grid (row × size + column), and its clue. */
export type Dig = { square: number; clue: Clue };

export function hideTreasure(
  level: number,
  randomInt: RandomInt = cryptoRandomInt,
): number {
  const { size } = LEVELS[level];

  return randomInt(size * size);
}

function rowOf(square: number, size: number): number {
  return Math.floor(square / size);
}

function columnOf(square: number, size: number): number {
  return square % size;
}

/*
 * "King moves" (Chebyshev) distance: the squares at one distance form a
 * square ring, which is easy to see on a grid; round rings look ragged.
 */
export function distanceBetween(a: number, b: number, size: number): number {
  return Math.max(
    Math.abs(rowOf(a, size) - rowOf(b, size)),
    Math.abs(columnOf(a, size) - columnOf(b, size)),
  );
}

/* The way from `from` to `to`, rounded to one of eight directions. */
export function directionBetween(
  from: number,
  to: number,
  size: number,
): Direction {
  const rowStep = Math.sign(rowOf(to, size) - rowOf(from, size));
  const columnStep = Math.sign(columnOf(to, size) - columnOf(from, size));
  const byStep: Record<string, Direction> = {
    "-1,0": "up",
    "-1,1": "upRight",
    "0,1": "right",
    "1,1": "downRight",
    "1,0": "down",
    "1,-1": "downLeft",
    "0,-1": "left",
    "-1,-1": "upLeft",
  };

  return byStep[`${rowStep},${columnStep}`];
}

export function clueFor(level: number, treasure: number, square: number): Clue {
  if (square === treasure) return { kind: "found" };

  const { size, clue } = LEVELS[level];
  if (clue === "arrow") {
    return {
      kind: "arrow",
      direction: directionBetween(square, treasure, size),
    };
  }

  return {
    kind: "distance",
    distance: distanceBetween(square, treasure, size),
  };
}

function isSameClue(a: Clue, b: Clue): boolean {
  if (a.kind === "arrow" && b.kind === "arrow") {
    return a.direction === b.direction;
  }
  if (a.kind === "distance" && b.kind === "distance") {
    return a.distance === b.distance;
  }

  return a.kind === b.kind;
}

/* Every square that could still hold the treasure, given the digs so far. */
export function possibleSquares(level: number, digs: readonly Dig[]): number[] {
  const { size } = LEVELS[level];

  return Array.from({ length: size * size }, (_, square) => square).filter(
    (candidate) =>
      digs.every((dig) =>
        isSameClue(clueFor(level, candidate, dig.square), dig.clue),
      ),
  );
}

/* The squares `distance` king moves from `center`: the ring a dig lights up. */
export function ringSquares(
  center: number,
  distance: number,
  size: number,
): number[] {
  return Array.from({ length: size * size }, (_, square) => square).filter(
    (square) => distanceBetween(center, square, size) === distance,
  );
}
