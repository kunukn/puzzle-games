import type { ComponentProps } from "react";

const GOLD = "#fbbf24";
const RIM = "#b45309";

/*
 * The gold crown of a perfect chapter. The dark rim carries the shape on light
 * tabs, the gold on dark ones. Decorative: the tab's name gives the stars.
 */
export function Crown(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden {...props}>
      <g fill={RIM}>
        <circle cx="4" cy="10" r="2.8" />
        <circle cx="16" cy="5.4" r="3" />
        <circle cx="28" cy="10" r="2.8" />
        {/* The stroke only rounds the corners. */}
        <path
          d="M3.4 11 L10 16.5 L16 6.5 L22 16.5 L28.6 11 L26.4 27.5 H5.6 Z"
          stroke={RIM}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </g>
      <g fill={GOLD}>
        <path d="M6.4 15.6 L10.7 19.4 L16 10.8 L21.3 19.4 L25.6 15.6 L24.9 21.6 H7.1 Z" />
        <rect x="7.3" y="23.4" width="17.4" height="2.4" rx="0.6" />
      </g>
    </svg>
  );
}
