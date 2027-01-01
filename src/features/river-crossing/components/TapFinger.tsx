import { cells } from "./geometry";

const SIZE = 0.8;
/* The fingertip in the drawing, as a part of its size. */
const TIP = { x: 8 / 24, y: 2.5 / 24 };

type Props = {
  /* What the fingertip touches, in cells. */
  x: number;
  y: number;
  /* Another one starts the tapping over, in step with its own pulse. */
  target: string;
};

/*
 * "Tap here": a finger that taps, on the level that teaches the controls
 * (0001). It presses while what it points at is at its smallest, as `tap` lasts
 * as long as `nudge` (index.css). White, as orange is only for the hint (0008).
 */
export function TapFinger({ x, y, target }: Props) {
  return (
    <span
      aria-hidden
      data-testid="tap-finger"
      className="pointer-events-none absolute top-0 left-0 z-30 transition-[translate] duration-300 ease-in-out motion-reduce:transition-none"
      style={{ translate: `${cells(x)} ${cells(y)}` }}
    >
      <Tap key={target} />
    </span>
  );
}

function Tap() {
  return (
    <>
      <span className="absolute top-0 left-0 size-[calc(0.7*var(--cell))] -translate-1/2 rounded-full border-4 border-white opacity-0 motion-safe:animate-tap-ring" />
      <span className="absolute top-0 left-0 motion-safe:animate-tap">
        <svg
          viewBox="0 0 24 24"
          className="absolute -rotate-45 overflow-visible drop-shadow-md"
          style={{
            width: cells(SIZE),
            height: cells(SIZE),
            left: cells(-TIP.x * SIZE),
            top: cells(-TIP.y * SIZE),
            transformOrigin: `${TIP.x * 100}% ${TIP.y * 100}%`,
          }}
          fill="none"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            className="fill-white stroke-sky-950"
            d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L6 14V4a2 2 0 0 1 4 0v5a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0z"
          />
          <path className="stroke-sky-950" d="M10 9v2.5M14 10v2M18 11v1.5" />
        </svg>
      </span>
    </>
  );
}
