import {
  BEHIND_FLAG_X,
  type Decoration,
  type DecorationKind,
  type VariedKind,
} from "@/features/river-crossing/scenery";
import type { ReactNode } from "react";
import { coatStyle, type Coat } from "./coats";
import { SAND_REACH, type Geometry } from "./geometry";
import { Snowman } from "./Snowman";

/* Tufts of grass (`SHAPE_COUNTS`): three blades, a tall one, a fan, windswept, low. */
export const BLADES: readonly string[] = [
  "M-10 12 Q-10 2 -14 -4 Q-5 0 -4 12 Z M-4 12 Q-3 -2 1 -10 Q4 0 3 12 Z M3 12 Q5 2 12 -3 Q9 4 9 12 Z",
  "M-8 12 Q-9 6 -13 2 Q-5 4 -4 12 Z M-5 12 Q-7 0 -3 -13 Q1 -1 0 12 Z M-1 12 Q1 1 7 -6 Q5 3 4 12 Z",
  "M-9 12 Q-10 6 -15 3 Q-7 3 -5 12 Z M-6 12 Q-6 1 -9 -7 Q-2 0 -2 12 Z M-2 12 Q-2 0 1 -9 Q3 0 2 12 Z M1 12 Q3 2 9 -6 Q6 3 5 12 Z M4 12 Q7 5 14 2 Q9 6 8 12 Z",
  "M-9 12 Q-9 5 -13 1 Q-5 3 -4 12 Z M-5 12 Q-5 0 -7 -8 Q0 -1 0 12 Z M-1 12 Q0 -3 13 -4 Q5 1 4 12 Z M3 12 Q5 7 11 5 Q8 8 8 12 Z",
  "M-11 12 Q-11 7 -16 4 Q-7 4 -6 12 Z M-7 12 Q-7 4 -9 -1 Q-2 3 -2 12 Z M-2 12 Q0 4 5 -4 Q5 4 3 12 Z M3 12 Q6 6 13 4 Q9 8 9 12 Z",
];

const GREEN: Coat = ["#4f8a3a", "#679130"];
/* Frosty to straw. */
const WINTRY: Coat = ["#93a8a0", "#a39f86"];

/* A game saved before these were drawn at random has only the first shape. */
type VariedProps = Pick<Decoration, "shape" | "isTurned" | "shade"> & {
  isSnowy: boolean;
};

function Grass({ shape = 0, isTurned, shade = 0, isSnowy }: VariedProps) {
  return (
    <g transform={isTurned ? "scale(-1 1)" : undefined}>
      <path
        d={BLADES[shape]}
        fill="var(--coat)"
        style={coatStyle(isSnowy ? WINTRY : GREEN, shade)}
      />
      {isSnowy && (
        <path
          d="M-15 13 Q-13 9.5 -7 9.5 Q-2 7 3 9.5 Q11 8.5 14 13 Q0 15.5 -15 13 Z"
          fill="#ffffff"
        />
      )}
    </g>
  );
}

type FlowerShape = {
  stem: string;
  leaves?: string;
  /* A small one that hasn't opened yet, at the end of a branch. */
  bud?: readonly [x: number, y: number];
  head: readonly [x: number, y: number, angle: number];
};

/*
 * `SHAPE_COUNTS`: one branch, two leaves, leaning, two branches, a short one,
 * a wavy one, one with a bud, a nodding one.
 */
