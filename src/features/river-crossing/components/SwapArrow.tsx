import { cells } from "./geometry";

/* How far it reaches out beside the items, clear of the boat. */
const WIDTH = 0.8;

type Props = {
  /* The left edge of both places, in cells. */
  x: number;
  /* The middle of the place it starts from, and of the one it points at. */
  fromY: number;
  toY: number;
};

/*
 * "This one goes there": from an animal, around the boat, to its faded picture.
 * Dashed like the ring there but darker, since red is for danger (0002).
 */
export function SwapArrow({ x, fromY, toY }: Props) {
  // It leaves and arrives a little off the middle, on the river's side.
  const top = fromY + 0.2;
  const height = toY - 0.2 - top;

  return (
    <svg
      aria-hidden
      data-testid="swap-arrow"
      viewBox={`0 0 ${WIDTH} ${height}`}
      className="pointer-events-none absolute top-0 left-0 animate-in overflow-visible text-sky-950 opacity-75 duration-500 fade-in-0 motion-reduce:animate-none"
      style={{
        width: cells(WIDTH),
        height: cells(height),
        translate: `${cells(x - WIDTH)} ${cells(top)}`,
      }}
      fill="none"
      stroke="currentColor"
      strokeWidth={0.07}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d={`M${WIDTH} 0 C0 0.8 0 ${height - 0.8} ${WIDTH - 0.06} ${height - 0.06}`}
        strokeDasharray="0.14 0.13"
      />
      <path
        d={`M${WIDTH - 0.36} ${height - 0.08} H${WIDTH - 0.04} V${height - 0.4}`}
      />
    </svg>
  );
}
