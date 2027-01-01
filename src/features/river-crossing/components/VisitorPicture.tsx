import type { Fall, Visitor } from "@/features/river-crossing/scenery";
import { cn } from "@/utils/cn";
import type { CSSProperties, ReactNode } from "react";
import { coatStyle, type Coat } from "./coats";
import { Duck, type BoatOnRiver } from "./Duck";
import { cells, SAND_REACH, type Geometry } from "./geometry";

/*
 * Crosses the goal's shore just above the sand, at the same pace all the way.
 * It is already there when the level opens, or few would wait for it.
 */
function ShoreWalker({
  geometry: { columns, goalEdge },
  height,
  secondsPerCell,
  children,
}: {
  geometry: Geometry;
  height: number;
  secondsPerCell: number;
  children: ReactNode;
}) {
  return (
    <div
      aria-hidden
      className="absolute left-0 animate-crawl motion-reduce:hidden"
      style={{
        fontSize: cells(1),
        top: `${goalEdge - SAND_REACH - height}em`,
        height: `${height}em`,
        // `crawl` starts 1 cell before the scene and ends 1 after it.
        animationDuration: `${(columns + 2) * secondsPerCell}s`,
        animationDelay: `${-1.3 * secondsPerCell}s`,
      }}
    >
      {children}
    </div>
  );
}

/* Where it floats in its group, which is 1 cell wide. */
type Floating = {
  left: number;
  top: number;
  delay: string;
  picture: ReactNode;
};

/* A few things that drift down the river together, each rocking on its own. */
function Drifters({
  geometry: { columns, goalEdge },
  fromShore,
  secondsPerCell,
  sway,
  group,
}: {
  geometry: Geometry;
  /* In cells, from the goal's shore to the top of the group. */
  fromShore: number;
  secondsPerCell: number;
  /* In cells, up and down the river. */
  sway: number;
  group: readonly Floating[];
}) {
  return (
    <div
      aria-hidden
      className="absolute left-0 animate-crawl motion-reduce:hidden"
      style={{
        fontSize: cells(1),
        top: `${goalEdge + fromShore}em`,
        animationDuration: `${(columns + 2) * secondsPerCell}s`,
        animationDelay: `${-0.75 * secondsPerCell}s`,
      }}
    >
      {group.map(({ left, top, delay, picture }) => (
        <div
          key={left}
          className="absolute animate-meander"
          style={
            {
              left: `${left}em`,
              top: `${top}em`,
              animationDelay: delay,
              "--sway": `${sway}em`,
            } as CSSProperties
          }
        >
          {picture}
        </div>
      ))}
    </div>
  );
}

/*
 * Half under water: the same leaf twice, cut off at the waterline and paler
 * below it. Both dip as one, so at times more of it shows and at times less.
 */
