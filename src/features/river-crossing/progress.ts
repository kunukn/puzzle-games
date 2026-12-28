import { useLevels } from "@/features/game-shell/levels";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { LEVELS, levelsOf, starsFor, type Win } from "./logic";
import { forgetGame } from "./savedGame";

/* The time is missing on wins from before it was kept. */
export type TimedWin = Win & { timeMs?: number };

/* The best win per level, by level id. */
export type BestWins = Readonly<Record<string, TimedWin>>;

type ProgressStore = {
  bestWins: BestWins;
  recordWin: (level: number, win: TimedWin) => void;
};

/*
 * A win is kept whole, so that few trips in one game and few brought back in
 * another don't add up to three stars. Time only decides between equals (0003).
 */
function isBetter(win: TimedWin, best: TimedWin): boolean {
  if (win.trips !== best.trips) return win.trips < best.trips;

  if (win.broughtBack !== best.broughtBack) {
    return win.broughtBack < best.broughtBack;
  }

  return (win.timeMs ?? Infinity) < (best.timeMs ?? Infinity);
}

/* What is open and how many stars each level has follow from `bestWins`. */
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
    { name: "puzzle:river-crossing", version: 1 },
  ),
);

/*
 * Forgets every win, the level last played and the game on it. Settings and
 * other games stay.
 */
export function deleteProgress() {
  useProgress.setState({ bestWins: {} });
  useLevels.getState().setLevel("riverCrossing", 0);
  forgetGame();
}

/* Stars earned on a level; 0 until it is won. */
export function earnedStars(bestWins: BestWins, level: number): number {
  const best = bestWins[LEVELS[level].id];

  return best === undefined ? 0 : starsFor(level, best);
}

/* How long the best win took, if known. */
export function bestTime(
  bestWins: BestWins,
  level: number,
): number | undefined {
  return bestWins[LEVELS[level].id]?.timeMs;
}

/*
 * A level opens once the one before it is won. One already won stays open,
 * even if a new level is later added in front of it. The setting that opens all
 * levels is not counted here.
 */
export function isUnlocked(bestWins: BestWins, level: number): boolean {
  return (
    level === 0 ||
    LEVELS[level].id in bestWins ||
    LEVELS[level - 1].id in bestWins
  );
}

/* Stars earned on a chapter's levels together. */
export function chapterStars(bestWins: BestWins, chapter: number): number {
  return levelsOf(chapter).reduce(
    (sum, level) => sum + earnedStars(bestWins, level),
    0,
  );
}

/* Whether every level of a chapter has all three stars. */
export function isChapterPerfect(bestWins: BestWins, chapter: number): boolean {
  return levelsOf(chapter).every((level) => earnedStars(bestWins, level) === 3);
}
