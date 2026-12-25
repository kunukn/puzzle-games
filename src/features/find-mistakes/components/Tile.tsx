import type { ReactNode } from "react";

/*
 * One icon per value (VALUE_COUNT in logic.ts). Each differs in both shape and
 * colour, so colour-blind players can tell them apart. Colours are fixed, at 3:1 contrast or more on the screens' pale background.
 */
const SHAPES: readonly ReactNode[] = [
  <circle key="circle" cx="12" cy="12" r="9" fill="#dc2626" />,
  <rect
    key="square"
    x="4"
    y="4"
    width="16"
    height="16"
    rx="2"
    fill="#2563eb"
  />,
  <path key="triangle" d="M12 3 L22 20.5 H2 Z" fill="#15803d" />,
  <path
    key="star"
    d="M12 1.5 l3.1 6.6 7.2 .9 -5.3 5 1.4 7.1 -6.4 -3.5 -6.4 3.5 1.4 -7.1 -5.3 -5 7.2 -.9 z"
    fill="#c2620a"
  />,
  <path
    key="heart"
    d="M12 21 C-3 11 3 2.5 8 3.5 Q11 4 12 7 Q13 4 16 3.5 C21 2.5 27 11 12 21 Z"
    fill="#9333ea"
  />,
  <path
    key="plus"
    d="M8.5 3 h7 v5.5 h5.5 v7 h-5.5 v5.5 h-7 v-5.5 h-5.5 v-7 h5.5 z"
    fill="#334155"
  />,
];

/*
 * The icon in a square. It scales with the square: three quarters of a large
 * one, and up to all of a small one, where 20px or more keeps shapes readable.
 */
export function Tile({ value }: { value: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="size-[min(100%,max(75%,1.25rem))]"
    >
      {SHAPES[value]}
    </svg>
  );
}