export const FLOWERS: readonly FlowerShape[] = [
  { stem: "M0 14 V-3 M0 10 Q5 9 7 4", head: [0, -5, 0] },
  {
    stem: "M0 14 V-5",
    leaves:
      "M0 13.5 Q-9 12 -11 4 Q-2 5 0 13.5 Z M0 13.5 Q9 12 11 4 Q2 5 0 13.5 Z",
    head: [0, -6, 36],
  },
  { stem: "M-3 14 Q-3 4 3 -4 M-2.4 8 Q-8 8 -10 3", head: [3, -5, 11] },
  {
    stem: "M0 14 V-6 M0 13 Q6 12 8 7 M0 9.5 Q-6 8.5 -8 3.5",
    head: [0, -7, 0],
  },
  {
    stem: "M0 14 V2",
    leaves:
      "M0 14.5 Q-12 15 -15 7 Q-5 6 0 14.5 Z M0 14.5 Q9 15 12 9 Q4 8 0 14.5 Z",
    head: [0, 0, 20],
  },
  {
    stem: "M1.5 14 Q-2.5 9 -0.8 3 Q0 0 -1 -5",
    leaves: "M-1 9 Q7 11 11 3 Q2 2 -1 9 Z",
    head: [-1, -6, -8],
  },
  { stem: "M0 14 Q0 4 -3 -5 M0 12 Q8 11 9 4", bud: [9, 2], head: [-3, -6, 6] },
  {
    stem: "M-5.5 14 Q-6.5 1 2 -3",
    leaves: "M-5.5 14 Q5 16 8 9 Q-2 6 -5.5 14 Z",
    head: [4, -3.5, 22],
  },
];

const PETALS = [0, 72, 144, 216, 288];

/* The petals, from the usual colour: pink to lilac, and white to cream. */
const PINK: Coat = ["#f472b6", "#c98af0"];
const WHITE: Coat = ["#ffffff", "#fdeebb"];

function Flower({
  shape = 0,
  isTurned,
  shade = 0,
  petals,
  middle,
}: Omit<VariedProps, "isSnowy"> & { petals: Coat; middle: string }) {
  const { stem, leaves, bud, head } = FLOWERS[shape];
  const [x, y, angle] = head;

  return (
    <g
      transform={isTurned ? "scale(-1 1)" : undefined}
      style={coatStyle(petals, shade)}
    >
      <path
        d={stem}
        fill="none"
        stroke="#4d7c0f"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {leaves && <path d={leaves} fill="#4d7c0f" />}
      {bud && <circle cx={bud[0]} cy={bud[1]} r="3.2" fill="var(--coat)" />}
      <g transform={`translate(${x} ${y}) rotate(${angle})`}>
        {PETALS.map((petal) => (
          <circle
            key={petal}
            cy="-5"
            r="4"
            fill="var(--coat)"
            transform={`rotate(${petal})`}
          />
        ))}
        <circle r="3" fill={middle} />
      </g>
    </g>
  );
}

type StoneShape = { body: string; light: string; snow: string };

/* `SHAPE_COUNTS`: a dome, a flat one, a leaning one, a pair, a craggy one. */
export const STONES: readonly StoneShape[] = [
  {
    body: "M-13 11 Q-14 -2 -3 -5 Q10 -7 13 11 Z",
    light: "M-8 3 Q-7 -2 -2 -3 Q1 -1 -2 1 Q-5 1 -8 3 Z",
    snow: "M-13 2 Q-10 -8 0 -8 Q9 -8 12 2 Q7 -1 4 1 Q0 -2 -4 1 Q-9 -1 -13 2 Z",
  },
  {
    body: "M-16 11 Q-17 4 -9 2 Q0 -1 9 2 Q16 4 16 11 Z",
    light: "M-11 7 Q-10 4 -4 3.4 Q-1 4.4 -4 5.6 Q-8 5.6 -11 7 Z",
    snow: "M-16 7 Q-15 0 -7 -1 Q2 -4 10 -0.5 Q16 1 16 7 Q12 4 8 5.5 Q3 3 -2 5.5 Q-8 3.5 -16 7 Z",
  },
  {
    body: "M-13 11 Q-13 5 -6 -1 Q1 -8 7 -6 Q13 -3 12 11 Z",
    light: "M-7 4 Q-4 -1 2 -4 Q5 -3 2 -0.5 Q-3 1 -7 4 Z",
    snow: "M-11.5 4 Q-9 -1 -5 -4 Q2 -11 8 -8.5 Q14 -5 13 3 Q10 -1 7 1 Q3 -2 -1 1.5 Q-6 0.5 -11.5 4 Z",
  },
  {
    body: "M-15 11 Q-16 0 -7 -3 Q4 -5 6 11 Z M3 11 Q3 4 9 3 Q16 3 16 11 Z",
    light:
      "M-11 4 Q-10 0 -5 -1 Q-3 0.5 -5 2 Q-8 2 -11 4 Z M6 8 Q7 5.5 10 5.5 Q10 7 6 8 Z",
    snow: "M-15 3.5 Q-13 -6 -5 -6 Q3 -6 5 3.5 Q1 0.5 -2 2.5 Q-6 0 -9 2.5 Q-12 1 -15 3.5 Z M3.5 7 Q5 0.5 9.5 0.5 Q15 0.5 16 7.5 Q13 5 10.5 6.5 Q7 4.5 3.5 7 Z",
  },
  {
    body: "M-14 11 L-12 2 Q-11 0 -8 -1 L-1 -6 Q2 -7 4 -5 L10 1 Q12 3 13 11 Z",
    light: "M-9 5 L-8 2 L-1 -3 L0 0 L-5 2.5 Z",
    snow: "M-13 4 Q-12 -2 -8 -4 L-2 -8.5 Q2 -10.5 5.5 -8 L11 -2 Q13 0.5 12.5 5 Q9 0.5 6 2.5 Q2 -2 -2 1 Q-6 -0.5 -8 2.5 Q-11 1.5 -13 4 Z",
  },
];

