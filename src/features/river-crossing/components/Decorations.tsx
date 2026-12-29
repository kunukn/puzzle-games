import {
  BEHIND_FLAG_X,
  type Decoration,
  type DecorationKind,
} from "@/features/river-crossing/scenery";
import type { ReactNode } from "react";
import { SAND_REACH, type Geometry } from "./geometry";

const PETALS = [0, 72, 144, 216, 288];

function Blossom({ petal, middle }: { petal: string; middle: string }) {
  return (
    <>
      <path
        d="M0 14 V-3 M0 10 Q5 9 7 4"
        fill="none"
        stroke="#4d7c0f"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {PETALS.map((angle) => (
        <circle
          key={angle}
          cy="-10"
          r="4"
          fill={petal}
          transform={`rotate(${angle} 0 -5)`}
        />
      ))}
      <circle cy="-5" r="3" fill={middle} />
    </>
  );
}

function Blades({ fill }: { fill: string }) {
  return (
    <path
      d="M-10 12 Q-10 2 -14 -4 Q-5 0 -4 12 Z M-4 12 Q-3 -2 1 -10 Q4 0 3 12 Z M3 12 Q5 2 12 -3 Q9 4 9 12 Z"
      fill={fill}
    />
  );
}

const STONE = (
  <>
    <path d="M-13 11 Q-14 -2 -3 -5 Q10 -7 13 11 Z" fill="#8a97a8" />
    <path d="M-8 3 Q-7 -2 -2 -3 Q1 -1 -2 1 Q-5 1 -8 3 Z" fill="#cbd5e1" />
  </>
);

/*
 * 100 units to a cell, each about 30 wide around its middle. Small, flat and
 * without a disc, so that they don't look like something to tap.
 */
const DRAWINGS: Record<DecorationKind, ReactNode> = {
  flower: <Blossom petal="#f472b6" middle="#fef08a" />,
  daisy: <Blossom petal="#ffffff" middle="#f59e0b" />,
  grass: <Blades fill="#5b8f33" />,
  stone: STONE,
  reed: (
    <>
      <path
        d="M-8 14 Q-8 -4 -11 -14 M0 14 V-20 M7 14 Q7 0 11 -9"
        fill="none"
        stroke="#4d7c0f"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M0 -20 V-9 M11 -9 L9.5 0"
        stroke="#78350f"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </>
  ),
  mushroom: (
    <>
      <path d="M-4 0 H4 L5 12 Q0 14 -5 12 Z" fill="#fef3c7" />
      <path d="M-13 1 Q-11 -13 0 -13 Q11 -13 13 1 Z" fill="#c2410c" />
      <circle cx="-5" cy="-5" r="2.2" fill="#fef3c7" />
      <circle cx="4" cy="-7" r="2.6" fill="#fef3c7" />
    </>
  ),
  snowyGrass: <Blades fill="#93a8a0" />,
  snowyStone: (
    <>
      {STONE}
      <path
        d="M-13 2 Q-10 -8 0 -8 Q9 -8 12 2 Q7 -1 4 1 Q0 -2 -4 1 Q-9 -1 -13 2 Z"
        fill="#ffffff"
      />
    </>
  ),
  /*
   * The shaded side is what shows on the palest snow. The shadow and the snow
   * in front of it make it stand in the scene, not lie on top like a sticker.
   */
  snowman: (
    <g transform="translate(0 20.5)">
      <ellipse
        cx="17"
        cy="-3.5"
        rx="19"
        ry="4.5"
        fill="#a9bfd4"
        opacity="0.55"
      />
      <path
        d="M-12 -13 L-24 -23 M12 -13 L24 -21"
        stroke="#78350f"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <g fill="#a9bfd4">
        <circle cy="-11" r="14" />
        <circle cy="-31" r="10" />
      </g>
      <g fill="#ffffff">
        <circle cx="-1.6" cy="-12" r="12" />
        <circle cx="-1.2" cy="-31.6" r="8.6" />
      </g>
      <path
        d="M-9 -24 Q0 -20 9 -24 L9 -20 Q0 -16 -9 -20 Z M4 -21 L9 -10 L4 -9 L0 -19 Z"
        fill="#dc2626"
      />
      <g fill="#1f2937">
        <circle cx="-3.5" cy="-33" r="1.6" />
        <circle cx="3.5" cy="-33" r="1.6" />
      </g>
      <path d="M0 -31 L10 -29 L0 -27.5 Z" fill="#ea580c" />
      <path
        d="M-24 2 Q-29 0 -23 -2 Q-18 -4 -13 -4.5 Q-7 -8.5 0 -5.5 Q7 -3.5 12 -6.5 Q18 -6 23 -2 Q29 1 23 2 Q0 5 -24 2 Z"
        fill="#ffffff"
      />
      <path
        d="M-13 -4.5 Q-7 -8.5 0 -5.5 Q7 -3.5 12 -6.5"
        fill="none"
        stroke="#a9bfd4"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </g>
  ),
};

/* How far a decoration's middle stays from the ends of its shore. */
const MARGIN = 0.22;

function middleOf({ kind, shore, x, depth }: Decoration, geometry: Geometry) {
  const { columns, goalEdge, startEdge, height } = geometry;
  /*
   * In cells from the corner, like the flag (`Landscape.tsx`): its pole then
   * covers an arm and some snow, never the face, however wide the scene is.
   */
  if (x === BEHIND_FLAG_X) return [columns - 0.62, goalEdge - 1];

  const left = x * columns;
  // Reeds stand at the water, whatever was drawn.
  if (kind === "reed") {
    return [
      left,
      shore === "goal"
        ? goalEdge - SAND_REACH - 0.1
        : startEdge + SAND_REACH - 0.02,
    ];
  }

  const [top, bottom] =
    shore === "goal"
      ? [MARGIN, goalEdge - SAND_REACH - MARGIN]
      : [startEdge + SAND_REACH + MARGIN, height - MARGIN];

  return [left, top + depth * (bottom - top)];
}

type Props = { decorations: readonly Decoration[]; geometry: Geometry };

/* What grows and lies on the shores; part of an SVG measured in cells. */
export function Decorations({ decorations, geometry }: Props) {
  return decorations.map((decoration) => {
    const { kind, shore, x } = decoration;
    const [left, top] = middleOf(decoration, geometry);

    return (
      <g
        key={`${shore}-${x}`}
        transform={`translate(${left} ${top}) scale(0.01)`}
      >
        {DRAWINGS[kind]}
      </g>
    );
  });
}
