import { seededRandomInt } from "@/features/game-shell/seededRandom";
import {
  clueFor,
  drawMap,
  LEVELS,
  possibleSquares,
  ringSquares,
  SPARE_DIGS,
  type Clue,
  type Dig,
} from "./logic";

const ARROW_LEVEL = LEVELS.findIndex((level) => level.clue === "arrow");
const RING_LEVEL = LEVELS.findIndex((level) => level.clue === "ring");

/* Square index on a grid of `size`, from row and column. */
const at = (row: number, column: number, size: number) => row * size + column;

describe("clueFor", () => {
  test("says found when the dig hits the treasure", () => {
    expect(clueFor(RING_LEVEL, 7, 7)).toEqual({ kind: "found" });
  });

  test("points an arrow at the treasure on the arrow level", () => {
    const { size } = LEVELS[ARROW_LEVEL];
    const center = at(2, 2, size);

    expect(clueFor(ARROW_LEVEL, at(0, 4, size), center)).toEqual({
      kind: "arrow",
      direction: "upRight",
    });
    expect(clueFor(ARROW_LEVEL, at(4, 2, size), center)).toEqual({
      kind: "arrow",
      direction: "down",
    });
    // Not on a straight line or diagonal: the arrow rounds to the quadrant.
    expect(clueFor(ARROW_LEVEL, at(3, 0, size), center)).toEqual({
      kind: "arrow",
      direction: "downLeft",
    });
  });

  test("counts distance in king moves, so a diagonal step counts as one", () => {
    const { size } = LEVELS[RING_LEVEL];

    expect(clueFor(RING_LEVEL, at(3, 3, size), at(0, 0, size))).toEqual({
      kind: "distance",
      distance: 3,
    });
    expect(clueFor(RING_LEVEL, at(1, 4, size), at(0, 0, size))).toEqual({
      kind: "distance",
      distance: 4,
    });
  });
});

test("ringSquares lights a square ring, cut off at the grid's edge", () => {
  // Distance 1 around a corner of a 6×6 grid: only 3 squares fit.
  expect(ringSquares(0, 1, 6).toSorted((a, b) => a - b)).toEqual([1, 6, 7]);
  // Distance 1 around a middle square: all 8 neighbours.
  expect(ringSquares(at(2, 2, 6), 1, 6)).toHaveLength(8);
});

describe("possibleSquares", () => {
  test("narrows to the squares that fit every clue, and never loses the treasure", () => {
    const level = RING_LEVEL;
    const treasure = 20;
    const digs: Dig[] = [0, 35, 5].map((square) => ({
      square,
      clue: clueFor(level, treasure, square),
    }));

    let previous = LEVELS[level].size ** 2;
    for (let count = 1; count <= digs.length; count++) {
      const possible = possibleSquares(level, digs.slice(0, count));
      expect(possible).toContain(treasure);
      expect(possible.length).toBeLessThan(previous);
      previous = possible.length;
    }
  });
});

/*
 * A careful player: each dig picks the square whose worst clue leaves the
 * fewest possible squares. If even this player ran short, the limit would
 * be unfair, so this guards LEVELS against a size or limit change.
 */
function carefulDigCount(level: number, treasure: number): number {
  const { size } = LEVELS[level];
  const digs: Dig[] = [];

  for (;;) {
    const possible = possibleSquares(level, digs);
    let best = { square: -1, worst: Infinity, isPossible: false };

    for (let square = 0; square < size * size; square++) {
      if (digs.some((dig) => dig.square === square)) continue;

      const groups = new Map<string, number>();
      for (const candidate of possible) {
        const key = JSON.stringify(clueFor(level, candidate, square));
        groups.set(key, (groups.get(key) ?? 0) + 1);
      }
      const worst = Math.max(...groups.values());
      const isPossible = possible.includes(square);
      if (
        worst < best.worst ||
        (worst === best.worst && isPossible && !best.isPossible)
      ) {
        best = { square, worst, isPossible };
      }
    }

    const clue: Clue = clueFor(level, treasure, best.square);
    digs.push({ square: best.square, clue });
    if (clue.kind === "found") return digs.length;
  }
}

const levels = LEVELS.map((config, level) => ({ ...config, level }));

describe.each(levels.filter(({ oldClues }) => !oldClues))(
  "level $level ($size×$size, $clue)",
  ({ level, size, maxDigs }) => {
    test("lets careful play earn the star wherever the treasure is", () => {
      const mostDigs = Math.max(
        ...Array.from({ length: size * size }, (_, treasure) =>
          carefulDigCount(level, treasure),
        ),
      );

      expect(mostDigs + SPARE_DIGS).toBeLessThanOrEqual(maxDigs);
    });
  },
);

describe.each(levels.filter(({ oldClues }) => oldClues))(
  "old map $id",
  ({ level, size }) => {
    /* The squares that fit the clues and aren't dug, so a player may choose. */
    const answers = (digs: readonly Dig[], palms: readonly number[]) =>
      possibleSquares(level, digs, palms).filter(
        (square) => !digs.some((dig) => dig.square === square),
      );

    test("has one answer and no needless clue, wherever the treasure is", () => {
      for (let square = 0; square < size * size; square++) {
        const seeded = seededRandomInt(square);
        let isFirst = true;
        // The first number drawn is the treasure's square.
        const { treasure, oldDigs, palms } = drawMap(level, (max) => {
          if (!isFirst) return seeded(max);
          isFirst = false;

          return square;
        });

        expect(treasure).toBe(square);
        expect(answers(oldDigs, palms)).toEqual([treasure]);
        for (const left of oldDigs) {
          const others = oldDigs.filter((dig) => dig !== left);
          const open = answers(others, palms).filter(
            (other) => other !== left.square,
          );
          expect(open.length).toBeGreaterThan(1);
        }
        if (palms.length === 0) continue;

        // Without the palm clue, a palm is still a square one can't dig.
        const open = answers(oldDigs, []).filter(
          (other) => !palms.includes(other),
        );
        expect(open.length).toBeGreaterThan(1);
      }
    });

    test("gives a new map every time", () => {
      const randomInt = seededRandomInt(1);
      const maps = Array.from({ length: 20 }, () =>
        JSON.stringify(drawMap(level, randomInt)),
      );

      expect(new Set(maps).size).toBeGreaterThan(18);
    });
  },
);

test("with palms, the treasure is beside one, also slantwise, never under it", () => {
  // The palm is in the top-left corner of the 5×5 map, with three neighbours.
  expect(possibleSquares(ARROW_LEVEL, [], [0])).toEqual([1, 5, 6]);
  // Two palms beside each other: neither can hide the treasure.
  expect(possibleSquares(ARROW_LEVEL, [], [0, 1])).toEqual([2, 5, 6, 7]);
});

test("an old map can mix arrows and dots", () => {
  const level = LEVELS.findIndex(({ id }) => id === "old-arrow-and-dots");
  const { oldDigs } = drawMap(level, seededRandomInt(1));

  expect(oldDigs.map(({ clue }) => clue.kind).toSorted()).toEqual([
    "arrow",
    "distance",
    "distance",
  ]);
});

test("every level is harder than the one before it, and has its own id", () => {
  const scores = LEVELS.map(({ score }) => score);

  expect(scores).toEqual(scores.toSorted((a, b) => a - b));
  expect(new Set(scores).size).toBe(LEVELS.length);
  expect(new Set(LEVELS.map(({ id }) => id)).size).toBe(LEVELS.length);
});
