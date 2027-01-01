import type { ItemKind } from "@/features/river-crossing/engine/cast";
import type { CSSProperties } from "react";

/* The two ends of what a coat's colour can be. */
export type Coat = readonly [from: string, to: string];

/*
 * Small differences, so that two of a kind aren't copies (0002). A drawing
 * paints its coat with `var(--coat, <usual colour>)`; only the scene sets it.
 *
 * Contrast rule (0002): both ends, and all between, are ≥ 3:1 on the disc, and
 * so are the eyes, beak or nose on the coat. The cat and the fox have no room
 * for more.
 */
export const ITEM_COATS: Record<ItemKind, Coat> = {
  wolf: ["#434f63", "#64728a"],
  fox: ["#ea580c", "#cf4a0a"],
  cat: ["#6b7280", "#89847f"],
  sheep: ["#ffffff", "#efe3cd"],
  goat: ["#b4602f", "#c8742f"],
  dog: ["#1f2937", "#4d3a2e"],
  hen: ["#ffffff", "#fbeed8"],
  chick: ["#fdec8a", "#fccb2e"],
  mouse: ["#76609a", "#94667c"],
  cow: ["#1f2937", "#5a3c28"],
  corn: ["#fbdc5c", "#f2b01e"],
  // The leaf in the middle.
  cabbage: ["#86efac", "#bef264"],
  cheese: ["#fbbf24", "#fdd873"],
  skunk: ["#1f2937", "#443556"],
  goose: ["#ffffff", "#fbeed8"],
  rooster: ["#c2410c", "#92400e"],
  elephant: ["#5b6b82", "#726e75"],
  owl: ["#7a4f2a", "#94643a"],
  // The mane.
  lion: ["#92400e", "#a84a10"],
  sparrow: ["#d99f60", "#e8bd8a"],
  donkey: ["#6a6660", "#85705f"],
  raccoon: ["#6f7681", "#857d78"],
  kangaroo: ["#d9975f", "#e8b07f"],
  budgie: ["#43a33c", "#6cc04a"],
};

/* A shade is where the colour lies between the ends: 0 is `from`, 1 is `to`. */
export function coatStyle(
  [from, to]: Coat,
  shade: number | undefined,
): CSSProperties | undefined {
  if (shade === undefined) return undefined;

  return {
    "--coat": `color-mix(in oklab, ${from}, ${to} ${Math.round(shade * 100)}%)`,
  } as CSSProperties;
}
