import type { CSSProperties, ReactNode } from "react";
import { cells, RIVER_HEIGHT, type Geometry } from "./geometry";

/* Lies flat; the notch is narrow, as a wide one looks like an open mouth. */
function Pad({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <ellipse cy="1.8" rx="18" ry="9" fill="#0c4a6e" opacity="0.25" />
      <path d="M0 0 L14.7 -5.2 A18 9 0 1 0 17.6 -1.9 Z" fill="#15803d" />
      <path
        d="M-3 1 L-12 -2 M-2 2.5 L-7 6 M1 2.5 L6 5.8 M-1 -1.5 L-3 -6"
        stroke="#4ade80"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.6"
      />
    </g>
  );
}

function Flower({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g fill="#f472b6">
        <ellipse
          cx="-6.5"
          cy="-3"
          rx="3"
          ry="6.5"
          transform="rotate(-58 -6.5 -3)"
        />
        <ellipse
          cx="6.5"
          cy="-3"
          rx="3"
          ry="6.5"
          transform="rotate(58 6.5 -3)"
        />
        <ellipse cy="-7" rx="3.2" ry="7" />
      </g>
      <g fill="#fbcfe8">
        <ellipse
          cx="-3.6"
          cy="-5"
          rx="3"
          ry="6.5"
          transform="rotate(-28 -3.6 -5)"
        />
        <ellipse
          cx="3.6"
          cy="-5"
          rx="3"
          ry="6.5"
          transform="rotate(28 3.6 -5)"
        />
      </g>
      <circle cy="-1.5" r="2.4" fill="#fde047" />
    </g>
  );
}

type Cluster = {
  key: string;
  style: CSSProperties;
  /* Out of step with each other. */
  delay: string;
  picture: ReactNode;
};

/*
 * In the two corners of the river that the waiting boat and the sail button
 * leave free. The boat sails over what little is in its way.
 */
function clustersOf({ goalEdge }: Geometry): Cluster[] {
  return [
    {
      key: "goal",
      delay: "0s",
      style: { left: "0.1em", top: `${goalEdge + 0.1}em` },
      picture: (
        <>
          <Pad x={19} y={18} />
          <Pad x={52} y={26} size={0.75} />
          <Flower x={15} y={16} />
        </>
      ),
    },
    {
      key: "start",
      delay: "-2.3s",
      style: { right: "0.04em", top: `${goalEdge + RIVER_HEIGHT - 0.48}em` },
      picture: (
        <>
          <Pad x={50} y={16} size={0.7} />
          <Pad x={34} y={29} size={0.9} />
          <Flower x={31} y={27} />
        </>
      ),
    },
  ];
}

/* They grow where they are, so they stay with reduced motion. */
export function WaterLilies({ geometry }: { geometry: Geometry }) {
  return clustersOf(geometry).map(({ key, style, delay, picture }) => (
    <div
      key={key}
      aria-hidden
      className="pointer-events-none absolute"
      style={{ fontSize: cells(1), ...style }}
    >
      <svg
        viewBox="0 0 68 40"
        className="h-[0.4em] w-[0.68em] motion-safe:animate-lily"
        style={{ "--sway": "0.03em", animationDelay: delay } as CSSProperties}
      >
        {picture}
      </svg>
    </div>
  ));
}
