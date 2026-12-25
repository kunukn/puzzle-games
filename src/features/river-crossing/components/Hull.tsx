import type { ComponentProps } from "react";

/* The boat's side, in front of the passengers so they sit in it. */
export function Hull({
  seats,
  ...props
}: { seats: number } & ComponentProps<"svg">) {
  const width = (seats + 1.7) * 64;

  return (
    <svg viewBox={`0 0 ${width} 29`} aria-hidden {...props}>
      <path
        d={`M1 2 H${width - 1} Q${width - 8} 28 ${width - 34} 28 H34 Q8 28 1 2 Z`}
        fill="#92400e"
      />
      <path d={`M1 2 H${width - 1} L${width - 3} 9 H3 Z`} fill="#d97706" />
    </svg>
  );
}
