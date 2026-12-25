import type { SVGProps } from "react";

/*
 * The game's picture on its landing card: a sandy grid with one dug square
 * holding a treasure chest, and a shovel. Fixed colours, not theme tokens: it
 * is an illustration and reads the same on a light or dark card.
 */
export function TreasureDigPicture(props: SVGProps<SVGSVGElement>) {
  const tileOrigins = [12, 37, 62, 87];

  return (
    <svg viewBox="0 0 120 120" aria-hidden {...props}>
      <rect
        x="4"
        y="4"
        width="112"
        height="112"
        rx="18"
        fill="#f2c96b"
        stroke="#d99a2b"
        strokeWidth="3"
      />
      {tileOrigins.flatMap((y) =>
        tileOrigins.map((x) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="21"
            height="21"
            rx="5"
            fill={x === 62 && y === 37 ? "#7a4a22" : "#fbe2a0"}
          />
        )),
      )}
      {/* Treasure chest in the dug square. */}
      <path d="M62 49 Q72.5 36 83 49 Z" fill="#b45309" />
      <rect x="62" y="48" width="21" height="12" rx="2" fill="#d97706" />
      <rect x="62" y="51" width="21" height="3" fill="#facc15" />
      <rect
        x="70.5"
        y="49"
        width="4"
        height="6.5"
        rx="1"
        fill="#fde047"
        stroke="#92400e"
        strokeWidth="1"
      />
      {/* Sparkles. */}
      <path
        d="M92 26 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z"
        fill="#fef08a"
        stroke="#ca8a04"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M55 28 l1.3 3.2 3.2 1.3 -3.2 1.3 -1.3 3.2 -1.3 -3.2 -3.2 -1.3 3.2 -1.3 z"
        fill="#fef08a"
        stroke="#ca8a04"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Shovel, tilted, its blade in the sand. */}
      <g transform="rotate(-40 46 96)">
        <rect x="44.5" y="58" width="3.5" height="32" rx="1.5" fill="#92400e" />
        <rect x="39" y="55" width="14.5" height="5" rx="2.5" fill="#92400e" />
        <path
          d="M38.5 88 h15.5 v9 q-7.75 10 -15.5 0 z"
          fill="#94a3b8"
          stroke="#475569"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
