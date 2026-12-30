import type { CrownKind } from "@/features/game-shell/crowns";
import type { ComponentProps } from "react";

/* The fills have at least 3:1 on a chosen tab in dark mode; a darker bronze does not. */
const COLORS = {
  gold: { fill: "#fbbf24", rim: "#b45309" },
  silver: { fill: "#dbe3ec", rim: "#64748b" },
  bronze: { fill: "#e0935f", rim: "#7c2d12" },
} as const satisfies Record<CrownKind, { fill: string; rim: string }>;

type Props = ComponentProps<"svg"> & { kind: CrownKind };

/*
 * The crown of a chapter with every level won. The dark rim carries the shape
 * on light tabs, the fill on dark ones. Decorative: the tab's name says it too.
 */
export function Crown({ kind, ...props }: Props) {
  const { fill, rim } = COLORS[kind];

  return (
    <svg viewBox="0 0 32 32" aria-hidden {...props}>
      <g fill={rim}>
        <circle cx="4" cy="10" r="2.8" />
        <circle cx="16" cy="5.4" r="3" />
        <circle cx="28" cy="10" r="2.8" />
        {/* The stroke only rounds the corners. */}
        <path
          d="M3.4 11 L10 16.5 L16 6.5 L22 16.5 L28.6 11 L26.4 27.5 H5.6 Z"
          stroke={rim}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </g>
      <g fill={fill}>
        <path d="M6.4 15.6 L10.7 19.4 L16 10.8 L21.3 19.4 L25.6 15.6 L24.9 21.6 H7.1 Z" />
        <rect x="7.3" y="23.4" width="17.4" height="2.4" rx="0.6" />
      </g>
    </svg>
  );
}
