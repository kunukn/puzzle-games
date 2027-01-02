import { cn } from "@/utils/cn";
import type { ComponentProps } from "react";

/*
 * Between the captain and the first seat, 1.35 cells from the hull's end. A little
 * to the left of that, as the captain's disc is smaller than an animal's.
 */
const BARRIER_X = 1.33 * 64;

/*
 * The boat's side, in front of the passengers so they sit in it. The barrier is
 * a small post that keeps them from the captain. It stands above the picture's own
 * box, in the gap between the round pictures, so only where there is such a gap.
 */
export function Hull({
  seats,
  hasBarrier = false,
  className,
  ...props
}: { seats: number; hasBarrier?: boolean } & ComponentProps<"svg">) {
  const width = (seats + 1.7) * 64;

  return (
    <svg
      viewBox={`0 0 ${width} 29`}
      aria-hidden
      className={cn("overflow-visible", className)}
      {...props}
    >
      {hasBarrier && (
        <path
          data-testid="boat-barrier"
          d={`M${BARRIER_X - 3.5} 3 L${BARRIER_X - 2} -6.5 a2 2 0 0 1 4 0 L${BARRIER_X + 3.5} 3 Z`}
          fill="#92400e"
        />
      )}
      <path
        d={`M1 2 H${width - 1} Q${width - 8} 28 ${width - 34} 28 H34 Q8 28 1 2 Z`}
        fill="#92400e"
      />
      <path d={`M1 2 H${width - 1} L${width - 3} 9 H3 Z`} fill="#d97706" />
    </svg>
  );
}
