import type { SVGProps } from "react";

/* A palm on the treasure map; fixed colours like the board. */
export function Palm(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path d="M11 9 Q15 15 12.5 22.5 H9 Q12 15.5 9.5 9.5 Z" fill="#92400e" />
      <g fill="#15803d">
        <path d="M11 9 Q5 4 1 10 Q6 8.5 11 9 Z" />
        <path d="M11 9 Q17 4 22 9.5 Q17 8.5 11 9 Z" />
        <path d="M11 9 Q8 1.5 3 3.5 Q8 5 11 9 Z" />
        <path d="M11 9 Q14 1 20 3 Q14.5 5 11 9 Z" />
        <path d="M11 9 Q5.5 10 4.5 16 Q8 12 11 9 Z" />
        <path d="M11 9 Q18 10 19 15.5 Q15 12 11 9 Z" />
      </g>
      <circle cx="11" cy="9.5" r="1.8" fill="#92400e" />
    </svg>
  );
}
