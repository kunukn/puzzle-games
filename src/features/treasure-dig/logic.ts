/*
 * Treasure Dig rules: a treasure hides in one square of a grid, and each dig
 * gives a clue about where it is. Pure functions only; the machine owns flow.
 */

import type { Level } from "@/features/game-shell/levels";
import {
  cryptoRandomInt,
  shuffle,
  type RandomInt,
} from "@/features/game-shell/random";

export type ClueKind = "arrow" | "ring" | "dots";

/*
 * A win with this many digs left earns the star (0013), but for old maps. Every
 * level leaves careful play as many, wherever the treasure is (logic.test.ts).
 */
export const SPARE_DIGS = 3;

export type LevelConfig = Level & {
  /* The grid is size × size squares. */
  size: number;
  /* Digs before the game is lost: a search needs at most 3 / 4 / 4 with care. */
  maxDigs: number;
  /*
   * arrow: the dug square points at the treasure. ring: the squares at the
   * same distance light up. dots: only the distance, as dots in the square.
   */
  clue: ClueKind;
  /* Fade squares that can no longer hold the treasure (the easiest level). */
  isFadingHelp: boolean;
  /*
   * An old map: these clues are there from the start, and together they leave
   * one square (0013). Without them the player searches.
   */
  oldClues?: readonly ClueKind[];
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
  {
    id: "old-two-dots",
    score: 5,
    size: 5,
    maxDigs: 1,
    clue: "dots",
    isFadingHelp: false,
    oldClues: ["dots", "dots"],
  },
  {
    id: "old-three-dots",
    score: 6,
    size: 6,
    maxDigs: 1,
    clue: "dots",
    isFadingHelp: false,
    oldClues: ["dots", "dots", "dots"],
  },
  {
    id: "old-arrow-and-dots",
    score: 6.5,
    size: 6,
    maxDigs: 1,
    clue: "dots",
    isFadingHelp: false,
    oldClues: ["arrow", "dots", "dots"],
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

/* An old map mixes kinds of clue, so there it is not always the level's own. */
export function clueFor(
  level: number,
  treasure: number,
  square: number,
  kind: ClueKind = LEVELS[level].clue,
): Clue {
  if (square === treasure) return { kind: "found" };

  const { size } = LEVELS[level];
  if (kind === "arrow") {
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
        isSameClue(
          clueFor(
            level,
            candidate,
            dig.square,
            dig.clue.kind === "arrow" ? "arrow" : "dots",
          ),
          dig.clue,
        ),
      ),
  );
}

/* Together the clues leave one square, and without any of them more. */
function isSolvedByAll(level: number, digs: readonly Dig[]): boolean {
  if (possibleSquares(level, digs).length !== 1) return false;

  return digs.every((needed) => {
    const others = digs.filter((dig) => dig !== needed);
    // The needed clue's own square is dug, so it can't hold the treasure.
    const left = possibleSquares(level, others).filter(
      (square) => square !== needed.square,
    );

    return left.length > 1;
  });
}

/* Every way to pick `count` of the squares, in every order. */
function* picksOf(
  squares: readonly number[],
  count: number,
): Generator<number[]> {
  if (count === 0) {
    yield [];

    return;
  }
  for (const square of squares) {
    const others = squares.filter((other) => other !== square);
    for (const pick of picksOf(others, count - 1)) yield [square, ...pick];
  }
}

export type TreasureMap = { treasure: number; oldDigs: Dig[] };

/*
 * Hides a treasure, on an old map with clues to it. Goes through the shuffled
 * squares in order instead of drawing until a map works, so it always ends.
 */
export function drawMap(
  level: number,
  randomInt: RandomInt = cryptoRandomInt,
): TreasureMap {
  const { size, oldClues } = LEVELS[level];
  const treasure = randomInt(size * size);
  if (!oldClues) return { treasure, oldDigs: [] };

  const squares = shuffle(
    Array.from({ length: size * size }, (_, square) => square).filter(
      (square) => square !== treasure,
    ),
    randomInt,
  );
  for (const pick of picksOf(squares, oldClues.length)) {
    const oldDigs = pick.map((square, index) => ({
      square,
      clue: clueFor(level, treasure, square, oldClues[index]),
    }));
    if (isSolvedByAll(level, oldDigs)) return { treasure, oldDigs };
  }

  // Tested for every square of every old map.
  throw new Error(`No old map for level ${level} with square ${treasure}`);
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
