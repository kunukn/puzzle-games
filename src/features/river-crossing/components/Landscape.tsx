import { FLAG_X, LOOKS, type Scenery } from "@/features/river-crossing/scenery";
import type { CSSProperties } from "react";
import { Decorations } from "./Decorations";
import type { BoatOnRiver } from "./Duck";
import { cells, RIVER_HEIGHT, SAND_REACH, type Geometry } from "./geometry";
import { VisitorPicture } from "./VisitorPicture";
import { WaterLilies } from "./WaterLilies";

/* The waves repeat after this many cells. */
const WAVE_PATTERN = 5;
/*
 * Waves as [x, y] in cells from the pattern's top left, in layers that drift and
 * fade out of step. A wave has to end inside the pattern, or it pops up at the
 * loop's seam; no two share a height, as the layers pass each other.
 */
const WAVE_LAYERS = [
  {
    driftSeconds: 68,
    fadeSeconds: 2.6,
    fadeDelay: 0,
    waves: [
      [0.3, 0.3],
      [2.9, 0.9],
      [1.3, 1.5],
      [4.1, 2.05],
    ],
  },
  {
    driftSeconds: 104,
    fadeSeconds: 3.4,
    fadeDelay: -1.9,
    waves: [
      [3.6, 0.5],
      [0.9, 1.1],
      [2.5, 1.9],
    ],
  },
  {
    driftSeconds: 84,
    fadeSeconds: 3,
    fadeDelay: -4,
    waves: [
      [1.9, 0.7],
      [4.2, 1.3],
      [0.2, 1.7],
    ],
  },
];

/*
 * Two curves between the same tips, so that a wave is thickest in the middle.
 * Longer towards the start shore, which looks nearer.
 */
function drawWave(left: number, y: number) {
  const length = 0.42 + y * 0.18;
  const bend = length * 0.3;
  const thickness = length * 0.07;
  const right = left + length;
  const first = left + length * 0.35;
  const second = left + length * 0.65;

  return [
    `M${left} ${y}`,
    `C${first} ${y - bend - thickness} ${second} ${y + bend - thickness} ${right} ${y}`,
    `C${second} ${y + bend + thickness} ${first} ${y - bend + thickness} ${left} ${y}Z`,
  ].join("");
}

type Props = {
  scenery: Scenery;
  boat: BoatOnRiver;
  geometry: Geometry;
  /* On both shores where the two sides trade places. */
  hasTwoFlags: boolean;
};

/*
 * Everything behind the items. The colours are fixed, like the landing
 * pictures. What moves is an element of its own, not part of the big drawing:
 * the browser can then move it without painting the scene again.
 */
export function Landscape({ scenery, boat, geometry, hasTwoFlags }: Props) {
  const { look, water, decorations, visitor, visitorShade, hasWaterLilies } =
    scenery;
  const { grass, sand, wave, flag, fall, isWindy, hasCloudShadow } =
    LOOKS[look];
  const { columns: width, goalEdge, startEdge, height } = geometry;
  const pace = isWindy ? 2 : 1;
  // Where each flag's top is, in cells.
  const flagTops = [goalEdge - 0.98];
  if (hasTwoFlags) flagTops.push(startEdge + 0.08);
  // The goal's plants are drawn clear of its flag; only some levels have this one.
  const shownDecorations = hasTwoFlags
    ? decorations.filter(({ shore, x }) => shore === "goal" || x < FLAG_X)
    : decorations;
  // Wider than the scene by one pattern, which is how far the waves drift.
  const wavesWidth = width + WAVE_PATTERN;
  const patternStarts = Array.from(
    { length: Math.ceil(wavesWidth / WAVE_PATTERN) },
    (_, index) => index * WAVE_PATTERN,
  );
  const visitorPicture = (
    <VisitorPicture
      visitor={visitor}
      shade={visitorShade}
      fall={fall}
      boat={boat}
      geometry={geometry}
    />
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
        <Decorations decorations={shownDecorations} geometry={geometry} />
      </svg>
      {WAVE_LAYERS.map(({ driftSeconds, fadeSeconds, fadeDelay, waves }) => (
        <svg
          key={driftSeconds}
          viewBox={`0 0 ${wavesWidth} ${RIVER_HEIGHT}`}
          aria-hidden
          className="pointer-events-none absolute left-0 opacity-75 motion-safe:animate-ripple"
          style={
            {
              top: cells(goalEdge),
              width: cells(wavesWidth),
              height: cells(RIVER_HEIGHT),
              "--drift": cells(-WAVE_PATTERN),
              // The drift, then the fade.
              animationDuration: `${driftSeconds / pace}s, ${fadeSeconds / pace}s`,
              animationDelay: `0s, ${fadeDelay}s`,
            } as CSSProperties
          }
        >
          {/* The same again and again, for a loop without a seam. */}
          {patternStarts.flatMap((left) =>
            waves.map(([x, y]) => (
              <path
                key={`${left}-${y}`}
                d={drawWave(left + x, y)}
                fill={wave}
              />
            )),
          )}
        </svg>
      ))}
      {hasWaterLilies && <WaterLilies geometry={geometry} />}
      {visitor !== "butterfly" && visitorPicture}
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
      {flagTops.map((top) => (
        <div
          key={top}
          aria-hidden
          className="pointer-events-none absolute h-[0.9em] w-[0.5em]"
          style={{
            fontSize: cells(1),
            left: `${width - 0.5}em`,
            top: `${top}em`,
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
      ))}
      {visitor === "butterfly" && visitorPicture}
    </>
  );
}
