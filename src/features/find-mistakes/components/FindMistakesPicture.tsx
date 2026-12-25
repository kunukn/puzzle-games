import type { SVGProps } from "react";

/*
 * The game's picture on its landing card: two screens with the same shapes,
 * but one differs, seen through a magnifier. Fixed colours, not theme tokens:
 * it is an illustration and reads the same on a light or dark card.
 */
export function FindMistakesPicture(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden {...props}>
      <rect
        x="4"
        y="4"
        width="112"
        height="112"
        rx="18"
        fill="#7dd3fc"
        stroke="#0284c7"
        strokeWidth="3"
      />
      {[14, 63].map((y) => (
        <g key={y} transform={`translate(14 ${y})`}>
          <rect
            width="92"
            height="43"
            rx="8"
            fill="#f0f9ff"
            stroke="#0284c7"
            strokeWidth="2"
          />
          <circle cx="18" cy="21.5" r="9" fill="#dc2626" />
          <path d="M46 11.5 L56.5 30.5 H35.5 Z" fill="#15803d" />
          {y === 14 && (
            <rect
              x="65"
              y="12.5"
              width="18"
              height="18"
              rx="2.5"
              fill="#2563eb"
            />
          )}
        </g>
      ))}
      {/* The magnifier over the odd one: a heart where a square should be. */}
      <path
        d="M99 97 L109 107"
        stroke="#92400e"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle
        cx="88"
        cy="84.5"
        r="16.5"
        fill="#fef9c3"
        stroke="#92400e"
        strokeWidth="4"
      />
      <path
        d="M88 95 C73 85 79 76 84 77 Q87 77.5 88 80 Q89 77.5 92 77 C97 76 103 85 88 95 Z"
        fill="#9333ea"
      />
    </svg>
  );
}
