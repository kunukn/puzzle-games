import { LevelPicker } from "@/features/game-shell/components/LevelPicker";
import { LEVELS } from "@/features/river-crossing/engine/logic";
import {
  bestTime,
  chapterStars,
  earnedStars,
  isChapterPerfect,
  isUnlocked,
  useProgress,
} from "@/features/river-crossing/progress";
import { cn } from "@/utils/cn";
import { Star } from "lucide-react";
import { useTranslation } from "react-i18next";
import { LevelStars } from "./LevelStars";

type Props = { level: number; onChange: (level: number) => void };

/* The shared level picker with this game's stars: up to three per level. */
export function RiverCrossingLevelPicker({ level, onChange }: Props) {
  const { t } = useTranslation();
  const bestWins = useProgress((state) => state.bestWins);

  function summaryOf(chapter: number) {
    const stars = chapterStars(bestWins, chapter);

    return {
      isPerfect: isChapterPerfect(bestWins, chapter),
      count: stars,
      label: t("difficulty.stars", { count: stars }),
    };
  }

  return (
    <LevelPicker
      game="riverCrossing"
      levels={LEVELS}
      level={level}
      onChange={onChange}
      isUnlocked={(index) => isUnlocked(bestWins, index)}
      timeOf={(index) => bestTime(bestWins, index)}
      markLabelOf={(index) =>
        t("difficulty.stars", { count: earnedStars(bestWins, index) })
      }
      renderMark={(index, iconClassName) => (
        <LevelStars
          stars={earnedStars(bestWins, index)}
          starClassName={iconClassName}
        />
      )}
      chapterSummaryOf={summaryOf}
      renderChapterIcon={(count, className) => (
        <Star
          aria-hidden
          className={cn(className, count > 0 && "fill-current text-warning")}
        />
      )}
    />
  );
}
