import { PopoverClose } from "@/components/ui/popover";
import { Medal } from "@/features/game-shell/components/Medal";
import {
  CHAPTER_COUNT,
  chapterOf,
  LEVELS,
  levelsOf,
} from "@/features/river-crossing/logic";
import {
  bestTime,
  chapterStars,
  earnedStars,
  isChapterPerfect,
  useProgress,
} from "@/features/river-crossing/progress";
import { getIntlLocale } from "@/i18n/languages";
import { cn } from "@/utils/cn";
import { Lock, Star } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { LevelStars } from "./LevelStars";
import { PlayTime } from "./PlayTime";

type Props = {
  level: number;
  isOpen: (level: number) => boolean;
  labelOf: (level: number) => string;
  onChange: (level: number) => void;
};

type ChapterStateProps = { isOpen: boolean; isPerfect: boolean; stars: number };

/* Decorative: the tab's name says the same. All three are equally tall. */
function ChapterState({ isOpen, isPerfect, stars }: ChapterStateProps) {
  if (isPerfect) return <Medal place={1} className="-my-px size-5.5" />;

  if (!isOpen) return <Lock aria-hidden className="my-0.75 size-3.5" />;

  return (
    <span className="flex items-center gap-0.5">
      <Star
        aria-hidden
        className={cn("size-3.5", stars > 0 && "fill-current text-warning")}
      />
      {stars}
    </span>
  );
}

/*
 * One chapter of levels, with a tab per chapter above it. The popover unmounts
 * it on closing, so it always opens on the current level's chapter.
 */
export function LevelMap({ level, isOpen, labelOf, onChange }: Props) {
  const { t, i18n } = useTranslation();
  const bestWins = useProgress((state) => state.bestWins);
  const [shownChapter, setShownChapter] = useState(chapterOf(level));
  const numberFormat = new Intl.NumberFormat(getIntlLocale(i18n.language));

  return (
    <>
      {/* Native radios: arrow keys for free, as in DifficultyPicker. */}
      <fieldset className="grid grid-cols-[repeat(auto-fit,minmax(3.25rem,1fr))] gap-1 narrow:grid-cols-[repeat(auto-fit,minmax(2.75rem,1fr))]">
        <legend className="sr-only">{t("riverCrossing.allLevels")}</legend>
        {Array.from({ length: CHAPTER_COUNT }, (_, chapter) => {
          const levels = levelsOf(chapter);
          const range = numberFormat.formatRange(
            levels[0] + 1,
            levels[levels.length - 1] + 1,
          );
          // Any open level will do: one won before a reorder may not be the first.
          const isChapterOpen = levels.some(isOpen);
          const stars = chapterStars(bestWins, chapter);
          const state = isChapterOpen
            ? t("difficulty.stars", { count: stars })
            : t("riverCrossing.locked");

          return (
            <label
              key={chapter}
              // relative: keeps the hidden radio here, so focus can't scroll.
              className="relative flex min-h-12 cursor-pointer flex-col items-center justify-center rounded-lg font-bold whitespace-nowrap text-subtle transition-colors [-webkit-tap-highlight-color:transparent] hover:bg-secondary has-checked:bg-selected has-checked:text-heading has-focus-visible:outline-3 has-focus-visible:outline-ring has-disabled:cursor-default has-disabled:text-faint has-disabled:hover:bg-transparent narrow:text-xs"
            >
              <input
                type="radio"
                name="riverCrossing-chapter"
                checked={chapter === shownChapter}
                disabled={!isChapterOpen}
                onChange={() => setShownChapter(chapter)}
                aria-label={`${t("riverCrossing.levelRange", { range })}: ${state}`}
                className="sr-only"
              />
              {range}
              <ChapterState
                isOpen={isChapterOpen}
                isPerfect={isChapterPerfect(bestWins, chapter)}
                stars={stars}
              />
            </label>
          );
        })}
      </fieldset>
      <ol className="grid grid-cols-5 gap-2">
        {levelsOf(shownChapter).map((index) => {
          const time = bestTime(bestWins, index);

          return (
            <li key={LEVELS[index].id}>
              <PopoverClose
                disabled={!isOpen(index)}
                onClick={() => onChange(index)}
                aria-label={labelOf(index)}
                aria-current={index === level ? "true" : undefined}
                className={cn(
                  "flex aspect-5/6 w-full flex-col items-center justify-center gap-0.5 rounded-xl bg-secondary text-lg/5.5 font-bold transition [-webkit-tap-highlight-color:transparent] hover:bg-control focus-visible:outline-3 focus-visible:outline-ring active:scale-90 disabled:bg-transparent disabled:text-faint disabled:active:scale-100",
                  index === level && "ring-3 ring-warning",
                )}
              >
                {index + 1}
                {isOpen(index) ? (
                  <LevelStars
                    stars={earnedStars(bestWins, index)}
                    starClassName="size-3.5"
                  />
                ) : (
                  <Lock aria-hidden className="size-3.5" />
                )}
                {/* Room for the time also without one, so that the rows line up. */}
                <span className="flex h-3 items-center">
                  {time !== undefined && (
                    <PlayTime ms={time} className="text-[0.6875rem]/3" />
                  )}
                </span>
              </PopoverClose>
            </li>
          );
        })}
      </ol>
    </>
  );
}
