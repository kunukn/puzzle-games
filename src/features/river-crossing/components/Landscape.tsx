import { LOOKS, type Scenery } from "@/features/river-crossing/scenery";
import type { CSSProperties } from "react";
import { Decorations } from "./Decorations";
import { cells, RIVER_HEIGHT, SAND_REACH, type Geometry } from "./geometry";
import { VisitorPicture } from "./VisitorPicture";

/* The waves repeat after this many cells. */
const WAVE_PATTERN = 5;
/* Waves as [x, y] in cells from the pattern's top left, in two layers. */
const WAVE_LAYERS = [
  {
    seconds: 34,
    waves: [
      [0.25, 0.6],
      [2.6, 0.35],
      [4.1, 1.45],
      [1.5, 1.6],
    ],
  },
  {
    seconds: 52,
    waves: [
      [4, 0.95],
      [0.35, 1.2],
      [3, 2],
      [1.4, 0.85],
    ],
  },
];

type Props = { scenery: Scenery; geometry: Geometry };

/*
 * Everything behind the items. The colours are fixed, like the landing
 * pictures. What moves is an element of its own, not part of the big drawing:
 * the browser can then move it without painting the scene again.
 */
export function Landscape({ scenery, geometry }: Props) {
  const { look, water, decorations, visitor } = scenery;
  const { grass, sand, wave, flag, isWindy, hasCloudShadow } = LOOKS[look];
  const { columns: width, goalEdge, startEdge, height } = geometry;
  // Wider than the scene by one pattern, which is how far the waves drift.
  const wavesWidth = width + WAVE_PATTERN;
  const patternStarts = Array.from(
    { length: Math.ceil(wavesWidth / WAVE_PATTERN) },
    (_, index) => index * WAVE_PATTERN,
  );

  return (
    <>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        aria-hidden
        className="absolute inset-0 size-full"
      >
        <rect width={width} height={height} fill={water} />
        <rect width={width} height={goalEdge + SAND_REACH} fill={sand} />
        <rect width={width} height={goalEdge - SAND_REACH} fill={grass} />
        <rect
          y={startEdge - SAND_REACH}
          width={width}
          height={height}
          fill={sand}
        />
        <rect
          y={startEdge + SAND_REACH}
          width={width}
          height={height}
          fill={grass}
        />
        <Decorations decorations={decorations} geometry={geometry} />
      </svg>
      {WAVE_LAYERS.map(({ seconds, waves }) => (
        <svg
          key={seconds}
          viewBox={`0 0 ${wavesWidth} ${RIVER_HEIGHT}`}
          aria-hidden
          className="pointer-events-none absolute left-0 motion-safe:animate-drift"
          style={
            {
              top: cells(goalEdge),
              width: cells(wavesWidth),
              height: cells(RIVER_HEIGHT),
              "--drift": cells(-WAVE_PATTERN),
              animationDuration: `${isWindy ? seconds / 2 : seconds}s`,
            } as CSSProperties
          }
        >
          <g fill="none" stroke={wave} strokeWidth="0.06" strokeLinecap="round">
            {/* The same again and again, for a loop without a seam. */}
            {patternStarts.flatMap((left) =>
              waves.map(([x, y]) => (
                <path
                  key={`${left}-${y}`}
                  d={`M${left + x} ${y} q0.14 -0.14 0.28 0 t0.28 0`}
                />
              )),
            )}
          </g>
        </svg>
      ))}
      {visitor !== "butterfly" && (
        <VisitorPicture visitor={visitor} geometry={geometry} />
      )}
      {/*
       * Over the goal's shore only: by the waiting boat it looked odd. Left out
       * with reduced motion: standing still, it looks like a stain.
       */}
      {hasCloudShadow && (
        <svg
          viewBox="0 0 260 110"
          aria-hidden
          className="pointer-events-none absolute top-[8%] left-0 h-[1.1em] w-[2.6em] animate-pass-cloud opacity-12 motion-reduce:hidden"
          style={{
            fontSize: cells(1),
            animationDuration: `${width * 9.6}s`,
            // Already on its way when the level opens.
            animationDelay: "-14s",
          }}
        >
          <path
            d="M45 105 A40 40 0 0 1 45 30 A55 45 0 0 1 145 22 A45 40 0 0 1 218 45 A32 31 0 0 1 215 105 Z"
            fill="#0f172a"
          />
        </svg>
      )}
      {/* The goal's flag: a full row of items may cover it once they land. */}
      <div
        aria-hidden
        className="pointer-events-none absolute h-[0.9em] w-[0.5em]"
        style={{
          fontSize: cells(1),
          left: `${width - 0.5}em`,
          top: `${goalEdge - 0.98}em`,
        }}
      >
        <svg viewBox="0 0 50 90" className="absolute inset-0 size-full">
          <path
            d="M5 86 V6"
            stroke="#78350f"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
        {/* Moved as a whole: a path moving inside an SVG leaves marks in Safari. */}
        <svg
          viewBox="0 0 33 30"
          className="absolute top-[0.05em] left-[0.07em] h-[0.3em] w-[0.33em] origin-left motion-safe:animate-wave-flag"
          style={
            {
              "--gust": isWindy ? "16deg" : "7deg",
              animationDuration: isWindy ? "0.9s" : "2.4s",
            } as CSSProperties
          }
        >
          <path d="M0 0 L33 15 L0 30 Z" fill={flag} />
        </svg>
      </div>
      {visitor === "butterfly" && (
        <VisitorPicture visitor={visitor} geometry={geometry} />
      )}
    </>
  );
}
