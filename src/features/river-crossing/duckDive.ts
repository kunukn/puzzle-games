/*
 * When the duck has to be under water: its lane runs through where the boat
 * lies at the goal (0007). Everything is in cells and milliseconds.
 */

/* From its tail to the tip of its beak. */
export const DUCK_LENGTH = 0.6;
/* It crosses in the first part of a lap, then stays away (`swim-past`). */
const SWIM_PART = 0.45;
/* `swim-past` starts this far before the scene and ends as far after it. */
const OUTSIDE = 1;
/* It starts to dive this long before the hull, and comes up clear of it. */
const DIVE_ROOM = 0.35;
const RISE_ROOM = 0.05;

export type Hull = { left: number; right: number };

type Swim = {
  /* Since its first lap began; negative before that. */
  elapsedMs: number;
  lapMs: number;
  /* The scene's width. */
  columns: number;
};

/* Whether the boat is in its way now, and how long until that changes. */
export function planDive({ elapsedMs, lapMs, columns }: Swim, hull: Hull) {
  /* When its tail is `x` cells into the scene. */
  function timeAt(x: number) {
    const share = (x + OUTSIDE) / (columns + 2 * OUTSIDE);

    return share * SWIM_PART * lapMs;
  }

  const diveMs = Math.max(0, timeAt(hull.left - DUCK_LENGTH - DIVE_ROOM));
  const riseMs = timeAt(hull.right + RISE_ROOM);
  const now = elapsedMs < 0 ? elapsedMs : elapsedMs % lapMs;

  if (now < diveMs) return { isInTheWay: false, changesInMs: diveMs - now };
  if (now < riseMs) return { isInTheWay: true, changesInMs: riseMs - now };

  return { isInTheWay: false, changesInMs: lapMs - now + diveMs };
}
