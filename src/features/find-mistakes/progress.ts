import { levelsOf } from "@/features/game-shell/chapters";
import { isLevelUnlocked, useLevels } from "@/features/game-shell/levels";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { LEVELS } from "./logic";

export type Win = { misses: number; timeMs: number };

/* The best win per level, by level id. */
export type BestWins = Readonly<Record<string, Win>>;

type ProgressStore = {
  bestWins: BestWins;
  recordWin: (level: number, win: Win) => void;
};

/* Time only decides between equals (0003). */
function isBetter(win: Win, best: Win): boolean {
  if (win.misses !== best.misses) return win.misses < best.misses;

  return win.timeMs < best.timeMs;
}

/* What is open and what each level earned follow from `bestWins`. */
export const useProgress = create<ProgressStore>()(
  persist(
    (set) => ({
      bestWins: {},
      recordWin: (level, win) =>
        set((state) => {
          const { id } = LEVELS[level];
          const best = state.bestWins[id];
          if (best && !isBetter(win, best)) return state;

          return { bestWins: { ...state.bestWins, [id]: win } };
        }),
    }),
    { name: "puzzle:find-mistakes", version: 1 },
  ),
);

/* Forgets every win and the level last played. Settings and other games stay. */
export function deleteProgress() {
  useProgress.setState({ bestWins: {} });
  useLevels.getState().setLevel("findMistakes", 0);
}

/*
 * What a win earns (0012): a tick, or a star if no tap was wrong. Without the
 * star, tapping every square would be as good as looking.
 */
export type Mark = "none" | "tick" | "star";

export function markOf(win: Pick<Win, "misses"> | undefined): Mark {
  if (win === undefined) return "none";

  return win.misses === 0 ? "star" : "tick";
}

export function earnedMark(bestWins: BestWins, level: number): Mark {
  return markOf(bestWins[LEVELS[level].id]);
}

/* How long the best win took. */
export function bestTime(
  bestWins: BestWins,
  level: number,
): number | undefined {
  return bestWins[LEVELS[level].id]?.timeMs;
}

/* By wins only, without the setting that opens all levels. */
export function isUnlocked(bestWins: BestWins, level: number): boolean {
  return isLevelUnlocked(LEVELS, bestWins, level);
}

/* How many of a chapter's levels are won, and whether all have a star. */
export function chapterWins(bestWins: BestWins, chapter: number) {
  const marks = levelsOf(chapter, LEVELS.length).map((level) =>
    earnedMark(bestWins, level),
  );

  return {
    count: marks.filter((mark) => mark !== "none").length,
    isPerfect: marks.every((mark) => mark === "star"),
  };
}
