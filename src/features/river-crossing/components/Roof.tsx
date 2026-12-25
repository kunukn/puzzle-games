import type { ComponentProps } from "react";

/*
 * Keeps the passengers dry in rain and snow. The posts stand outside the seats,
 * so they cover no face, and end behind the hull.
 */
export function Roof({
  seats,
  ...props
}: { seats: number } & ComponentProps<"svg">) {
  const width = (seats + 1.7) * 64;

  return (
    <svg
      viewBox={`0 0 ${width} 67`}
      aria-hidden
      data-testid="boat-roof"
      {...props}
    >
      <path
        d={`M14 14 V67 M${width - 14} 14 V67`}
        stroke="#92400e"
        strokeWidth="5"
      />
      <path
        d={`M2 14 Q10 1 30 1 H${width - 30} Q${width - 10} 1 ${width - 2} 14 Z`}
        fill="#d97706"
      />
      <rect y="13" width={width} height="6" rx="3" fill="#92400e" />
    </svg>
  );
}
