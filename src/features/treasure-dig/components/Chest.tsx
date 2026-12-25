import type { SVGProps } from "react";

/* The treasure chest, as in the game's picture; fixed colours like the board. */
export function Chest(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 22" aria-hidden {...props}>
      <path d="M2 11 Q12 -1 22 11 Z" fill="#b45309" />
      <rect x="2" y="10" width="20" height="11" rx="2" fill="#d97706" />
      <rect x="2" y="13" width="20" height="3" fill="#facc15" />
      <rect
        x="10"
        y="11"
        width="4"
        height="6.5"
        rx="1"
        fill="#fde047"
        stroke="#92400e"
        strokeWidth="1"
      />
    </svg>
  );
}
