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
  /* So many palms on an old map, and one more clue: the chest is beside one. */
  palmCount?: number;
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
  {
    id: "old-palms",
    score: 6.8,
    size: 6,
    maxDigs: 1,
    clue: "dots",
    isFadingHelp: false,
    oldClues: ["dots", "dots"],
    palmCount: 3,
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

/*
 * Every square that could still hold the treasure, given the digs so far. With
 * palms on the map, it is beside one of them, also slantwise.
 */
export function possibleSquares(
  level: number,
  digs: readonly Dig[],
  palms: readonly number[] = [],
): number[] {
  const { size } = LEVELS[level];

  return Array.from({ length: size * size }, (_, square) => square).filter(
    (candidate) =>
      !palms.includes(candidate) &&
      (palms.length === 0 ||
        palms.some((palm) => distanceBetween(palm, candidate, size) === 1)) &&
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

export type TreasureMap = {
  treasure: number;
  oldDigs: Dig[];
  /* Squares with a palm, which can't be dug. */
  palms: number[];
};

/* Together the clues leave only the treasure, and without any of them more. */
function isSolvedByAll(
  level: number,
  { treasure, oldDigs, palms }: TreasureMap,
): boolean {
  const answers = possibleSquares(level, oldDigs, palms);
  // The palms are put down blindly, so there may be none beside the treasure.
  if (answers.length !== 1 || answers[0] !== treasure) return false;

  // A hole or a palm can be seen, so it never counts as a square left.
  const isPalmClueNeeded =
    palms.length === 0 ||
    possibleSquares(level, oldDigs).filter((square) => !palms.includes(square))
      .length > 1;

  return (
    isPalmClueNeeded &&
    oldDigs.every((needed) => {
      const others = oldDigs.filter((dig) => dig !== needed);
      const left = possibleSquares(level, others, palms).filter(
        (square) => square !== needed.square,
      );

      return left.length > 1;
    })
  );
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

/*
 * Hides a treasure, on an old map with clues to it. Goes through the shuffled
 * squares in order instead of drawing until a map works, so it always ends.
 */
export function drawMap(
  level: number,
  randomInt: RandomInt = cryptoRandomInt,
): TreasureMap {
  const { size, oldClues, palmCount = 0 } = LEVELS[level];
  const treasure = randomInt(size * size);
  if (!oldClues) return { treasure, oldDigs: [], palms: [] };

  const squares = shuffle(
    Array.from({ length: size * size }, (_, square) => square).filter(
      (square) => square !== treasure,
    ),
    randomInt,
  );
  for (const pick of picksOf(squares, palmCount + oldClues.length)) {
    const palms = pick.slice(0, palmCount);
    const oldDigs = pick.slice(palmCount).map((square, index) => ({
      square,
      clue: clueFor(level, treasure, square, oldClues[index]),
    }));
    const map = { treasure, oldDigs, palms };
    if (isSolvedByAll(level, map)) return map;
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
