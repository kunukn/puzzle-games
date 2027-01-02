import { CAST } from "@/features/river-crossing/engine/cast";
import { LEVELS } from "@/features/river-crossing/engine/levels";
import { placesTaken } from "@/features/river-crossing/engine/logic";

/* A shore's size in cells, where two rows make the items largest. */
export const SHORE_COLUMNS = 5;
/* On a short phone, for levels that need more than five. */
export const SHORT_PHONE_COLUMNS = 6;
export const SHORE_ROWS = 2;

/* The columns that put all of a level's items in one row, for landscape windows. */
export function oneRowColumns(level: number): number {
  const everyone = [...LEVELS[level].items.keys()];

  return Math.max(SHORE_COLUMNS, placesTaken(LEVELS[level], everyone));
}

/* One row for up to six seats' worth of items, else two. */
export function shortPhoneColumns(level: number): number {
  return Math.min(SHORT_PHONE_COLUMNS, oneRowColumns(level));
}

/* An item's place on a shore, in cells from its top left; `x` may be a half. */
export type Cell = { x: number; row: number };

/*
 * Every item's place, by index in the level. A kind takes the first row with
 * room for all of it. One too wide for any row is split in two halves, which
 * leaves more room beside each than one full row and a rest. Rows are then centred.
 */
export function placeLineUp(
  level: number,
  lineUp: readonly number[],
  columns: number,
): Cell[] {
  const { items } = LEVELS[level];
  const cells: Cell[] = [];
  const rowWidths: number[] = [];

  for (const kind of new Set(lineUp.map((item) => items[item]))) {
    const group = lineUp.filter((item) => items[item] === kind);
    const isTooWide = placesTaken(LEVELS[level], group) > columns;
    const half = Math.ceil(group.length / 2);
    const parts = isTooWide
      ? [group.slice(0, half), group.slice(half)]
      : [group];

    for (const part of parts) {
      const partWidth = placesTaken(LEVELS[level], part);
      let row = rowWidths.findIndex((width) => width + partWidth <= columns);
      if (row === -1) row = rowWidths.push(0) - 1;

      for (const item of part) {
        cells[item] = { x: rowWidths[row], row };
        rowWidths[row] += CAST[kind].seats;
      }
    }
  }

  return cells.map(({ x, row }) => ({
    x: x + (columns - rowWidths[row]) / 2,
    row,
  }));
}
