import type { Carrier } from "@/features/river-crossing/engine/cast";
import type { Cell } from "./shoreLayout";

/*
 * The scene is measured in cells, the space of a one-seat item: the goal
 * shore on top, the river, then the start shore. Shores are only as deep as
 * the level's rows of items, to leave more room for bigger items.
 */
export const SHORE_PADDING = 0.12;
export const RIVER_HEIGHT = 2.3;
/* How far the sand reaches to each side of a shore's edge. */
export const SAND_REACH = 0.06;

/*
 * The sparrow on a back in the boat: how large it is, and where its middle is
 * from the top left of who carries it. It stays clear of the sail button above
 * it, or a tap on the bird would sail. So on the elephant, whose back is
 * higher, it sits a little deeper than on the cow.
 */
export const RIDER_SCALE = 0.55;
export const RIDER_SPOTS: Record<Carrier, { x: number; y: number }> = {
  cow: { x: 0.8, y: 0.145 },
  elephant: { x: 0.8, y: 0.12 },
};

/* The same for whoever hides in the kangaroo's pouch, ashore. */
export const POUCHED_SCALE = 0.38;
export const POUCH_SPOT = { x: 0.5, y: 0.605 };

export type Geometry = {
  /* The scene's width. */
  columns: number;
  /* Top and bottom of the river. */
  goalEdge: number;
  startEdge: number;
  height: number;
};

export function geometryOf(home: readonly Cell[], columns: number): Geometry {
  const rows = Math.max(...home.map(({ row }) => row)) + 1;
  const goalEdge = rows + 2 * SHORE_PADDING;
  const startEdge = goalEdge + RIVER_HEIGHT;

  return { columns, goalEdge, startEdge, height: startEdge + goalEdge };
}

/* Cells as a CSS length. The scene sets --cell, from its width and columns. */
export function cells(count: number) {
  return `calc(${count} * var(--cell))`;
}
