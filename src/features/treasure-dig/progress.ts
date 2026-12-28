import { useLevels } from "@/features/game-shell/levels";
import type { Mark } from "@/features/game-shell/marks";
import { createProgressStore } from "@/features/game-shell/progressStore";
import { LEVELS, SPARE_DIGS } from "./logic";

/* On an old map, `digs` counts the misses on the maps before it too. */
export type Win = { digs: number; timeMs: number };

/* Time only decides between equals (0003). */
function isBetter(win: Win, best: Win): boolean {
  if (win.digs !== best.digs) return win.digs < best.digs;

  return win.timeMs < best.timeMs;
}

export const useProgress = createProgressStore<Win>(
  "puzzle:treasure-dig",
  LEVELS,
  isBetter,
);

/* Forgets every win and the level last played. Settings and other games stay. */
export function deleteProgress() {
  useProgress.setState({ bestWins: {} });
  useLevels.getState().setLevel("treasureDig", 0);
}

/*
 * A win with digs to spare earns the star, and on an old map the first try:
 * careful play always can (0013).
 */
export function markOf(
  level: number,
  win: Pick<Win, "digs"> | undefined,
): Mark {
  if (win === undefined) return "none";

  const { maxDigs, oldClues } = LEVELS[level];
  const isStar = oldClues ? win.digs === 1 : maxDigs - win.digs >= SPARE_DIGS;

  return isStar ? "star" : "tick";
}
