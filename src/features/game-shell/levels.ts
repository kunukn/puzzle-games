import type { AppPath } from "@/app/paths";
import type { GameKey } from "@/features/landing/games";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useSettings } from "./settings";

/* A numbered level: its id is what progress is saved by. */
export type Level = {
  id: string;
  /* How hard it is (0014). */
  score: number;
  /*
   * Its number, where places are left open before it for levels to come (0014).
   * Only the last level can have one, as the rest are counted.
   */
  number?: number;
};

/* The number players see. In code a level is its index, which has no gaps. */
export function levelNumberOf(levels: readonly Level[], level: number): number {
  return levels[level].number ?? level + 1;
}

const LEVEL_PARAM = "level";

/* A link that opens a game on one level, by the number players see. */
export function levelLinkOf(path: AppPath, levelNumber: number): string {
  return `${path}?${LEVEL_PARAM}=${levelNumber}`;
}

/* The level such a link asks for, if there is one. */
export function linkedLevel(
  levels: readonly Level[],
  params: URLSearchParams,
): number | undefined {
  const asked = params.get(LEVEL_PARAM);
  const level = levels.findIndex(
    (_, index) => String(levelNumberOf(levels, index)) === asked,
  );

  return level === -1 ? undefined : level;
}

/* The same address without the level, or undefined if it had none. */
export function withoutLevel(
  params: URLSearchParams,
): URLSearchParams | undefined {
  if (!params.has(LEVEL_PARAM)) return undefined;

  const rest = new URLSearchParams(params);
  rest.delete(LEVEL_PARAM);

  return rest;
}

/* What a player has won, by level id. */
type Wins = Readonly<Record<string, unknown>>;

type LevelsStore = {
  /* The last level played per game; a returning child starts there. */
  levels: Partial<Record<GameKey, number>>;
  setLevel: (game: GameKey, level: number) => void;
};

export const useLevels = create<LevelsStore>()(
  persist(
    (set) => ({
      levels: {},
      setLevel: (game, level) =>
        set((state) => ({ levels: { ...state.levels, [game]: level } })),
    }),
    { name: "puzzle:levels", version: 1 },
  ),
);

/* The game's saved level, if it still exists; else the first. */
export function savedLevel(game: GameKey, levelCount: number): number {
  const level = useLevels.getState().levels[game] ?? 0;

  return level >= 0 && level < levelCount ? level : 0;
}

/*
 * A level opens once the one before it is won. One already won stays open,
 * even if a new level is later added in front of it. The setting that opens all
 * levels is not counted here.
 */
export function isLevelUnlocked(
  levels: readonly Level[],
  wins: Wins,
  level: number,
): boolean {
  return (
    level === 0 || levels[level].id in wins || levels[level - 1].id in wins
  );
}

/*
 * The level to open a game with locks on: the one last played. It is saved by
 * number, so after a reorder it may be one that isn't open: then the first not
 * yet won, which always is.
 */
export function savedOpenLevel(
  game: GameKey,
  levels: readonly Level[],
  wins: Wins,
): number {
  const level = savedLevel(game, levels.length);
  const isOpen =
    useSettings.getState().areAllLevelsOpen ||
    isLevelUnlocked(levels, wins, level);

  return isOpen ? level : levels.findIndex(({ id }) => !(id in wins));
}
