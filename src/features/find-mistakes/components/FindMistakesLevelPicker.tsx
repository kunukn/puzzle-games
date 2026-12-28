import { LEVELS } from "@/features/find-mistakes/logic";
import {
  bestTime,
  chapterWins,
  earnedMark,
  isUnlocked,
  useProgress,
} from "@/features/find-mistakes/progress";
import { LevelPicker } from "@/features/game-shell/components/LevelPicker";
import { cn } from "@/utils/cn";
import { Check } from "lucide-react";
import { useTranslation } from "react-i18next";
import { LevelMark } from "./LevelMark";

type Props = { level: number; onChange: (level: number) => void };

/* The shared level picker with this game's marks: a tick or a star. */
export function FindMistakesLevelPicker({ level, onChange }: Props) {
  const { t } = useTranslation();
  const bestWins = useProgress((state) => state.bestWins);

  function summaryOf(chapter: number) {
    const { count, isPerfect } = chapterWins(bestWins, chapter);

    return {
      count,
      isPerfect,
      label: t("findMistakes.levelsWon", { number: count }),
    };
  }

  return (
    <LevelPicker
      game="findMistakes"
      levels={LEVELS}
      level={level}
      onChange={onChange}
      isUnlocked={(index) => isUnlocked(bestWins, index)}
      timeOf={(index) => bestTime(bestWins, index)}
      markLabelOf={(index) =>
        t(`findMistakes.mark.${earnedMark(bestWins, index)}`)
      }
      renderMark={(index, iconClassName) => (
        <LevelMark
          mark={earnedMark(bestWins, index)}
          iconClassName={iconClassName}
        />
      )}
      chapterSummaryOf={summaryOf}
      renderChapterIcon={(count, className) => (
        <Check
          aria-hidden
          className={cn("stroke-4", className, count > 0 && "text-success")}
        />
      )}
    />
  );
}
