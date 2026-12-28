import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useSettings } from "@/features/game-shell/settings";
import {
  difficultyOf,
  LEVELS,
  type Difficulty,
} from "@/features/river-crossing/logic";
import { formatPlayTime } from "@/features/river-crossing/playTime";
import {
  bestTime,
  earnedStars,
  isUnlocked,
  useProgress,
} from "@/features/river-crossing/progress";
import { ChevronDown, ChevronLeft, ChevronRight, Lock } from "lucide-react";
import { useTranslation } from "react-i18next";
import { LevelMap } from "./LevelMap";
import { LevelStars } from "./LevelStars";
import { PlayTime } from "./PlayTime";
import { useScoreText } from "./useScoreText";

type Props = { level: number; onChange: (level: number) => void };

const HOW_HARD_KEYS = {
  Easy: "riverCrossing.howHard.easy",
  Medium: "riverCrossing.howHard.medium",
  Hard: "riverCrossing.howHard.hard",
  "Very hard": "riverCrossing.howHard.veryHard",
} as const satisfies Record<Difficulty, string>;

const stepClass =
  "grid size-12 shrink-0 place-items-center rounded-lg text-subtle transition [-webkit-tap-highlight-color:transparent] hover:bg-control focus-visible:outline-2 focus-visible:outline-ring disabled:text-faint disabled:hover:bg-transparent";

/* Radix would focus the first chapter, even with another one showing. */
function focusShownChapter(event: Event) {
  if (!(event.currentTarget instanceof HTMLElement)) return;

  event.preventDefault();
  event.currentTarget
    .querySelector<HTMLInputElement>("input:checked")
    ?.focus({ preventScroll: true });
}

/*
 * The previous and next level beside the current one, which opens a map of
 * the levels. There are too many for a row of stars, so unlike the other games
 * levels have numbers here; stars and locks carry the rest. The small text is
 * how hard the level is (0005): under the name, as beside the stars it would
 * read as a rating. The one under the stars is the best win's time (0003).
 */
export function LevelPicker({ level, onChange }: Props) {
  const { t, i18n } = useTranslation();
  const bestWins = useProgress((state) => state.bestWins);
  const areAllLevelsOpen = useSettings((state) => state.areAllLevelsOpen);
  const score = useScoreText(level);
  const howHard = t(HOW_HARD_KEYS[difficultyOf(LEVELS[level].score)]);
  const time = bestTime(bestWins, level);

  /* So is the level in play, also after the setting is turned off again. */
  function isOpen(index: number) {
    return areAllLevelsOpen || index === level || isUnlocked(bestWins, index);
  }

  /* Spelled out: number and stars side by side would read "Level 10 stars". */
  function labelOf(index: number) {
    const name = t("riverCrossing.level", { number: index + 1 });
    const state = isOpen(index)
      ? t("difficulty.stars", { count: earnedStars(bestWins, index) })
      : t("riverCrossing.locked");

    const ms = bestTime(bestWins, index);
    if (ms === undefined) return `${name}: ${state}`;

    return `${name}: ${state}, ${formatPlayTime(ms, i18n.language, "long")}`;
  }

  const canGoOn = level + 1 < LEVELS.length && isOpen(level + 1);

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
          aria-label={`${labelOf(level)}. ${t("riverCrossing.difficulty", { score: `${howHard}, ${score}` })}`}
          className="flex min-h-12 flex-1 items-center justify-center gap-3 rounded-lg font-bold whitespace-nowrap text-heading transition [-webkit-tap-highlight-color:transparent] hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring narrow:gap-1"
        >
          <span className="flex flex-col items-start">
            <span className="leading-5">
              {t("riverCrossing.level", { number: level + 1 })}
            </span>
            <span className="text-xs font-normal text-muted-foreground/80 tabular-nums">
              {`${howHard} · ${score}`}
            </span>
          </span>
          <span className="flex flex-col items-center">
            <LevelStars
              stars={earnedStars(bestWins, level)}
              starClassName="size-5"
            />
            {time !== undefined && <PlayTime ms={time} />}
          </span>
          <ChevronDown aria-hidden className="size-5 text-subtle" />
        </PopoverTrigger>
        <PopoverContent
          aria-label={t("riverCrossing.allLevels")}
          collisionPadding={16}
          onOpenAutoFocus={focusShownChapter}
          className="max-h-(--radix-popover-content-available-height) w-88 max-w-[calc(100vw-2rem)] overflow-y-auto p-3"
        >
          <LevelMap
            level={level}
            isOpen={isOpen}
            labelOf={labelOf}
            onChange={onChange}
          />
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
