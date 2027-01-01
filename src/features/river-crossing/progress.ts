import { levelsOf } from "@/features/game-shell/chapters";
import { crownOf, type CrownKind } from "@/features/game-shell/crowns";
import { isLevelUnlocked, useLevels } from "@/features/game-shell/levels";
import {
  createProgressStore,
  type BestWins as SavedWins,
} from "@/features/game-shell/progressStore";
import { LEVELS } from "./engine/levels";
import { starsFor, type Win } from "./engine/logic";
import { forgetGame } from "./savedGame";

/* The time is missing on wins from before it was kept. */
export type TimedWin = Win & { timeMs?: number };

type BestWins = SavedWins<TimedWin>;

/*
 * A win is kept whole, so that few trips in one game and few carried in
 * another don't add up to three stars. Stars come first, as a win with fewer
 * trips can earn fewer. Time only decides between equals (0003).
 */
function isBetter(win: TimedWin, best: TimedWin, level: number): boolean {
  const stars = starsFor(LEVELS[level], win);
  const bestStars = starsFor(LEVELS[level], best);
  if (stars !== bestStars) return stars > bestStars;

  if (win.trips !== best.trips) return win.trips < best.trips;

  const [carried, bestCarried] = [win.carried, best.carried];
  if (
    carried !== undefined &&
    bestCarried !== undefined &&
    carried !== bestCarried
  ) {
    return carried < bestCarried;
  }

  if (win.broughtBack !== best.broughtBack) {
    return win.broughtBack < best.broughtBack;
  }

  return (win.timeMs ?? Infinity) < (best.timeMs ?? Infinity);
}

export const useProgress = createProgressStore<TimedWin>(
  "puzzle:river-crossing",
  LEVELS,
  isBetter,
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

  return best === undefined ? 0 : starsFor(LEVELS[level], best);
}

/* How long the best win took, if known. */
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

/* Stars earned on a chapter's levels together. */
export function chapterStars(bestWins: BestWins, chapter: number): number {
  return levelsOf(chapter, LEVELS.length).reduce(
    (sum, level) => sum + earnedStars(bestWins, level),
    0,
  );
}

export function chapterCrown(
  bestWins: BestWins,
  chapter: number,
): CrownKind | undefined {
  const stars = levelsOf(chapter, LEVELS.length).map((level) =>
    earnedStars(bestWins, level),
  );

  return crownOf({
    levels: stars.length,
    won: stars.filter((count) => count > 0).length,
    best: stars.filter((count) => count === 3).length,
  });
}
