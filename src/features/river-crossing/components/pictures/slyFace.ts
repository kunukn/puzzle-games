import type { CSSProperties } from "react";

/*
 * With food it would eat: the donkey's ears go back a little, the raccoon's
 * too, and its lids drop (0002).
 */
export const SLY_FACE = { "--sly": 1 } as CSSProperties;

/* Short, so that a face settles before most players tap sail. */
export const EAR_MOVE =
  "transition-transform duration-300 motion-reduce:transition-none";
