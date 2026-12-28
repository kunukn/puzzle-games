import { levelsOf } from "@/features/game-shell/chapters";
import { isLevelUnlocked, type Level } from "@/features/game-shell/levels";
import { summaryOfMarks, type Mark } from "@/features/game-shell/marks";
import type { BestWins } from "@/features/game-shell/progressStore";
import type { GameKey } from "@/features/landing/games";
import { cn } from "@/utils/cn";
import { Check } from "lucide-react";
import { useTranslation } from "react-i18next";
import { LevelMark } from "./LevelMark";
import { LevelPicker } from "./LevelPicker";

type Props = {
  game: GameKey;
  levels: readonly Level[];
  level: number;
  bestWins: BestWins<{ timeMs: number }>;
  markOf: (level: number) => Mark;
  onChange: (level: number) => void;
};

/* The level picker of a game with one star per level: a tick or a star. */
export function OneStarLevelPicker({
  game,
  levels,
  level,
  bestWins,
  markOf,
  onChange,
}: Props) {
  const { t } = useTranslation();

  function chapterSummaryOf(chapter: number) {
    const summary = summaryOfMarks(
      levelsOf(chapter, levels.length).map(markOf),
    );

    return { ...summary, label: t("levels.won", { number: summary.count }) };
  }

  return (
    <LevelPicker
      game={game}
      levels={levels}
      level={level}
      onChange={onChange}
      isUnlocked={(index) => isLevelUnlocked(levels, bestWins, index)}
      timeOf={(index) => bestWins[levels[index].id]?.timeMs}
      markLabelOf={(index) => t(`levels.mark.${markOf(index)}`)}
      renderMark={(index, iconClassName) => (
        <LevelMark mark={markOf(index)} iconClassName={iconClassName} />
      )}
      chapterSummaryOf={chapterSummaryOf}
      renderChapterIcon={(count, className) => (
        <Check
          aria-hidden
          className={cn("stroke-4", className, count > 0 && "text-success")}
        />
      )}
    />
  );
}
