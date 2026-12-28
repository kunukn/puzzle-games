import { useLevels } from "@/features/game-shell/levels";
import type { Mark } from "@/features/game-shell/marks";
import { createProgressStore } from "@/features/game-shell/progressStore";
import { LEVELS, SPARE_DIGS } from "./logic";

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

/* A win with digs to spare earns the star: careful play always can (0013). */
export function markOf(
  level: number,
  win: Pick<Win, "digs"> | undefined,
): Mark {
  if (win === undefined) return "none";

  return LEVELS[level].maxDigs - win.digs >= SPARE_DIGS ? "star" : "tick";
}
