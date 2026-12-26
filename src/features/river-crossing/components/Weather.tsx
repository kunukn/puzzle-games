import type { Fall } from "@/features/river-crossing/scenery";
import type { CSSProperties } from "react";
import { cells } from "./geometry";

type Layer = {
  /* The tile's size, and what is drawn on it, in twentieths of a cell. */
  width: number;
  height: number;
  drawing: string;
  /* Falls slanted: one tile to the right for every tile down. */
  isSlanted?: boolean;
  seconds: number;
};

/* Short strokes that lean the way they fall. */
function drops(
  places: readonly (readonly [x: number, y: number])[],
  length: number,
  lean: number,
) {
  const strokes = places
    .map(([x, y]) => `M${x} ${y}l${length * lean} ${length}`)
    .join("");

  return `<path d='${strokes}' stroke='white' stroke-opacity='.32' stroke-width='.5' stroke-linecap='round'/>`;
}

function flakes(
  places: readonly (readonly [x: number, y: number])[],
  r: number,
) {
  return places
    .map(([x, y]) => `<circle cx='${x}' cy='${y}' r='${r}' fill='white'/>`)
    .join("");
}

/* Nothing may cross a tile's edge, where it would be cut off. */
const LAYERS: Record<Fall, Layer[]> = {
  rain: [
    {
      width: 40,
      height: 40,
      drawing: drops(
        [
          [4, 3],
          [30, 8],
          [17, 21],
          [35, 31],
        ],
        3.5,
        0,
      ),
      seconds: 1.6,
    },
    {
      width: 56,
      height: 56,
      drawing: drops(
        [
          [9, 8],
          [45, 22],
          [24, 42],
        ],
        5,
        0,
      ),
      seconds: 1.9,
    },
  ],
  // Falls as fast as the rain: a taller tile takes longer.
  storm: [
    {
      width: 24,
      height: 60,
      drawing: drops(
        [
          [3, 3],
          [14, 14],
          [6, 27],
          [18, 38],
          [9, 50],
        ],
        6,
        0.4,
      ),
      isSlanted: true,
      seconds: 2.4,
    },
    {
      width: 32,
      height: 80,
      drawing: drops(
        [
          [5, 6],
          [20, 24],
          [10, 44],
          [25, 62],
        ],
        8,
        0.4,
      ),
      isSlanted: true,
      seconds: 2.7,
    },
  ],
  snow: [
    {
      width: 40,
      height: 40,
      drawing: flakes(
        [
          [5, 5],
          [19, 14],
          [33, 8],
          [11, 27],
          [27, 33],
          [37, 24],
        ],
        0.7,
      ),
      seconds: 9,
    },
    {
      width: 28,
      height: 84,
      drawing: flakes(
        [
          [6, 7],
          [20, 22],
          [11, 45],
          [23, 60],
          [7, 74],
        ],
        1.1,
      ),
      isSlanted: true,
      seconds: 13,
    },
  ],
  lightSnow: [
    {
      width: 50,
      height: 50,
      drawing: flakes(
        [
          [8, 9],
          [33, 21],
          [17, 38],
        ],
        0.7,
      ),
      seconds: 14,
    },
    {
      width: 44,
      height: 88,
      drawing: flakes(
        [
          [10, 14],
          [32, 41],
          [16, 70],
        ],
        0.9,
      ),
      isSlanted: true,
      seconds: 18,
    },
  ],
};

function tileOf({ width, height, drawing }: Layer) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}' width='${width}' height='${height}'>${drawing}</svg>`;

  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/* Twentieths of a cell as a CSS length. */
function units(count: number) {
  return cells(count / 20);
}

/*
 * Rain or snow over the scene, never in the way of a tap. Each layer is one
 * tiled picture, a tile larger than the scene, that moves by a tile. Not shown
 * with reduced motion, where drops would hang in the air.
 */
export function Weather({ fall, isSlow }: { fall: Fall; isSlow?: boolean }) {
  return LAYERS[fall].map((layer) => {
    const { width, height, isSlanted, seconds } = layer;

    return (
      <div
        key={height}
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 z-20 animate-fall motion-reduce:hidden"
        style={
          {
            top: units(-height),
            left: isSlanted ? units(-width) : 0,
            backgroundImage: tileOf(layer),
            backgroundSize: `${units(width)} ${units(height)}`,
            "--fall-x": isSlanted ? units(width) : "0px",
            "--fall-y": units(height),
            animationDuration: `${isSlow ? seconds * 2 : seconds}s`,
          } as CSSProperties
        }
      />
    );
  });
}
