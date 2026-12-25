import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { LEVELS } from "@/features/river-crossing/logic";
import {
  earnedStars,
  isUnlocked,
  useProgress,
} from "@/features/river-crossing/progress";
import { cn } from "@/utils/cn";
import { ChevronDown, ChevronLeft, ChevronRight, Lock } from "lucide-react";
import { useTranslation } from "react-i18next";
import { LevelStars } from "./LevelStars";

type Props = { level: number; onChange: (level: number) => void };

const stepClass =
  "grid size-12 shrink-0 place-items-center rounded-lg text-subtle transition [-webkit-tap-highlight-color:transparent] hover:bg-control focus-visible:outline-2 focus-visible:outline-ring disabled:text-faint disabled:hover:bg-transparent";

/*
 * The previous and next level beside the current one, which opens a map of
 * all levels. Twenty stars in a row wouldn't fit, so unlike the other games
 * levels have numbers here; stars and locks carry the rest.
 */
export function LevelPicker({ level, onChange }: Props) {
  const { t } = useTranslation();
  const bestTrips = useProgress((state) => state.bestTrips);

  /* Spelled out: number and stars side by side would read "Level 10 stars". */
  function labelOf(index: number) {
    const name = t("riverCrossing.level", { number: index + 1 });
    const state = isUnlocked(bestTrips, index)
      ? t("difficulty.stars", { count: earnedStars(bestTrips, index) })
      : t("riverCrossing.locked");

    return `${name}: ${state}`;
  }

  const canGoOn = level + 1 < LEVELS.length && isUnlocked(bestTrips, level + 1);

  return (
    <div className="flex items-center gap-1 rounded-xl bg-card p-1">
      <button
        type="button"
        disabled={level === 0}
        onClick={() => onChange(level - 1)}
        aria-label={t("riverCrossing.previousLevel")}
        title={t("riverCrossing.previousLevel")}
        className={stepClass}
      >
        <ChevronLeft aria-hidden className="size-7 rtl:-scale-x-100" />
      </button>
      <Popover>
        <PopoverTrigger
          aria-label={labelOf(level)}
          className="flex min-h-12 flex-1 items-center justify-center gap-3 rounded-lg font-bold whitespace-nowrap text-heading transition [-webkit-tap-highlight-color:transparent] hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring narrow:gap-1"
        >
          {t("riverCrossing.level", { number: level + 1 })}
          <LevelStars
            stars={earnedStars(bestTrips, level)}
            starClassName="size-5"
          />
          <ChevronDown aria-hidden className="size-5 text-subtle" />
        </PopoverTrigger>
        <PopoverContent
          aria-label={t("riverCrossing.allLevels")}
          collisionPadding={16}
          className="max-h-(--radix-popover-content-available-height) w-88 max-w-[calc(100vw-2rem)] overflow-y-auto p-3"
        >
          <ol className="grid grid-cols-5 gap-2">
            {LEVELS.map(({ id }, index) => (
              <li key={id}>
                <PopoverClose
                  disabled={!isUnlocked(bestTrips, index)}
                  onClick={() => onChange(index)}
                  aria-label={labelOf(index)}
                  aria-current={index === level ? "true" : undefined}
                  className={cn(
                    "flex aspect-square w-full flex-col items-center justify-center gap-0.5 rounded-xl bg-secondary text-lg font-bold transition [-webkit-tap-highlight-color:transparent] hover:bg-control focus-visible:outline-3 focus-visible:outline-ring active:scale-90 disabled:bg-transparent disabled:text-faint disabled:active:scale-100",
                    index === level && "ring-3 ring-warning",
                  )}
                >
                  {index + 1}
                  {isUnlocked(bestTrips, index) ? (
                    <LevelStars
                      stars={earnedStars(bestTrips, index)}
                      starClassName="size-3.5"
                    />
                  ) : (
                    <Lock aria-hidden className="size-3.5" />
                  )}
                </PopoverClose>
              </li>
            ))}
          </ol>
        </PopoverContent>
      </Popover>
      <button
        type="button"
        disabled={!canGoOn}
        onClick={() => onChange(level + 1)}
        aria-label={t("riverCrossing.nextLevel")}
        title={t("riverCrossing.nextLevel")}
        className={stepClass}
      >
        {canGoOn || level + 1 === LEVELS.length ? (
          <ChevronRight aria-hidden className="size-7 rtl:-scale-x-100" />
        ) : (
          <Lock aria-hidden className="size-5" />
        )}
      </button>
    </div>
  );
}
