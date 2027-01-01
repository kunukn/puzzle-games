import { seededRandomInt } from "@/features/game-shell/seededRandom";
import { CAST } from "@/features/river-crossing/engine/cast";
import { LEVELS } from "@/features/river-crossing/engine/levels";
import { drawLineUp } from "@/features/river-crossing/engine/logic";
import {
  oneRowColumns,
  placeLineUp,
  SHORE_COLUMNS,
  SHORE_ROWS,
  shortPhoneColumns,
} from "./shoreLayout";

const SEEDS = Array.from({ length: 200 }, (_, seed) => seed);

function drawPlaces(level: number, seed: number, columns = SHORE_COLUMNS) {
  return placeLineUp(
    level,
    drawLineUp(LEVELS[level], seededRandomInt(seed)),
    columns,
  );
}

const levels = LEVELS.map(({ id }, level) => ({ id, level }));

describe.each(levels)("level $level ($id)", ({ level }) => {
  test.each([
    { shore: "two-row", columns: SHORE_COLUMNS, rows: SHORE_ROWS },
    {
      shore: "short phone's",
      columns: shortPhoneColumns(level),
      rows: SHORE_ROWS,
    },
    { shore: "one-row", columns: oneRowColumns(level), rows: 1 },
  ])("every line-up fits a $shore shore, none overlapping", (shore) => {
    for (const seed of SEEDS) {
      const taken = new Set<string>();

      for (const [item, { x, row }] of drawPlaces(
        level,
        seed,
        shore.columns,
      ).entries()) {
        const width = CAST[LEVELS[level].items[item]].seats;
        expect(x).toBeGreaterThanOrEqual(0);
        expect(x + width).toBeLessThanOrEqual(shore.columns);
        expect(row).toBeLessThan(shore.rows);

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
      const lineUp = drawPlaces(level, seed);

      for (const kind of new Set(items)) {
        const group = lineUp
          .filter((_, item) => items[item] === kind)
          .toSorted((a, b) => a.x - b.x);

        for (const [index, { x, row }] of group.entries()) {
          expect(row).toBe(group[0].row);
          expect(x).toBe(group[0].x + index * CAST[kind].seats);
        }
      }
    }
  });
});
