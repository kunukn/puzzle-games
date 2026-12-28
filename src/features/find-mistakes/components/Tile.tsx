import {
  COLORS,
  partsOf,
  type Figure,
  type Shape,
} from "@/features/find-mistakes/figures";
import type { ReactNode } from "react";

/* Drawn without a colour: `Tile` fills them. */
const SHAPES: Record<Shape, ReactNode> = {
  circle: <circle cx="12" cy="12" r="9" />,
  square: <rect x="4" y="4" width="16" height="16" rx="2" />,
  triangle: <path d="M12 3 L22 20.5 H2 Z" />,
  star: (
    <path d="M12 1.5 l3.1 6.6 7.2 .9 -5.3 5 1.4 7.1 -6.4 -3.5 -6.4 3.5 1.4 -7.1 -5.3 -5 7.2 -.9 z" />
  ),
  heart: (
    <path d="M12 21 C-3 11 3 2.5 8 3.5 Q11 4 12 7 Q13 4 16 3.5 C21 2.5 27 11 12 21 Z" />
  ),
  plus: (
    <path d="M8.5 3 h7 v5.5 h5.5 v7 h-5.5 v5.5 h-7 v-5.5 h-5.5 v-7 h5.5 z" />
  ),
};

/*
 * The figure in a square. It scales with the square: three quarters of a large
 * one, and up to all of a small one, where 20px or more keeps shapes readable.
 */
export function Tile({ figure }: { figure: Figure }) {
  const { color, shape } = partsOf(figure);

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      fill={COLORS[color]}
      className="size-[min(100%,max(75%,1.25rem))]"
    >
      {SHAPES[shape]}
    </svg>
  );
}