function Leaf({
  fill,
  turn,
  delay,
}: {
  fill: string;
  turn: number;
  delay: string;
}) {
  const leaf = (
    <g
      className="origin-center animate-dip transform-fill"
      style={{ animationDelay: delay }}
    >
      <g transform={`rotate(${turn})`}>
        <path d="M-12 0 Q0 -13 12 0 Q0 13 -12 0 Z" fill={fill} />
        <path
          d="M-16 0 H7"
          stroke="#7c2d12"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
    </g>
  );

  return (
    <div className="relative w-[0.34em]">
      <svg viewBox="-18 -14 36 14" className="block w-full">
        {leaf}
      </svg>
      <svg viewBox="-18 0 36 14" className="block w-full opacity-35">
        {leaf}
      </svg>
      <svg viewBox="-18 -14 36 28" className="absolute inset-0 w-full">
        <path
          d="M-16 0.5 q4 -3 8 0 t8 0 t8 0 t8 0"
          fill="none"
          stroke="#e0f2fe"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

const LEAVES: readonly Floating[] = [
  {
    left: 0,
    top: 0.08,
    delay: "0s",
    picture: <Leaf fill="#ea580c" turn={-20} delay="-0.4s" />,
  },
  {
    left: 0.33,
    top: 0.34,
    delay: "-1.7s",
    picture: <Leaf fill="#dc2626" turn={28} delay="-2.6s" />,
  },
  {
    left: 0.66,
    top: 0,
    delay: "-3.1s",
    picture: <Leaf fill="#b45309" turn={-34} delay="-4.5s" />,
  },
];

/* Too small to stand on, or they look like a way across. */
function IceFloe({ width, isTurned }: { width: number; isTurned?: boolean }) {
  return (
    <svg
      viewBox="-27 -10 55 24"
      style={{ width: `${width}em`, scale: isTurned ? "-1 1" : undefined }}
    >
      <path
        d="M-26 0 L-14 7 L10 8 L27 2 V6 L10 13 L-14 12 L-26 5 Z"
        fill="#5b9bc9"
      />
      <path d="M-26 0 L-16 -8 L4 -9 L22 -5 L27 2 L10 8 L-14 7 Z" fill="#fff" />
    </svg>
  );
}

const ICE_FLOES: readonly Floating[] = [
  { left: 0, top: 0.22, delay: "0s", picture: <IceFloe width={0.28} /> },
  {
    left: 0.33,
    top: 0,
    delay: "-1.7s",
    picture: <IceFloe width={0.44} isTurned />,
  },
  { left: 0.8, top: 0.28, delay: "-3.1s", picture: <IceFloe width={0.2} /> },
];

/* Warm all the way, to stand out on every water. */
const FISH: Coat = ["#f59e0b", "#be185d"];
const FISH_FINS = "color-mix(in oklab, var(--coat), black 16%)";

const BUTTERFLY: Coat = ["#2563eb", "#db2777"];
const LOWER_WINGS = "color-mix(in oklab, var(--coat), white 42%)";

/* For a `viewBox` of 40 by 24. */
export function FishPicture({ shade }: { shade: number }) {
  return (
    <g style={coatStyle(FISH, shade)}>
      <path d="M10 12 L0 3 Q3 12 0 21 Z" fill={FISH_FINS} />
      <path d="M6 12 Q18 -3 39 12 Q18 27 6 12 Z" fill="var(--coat)" />
      <path d="M18 9 Q23 12 18 16 L14 12 Z" fill={FISH_FINS} />
      <circle cx="31" cy="10.5" r="2" fill="#1f2937" />
    </g>
  );
}

/* A ring on the water, where the fish breaks the surface. */
function Ripple({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 40 16"
      className={cn(
        "absolute top-[0.24em] h-[0.16em] w-[0.4em] animate-splash",
        className,
      )}
    >
      <ellipse
        cx="20"
        cy="8"
        rx="17"
        ry="5.5"
        fill="none"
        stroke="#f8fafc"
        strokeWidth="3"
      />
    </svg>
  );
}

/* For a `viewBox` of 32 by 28. */
export function ButterflyPicture({ shade }: { shade: number }) {
  return (
    <g style={coatStyle(BUTTERFLY, shade)}>
      <path
        d="M16 14 Q6 -2 1 4 Q-1 13 16 14 Q31 13 31 4 Q26 -2 16 14 Z"
        fill="var(--coat)"
      />
      <path
        d="M16 14 Q3 15 6 23 Q12 28 16 14 Q20 28 26 23 Q29 15 16 14 Z"
        fill={LOWER_WINGS}
      />
      <path
        d="M16 6 V22"
        stroke="#1f2937"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </g>
  );
}

type Props = {
  visitor: Visitor;
  /* A game saved before it was drawn at random has none. */
  shade?: number;
  fall?: Fall;
  boat: BoatOnRiver;
  geometry: Geometry;
};

/*
 * Someone who comes by now and then, for a few seconds. Drawn behind the
 * items, the boat and the sail button, and never tappable. Not shown with
 * reduced motion: they would just stand there.
 */
export function VisitorPicture({
  visitor,
  // About the orange fish and the violet butterfly there were before.
  shade = 0.3,
  fall,
  boat,
  geometry,
}: Props) {
  const { columns, goalEdge } = geometry;
  // As fast in a wide scene as in a narrow one.
  const animationDuration = `${columns * 5}s`;

  switch (visitor) {
    case "fish":
      return (
        <div
          aria-hidden
          className="absolute motion-reduce:hidden"
          style={{
            fontSize: cells(1),
            left: "0.45em",
            top: `${goalEdge + 1}em`,
          }}
        >
          {/* Ends at the waterline, the middle of the splash: no fish below it. */}
          <div className="h-[0.32em] [clip-path:inset(-1em_-1em_0)]">
            <div className="animate-leap">
              <svg
                viewBox="0 0 40 24"
                className="h-[0.24em] w-[0.4em] animate-leap-across"
              >
                <FishPicture shade={shade} />
              </svg>
            </div>
          </div>
          {/* The first starts as its nose comes out, 1.32s before it dives in. */}
          <Ripple className="-left-[0.43em] [animation-delay:1.68s]" />
          <Ripple className="left-[0.43em]" />
        </div>
      );
    case "duck":
      return <Duck shade={shade} fall={fall} boat={boat} geometry={geometry} />;
    case "butterfly":
      return (
        <div
          aria-hidden
          className="absolute top-0 left-0 animate-flutter-by motion-reduce:hidden"
          style={{ fontSize: cells(1), animationDuration }}
        >
          <svg
            viewBox="0 0 32 28"
            className="h-[0.28em] w-[0.32em] rotate-12 animate-flap"
          >
            <ButterflyPicture shade={shade} />
          </svg>
        </div>
      );
    // Only when it is wet.
    case "snail":
      return (
        <ShoreWalker geometry={geometry} height={0.22} secondsPerCell={8}>
          <svg
            viewBox="16 14 70 38"
            className="h-full origin-left animate-inch"
          >
            <path
              d="M18 50 Q30 42 52 44 Q66 46 68 34 Q69 25 75 26 Q82 27 80 38 Q78 51 62 51 Z"
              fill="#fcd9b0"
            />
            <path
              d="M73 28 L70 19 M78 28 L81 19"
              stroke="#fcd9b0"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="70" cy="18" r="2.4" fill="#1f2937" />
            <circle cx="81" cy="18" r="2.4" fill="#1f2937" />
            <circle cx="44" cy="32" r="16" fill="#b45309" />
            <path
              d="M44 32 q0 -5 5 -4 q6 2 4 8 q-3 7 -11 5 q-9 -3 -7 -12 q3 -8 12 -8"
              fill="none"
              stroke="#fde68a"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
        </ShoreWalker>
      );
    // The snail's twin for dry weather.
    case "ladybird":
      return (
        <ShoreWalker geometry={geometry} height={0.13} secondsPerCell={7}>
          <svg viewBox="-1 -13 35 14.5" className="h-full">
            <path
              d="M7 0 V1.5 M14 0 V1.5 M20 0 V1.5 M28 -8 Q30 -11 33 -11"
              fill="none"
              stroke="#1f2937"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx="26" cy="-4.6" r="4.6" fill="#1f2937" />
            <circle cx="28" cy="-5.4" r="1.3" fill="#ffffff" />
            <path d="M0 0 A12.5 12.5 0 0 1 25 0 Z" fill="#dc2626" />
            <path d="M12.5 -12.5 V0" stroke="#1f2937" strokeWidth="1.5" />
            <g fill="#1f2937">
              <circle cx="7" cy="-6.6" r="2" />
              <circle cx="18" cy="-6.6" r="2" />
              <circle cx="4.6" cy="-2" r="1.5" />
              <circle cx="20.4" cy="-2" r="1.5" />
            </g>
          </svg>
        </ShoreWalker>
      );
    // Little sway: with more, they seem to fly in the wind.
    case "leaves":
      return (
        <Drifters
          geometry={geometry}
          fromShore={0.18}
          secondsPerCell={6}
          sway={0.03}
          group={LEAVES}
        />
      );
    case "iceFloes":
      return (
        <Drifters
          geometry={geometry}
          fromShore={0.45}
          secondsPerCell={6}
          sway={0.09}
          group={ICE_FLOES}
        />
      );
  }
}
