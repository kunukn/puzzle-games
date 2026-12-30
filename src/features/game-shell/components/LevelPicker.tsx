import {
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { CrownKind } from "@/features/game-shell/crowns";
import {
  difficultyOf,
  type Difficulty,
} from "@/features/game-shell/difficulty";
import { levelNumberOf, type Level } from "@/features/game-shell/levels";
import { formatPlayTime } from "@/features/game-shell/playTime";
import { useSettings } from "@/features/game-shell/settings";
import { useScoreText } from "@/features/game-shell/useScoreText";
import type { GameKey } from "@/features/landing/games";
import { ChevronDown, ChevronLeft, ChevronRight, Lock } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { LevelMap } from "./LevelMap";
import { PlayTime } from "./PlayTime";

/* What was earned on a chapter's levels together, for its tab. */
export type ChapterSummary = {
  /* Shown on the tab instead of the count; none until every level is won. */
  crown: CrownKind | undefined;
  count: number;
  /* The count in words, for screen readers. */
  label: string;
};

/* What each game says about its own levels and what was earned on them. */
export type LevelInfo = {
  levels: readonly Level[];
  /* The best win's time, if known. */
  timeOf: (level: number) => number | undefined;
  /* What was earned on a level, as a picture and in words. */
  renderMark: (level: number, iconClassName: string) => ReactNode;
  chapterSummaryOf: (chapter: number) => ChapterSummary;
  /* Decorative, beside a chapter's count. */
  renderChapterIcon: (count: number, className: string) => ReactNode;
};

type Props = LevelInfo & {
  game: GameKey;
  level: number;
  onChange: (level: number) => void;
  /* By wins only: the picker adds the setting that opens all levels. */
  isUnlocked: (level: number) => boolean;
  markLabelOf: (level: number) => string;
};

const HOW_HARD_KEYS = {
  Easy: "levels.howHard.easy",
  Medium: "levels.howHard.medium",
  Hard: "levels.howHard.hard",
  "Very hard": "levels.howHard.veryHard",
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
 * the levels. There are too many for a row of stars, so levels have
 * numbers; the game's own marks and the locks carry the rest. The small text is
 * how hard the level is (0014): under the name, as beside the mark it would
 * read as a rating. The one under the mark is the best win's time (0003).
 */
export function LevelPicker({
  game,
  level,
  onChange,
  isUnlocked,
  markLabelOf,
  ...info
}: Props) {
  const { t, i18n } = useTranslation();
  const { levels, timeOf, renderMark } = info;
  const areAllLevelsOpen = useSettings((state) => state.areAllLevelsOpen);
  const score = useScoreText(levels[level].score);
  const howHard = t(HOW_HARD_KEYS[difficultyOf(levels[level].score)]);
  const time = timeOf(level);

  /* So is the level in play, also after the setting is turned off again. */
  function isOpen(index: number) {
    return areAllLevelsOpen || index === level || isUnlocked(index);
  }

  /* Spelled out: number and mark side by side would read "Level 10 stars". */
  function labelOf(index: number) {
    const name = t("levels.level", { number: levelNumberOf(levels, index) });
    const state = isOpen(index) ? markLabelOf(index) : t("levels.locked");

    const ms = timeOf(index);
    if (ms === undefined) return `${name}: ${state}`;

    return `${name}: ${state}, ${formatPlayTime(ms, i18n.language, "long")}`;
  }

  const canGoOn = level + 1 < levels.length && isOpen(level + 1);

  return (
    <Popover>
      {/* The whole bar, so that the map is as wide as it at every size. */}
      <PopoverAnchor className="flex items-center gap-1 rounded-xl bg-card p-1">
        <button
          type="button"
          disabled={level === 0}
          onClick={() => onChange(level - 1)}
          aria-label={t("levels.previousLevel")}
          title={t("levels.previousLevel")}
          className={stepClass}
        >
          <ChevronLeft aria-hidden className="size-7 rtl:-scale-x-100" />
        </button>
        <PopoverTrigger
          aria-label={`${labelOf(level)}. ${t("levels.difficulty", { score: `${howHard}, ${score}` })}`}
          className="flex min-h-12 flex-1 items-center justify-center gap-3 rounded-lg font-bold whitespace-nowrap text-heading transition [-webkit-tap-highlight-color:transparent] hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring narrow:gap-1"
        >
          <span className="flex flex-col items-start">
            <span className="leading-5">
              {t("levels.level", { number: levelNumberOf(levels, level) })}
            </span>
            <span className="text-xs font-normal text-muted-foreground/80 tabular-nums">
              {`${howHard} · ${score}`}
            </span>
          </span>
          <span className="flex flex-col items-center">
            {renderMark(level, "size-5")}
            {time !== undefined && <PlayTime ms={time} />}
          </span>
          <ChevronDown aria-hidden className="size-5 text-subtle" />
        </PopoverTrigger>
        <PopoverContent
          aria-label={t("levels.allLevels")}
          sideOffset={0}
          collisionPadding={16}
          onOpenAutoFocus={focusShownChapter}
          className="max-h-(--radix-popover-content-available-height) w-(--radix-popover-trigger-width) overflow-y-auto p-3"
        >
          <LevelMap
            {...info}
            game={game}
            level={level}
            isOpen={isOpen}
            labelOf={labelOf}
            onChange={onChange}
          />
        </PopoverContent>
        <button
          type="button"
          disabled={!canGoOn}
          onClick={() => onChange(level + 1)}
          aria-label={t("levels.nextLevel")}
          title={t("levels.nextLevel")}
          className={stepClass}
        >
          {canGoOn || level + 1 === levels.length ? (
            <ChevronRight aria-hidden className="size-7 rtl:-scale-x-100" />
          ) : (
            <Lock aria-hidden className="size-5" />
          )}
        </button>
      </PopoverAnchor>
    </Popover>
  );
}