/* Bluish to warm grey. */
const GREY: Coat = ["#8493aa", "#9f9890"];

/* Never mirrored: the light comes from the left. */
function Stone({ shape = 0, shade = 0, isSnowy }: VariedProps) {
  const { body, light, snow } = STONES[shape];

  return (
    <>
      <path d={body} fill="var(--coat)" style={coatStyle(GREY, shade)} />
      {isSnowy ? (
        <path d={snow} fill="#ffffff" />
      ) : (
        <path d={light} fill="#ffffff" opacity="0.5" />
      )}
    </>
  );
}

type MushroomShape = {
  stem: string;
  cap: string;
  dots: readonly (readonly [x: number, y: number, radius: number])[];
};

/*
 * `SHAPE_COUNTS`: a round one, a pointed one, a flat one, a pair, a leaning one,
 * a tall one, a stout one, a ball.
 */
export const MUSHROOMS: readonly MushroomShape[] = [
  {
    stem: "M-4 0 H4 L5 12 Q0 14 -5 12 Z",
    cap: "M-13 1 Q-11 -13 0 -13 Q11 -13 13 1 Z",
    dots: [
      [-5, -5, 2.2],
      [4, -7, 2.6],
    ],
  },
  {
    stem: "M-3 0 H3 Q3 7 4.5 12 Q0 14 -4.5 12 Q-3 7 -3 0 Z",
    cap: "M-10.5 2 Q-8 -5 -3.5 -12 Q0 -16 3.5 -12 Q8 -5 10.5 2 Q0 4.5 -10.5 2 Z",
    dots: [
      [1, -9, 1.7],
      [-4, -2.5, 2.1],
      [4.5, -1.5, 1.6],
    ],
  },
  {
    stem: "M-4 0 H4 Q4 7 6 12 Q0 14 -6 12 Q-4 7 -4 0 Z",
    cap: "M-16 2.5 Q-15 -7.5 0 -7.5 Q15 -7.5 16 2.5 Q0 5 -16 2.5 Z",
    dots: [
      [-9, -1, 1.8],
      [-1, -3.5, 2.3],
      [8, -1.5, 2],
    ],
  },
  {
    stem: "M-9.5 -1 H-3.5 L-2.5 12 Q-6.5 14 -10.5 12 Z M8 5 H12 L13 12 Q10 13.5 7 12 Z",
    cap: "M-16 0 Q-14.5 -13 -6.5 -13 Q1.5 -13 3 0 Z M4 6 Q5 -1.5 10 -1.5 Q15 -1.5 16 6 Z",
    dots: [
      [-10, -5, 2],
      [-4, -7.5, 2.2],
      [10.5, 2.2, 1.5],
    ],
  },
  {
    stem: "M-4 -2 L4 0 Q2 7 5 12 Q0 14 -5 12 Q-6 5 -4 -2 Z",
    cap: "M-13.2 -3.1 Q-9.1 -15.4 3.1 -13.2 Q13.3 -10 12.7 3.1 Q0.2 3 -13.2 -3.1 Z",
    dots: [
      [-4.5, -7.7, 2.3],
      [4.6, -5.3, 2.6],
    ],
  },
  {
    stem: "M-2 -5 H2.5 Q0 4 3.5 12.5 Q0 14 -3.5 12.5 Q-5 4 -2 -5 Z",
    cap: "M-9 -4 Q-8 -15 0.5 -15 Q9 -15 10 -4 Q0.5 -1 -9 -4 Z",
    dots: [
      [-3.5, -7.5, 1.9],
      [4, -9.5, 1.9],
    ],
  },
  {
    stem: "M-6 0 H6 Q12 13.5 0 13.5 Q-12 13.5 -6 0 Z",
    cap: "M-13 1.5 Q-14 -9 0 -9 Q14 -9 13 1.5 Q0 4.5 -13 1.5 Z",
    dots: [
      [-8, -2, 1.5],
      [0, -3.5, 3],
      [8, -2, 1.5],
    ],
  },
  {
    stem: "M-3.5 2 H3.5 L5 12 Q0 14 -5 12 Z",
    cap: "M-11 -4 C-11 -18 11 -18 11 -4 C11 7 -11 7 -11 -4 Z",
    dots: [
      [-5, -7, 2.2],
      [3.5, -9, 1.8],
      [-1, -0.5, 1.8],
      [6, -2.5, 2],
    ],
  },
];

/* Red to light brown. */
const CAP: Coat = ["#c2321c", "#b36a2c"];

function Mushroom({
  shape = 0,
  isTurned,
  shade = 0,
}: Omit<VariedProps, "isSnowy">) {
  const { stem, cap, dots } = MUSHROOMS[shape];

  return (
    <g transform={isTurned ? "scale(-1 1)" : undefined}>
      <path d={stem} fill="#fef3c7" />
      <path d={cap} fill="var(--coat)" style={coatStyle(CAP, shade)} />
      {dots.map(([x, y, radius]) => (
        <circle key={x} cx={x} cy={y} r={radius} fill="#fef3c7" />
      ))}
    </g>
  );
}

/*
 * 100 units to a cell, each about 30 wide around its middle. Small, flat and
 * without a disc, so that they don't look like something to tap.
 */
const DRAWINGS: Record<
  Exclude<DecorationKind, "snowman" | VariedKind>,
  ReactNode
> = {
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
};

/* How far a decoration's middle stays from the ends of its shore. */
const MARGIN = 0.22;

function middleOf({ kind, shore, x, depth }: Decoration, geometry: Geometry) {
  const { columns, goalEdge, startEdge, height } = geometry;
  /*
   * Behind the flag, in cells from the corner like the flag (`Landscape.tsx`):
   * its pole then never covers the face, however wide the scene is.
   */
  const left = x === BEHIND_FLAG_X ? columns - 0.62 : x * columns;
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

/* One of them, around its middle; 100 units to a cell. */
export function DecorationPicture({
  kind,
  arms,
  nose,
  isTurned,
  shade,
  shape,
}: Omit<Decoration, "shore" | "x" | "depth">) {
  const varied = { shape, isTurned, shade };

  switch (kind) {
    case "snowman":
      return (
        <Snowman arms={arms} nose={nose} isTurned={isTurned} shade={shade} />
      );
    case "flower":
      return <Flower {...varied} petals={PINK} middle="#fef08a" />;
    case "daisy":
      return <Flower {...varied} petals={WHITE} middle="#f59e0b" />;
    case "grass":
    case "snowyGrass":
      return <Grass {...varied} isSnowy={kind === "snowyGrass"} />;
    case "stone":
    case "snowyStone":
      return <Stone {...varied} isSnowy={kind === "snowyStone"} />;
    case "mushroom":
      return <Mushroom {...varied} />;
    default:
      return DRAWINGS[kind];
  }
}

type Props = { decorations: readonly Decoration[]; geometry: Geometry };

/* What grows and lies on the shores; part of an SVG measured in cells. */
export function Decorations({ decorations, geometry }: Props) {
  return decorations.map((decoration) => {
    const { shore, x } = decoration;
    const [left, top] = middleOf(decoration, geometry);

    return (
      <g
        key={`${shore}-${x}`}
        data-testid="decoration"
        transform={`translate(${left} ${top}) scale(0.01)`}
      >
        <DecorationPicture {...decoration} />
      </g>
    );
  });
}
