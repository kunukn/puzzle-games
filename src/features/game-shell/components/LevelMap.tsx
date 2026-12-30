import { PopoverClose } from "@/components/ui/popover";
import {
  chapterCountOf,
  chapterOf,
  levelsOf,
} from "@/features/game-shell/chapters";
import type { CrownKind } from "@/features/game-shell/crowns";
import { levelNumberOf } from "@/features/game-shell/levels";
import type { GameKey } from "@/features/landing/games";
import { getIntlLocale } from "@/i18n/languages";
import { cn } from "@/utils/cn";
import { Lock } from "lucide-react";
import { Fragment, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Crown } from "./Crown";
import type { LevelInfo } from "./LevelPicker";
import { PlayTime } from "./PlayTime";

type Props = LevelInfo & {
  game: GameKey;
  level: number;
  isOpen: (level: number) => boolean;
  labelOf: (level: number) => string;
  onChange: (level: number) => void;
};

type ChapterStateProps = {
  isOpen: boolean;
  crown: CrownKind | undefined;
  /* The count beside its icon. */
  children: ReactNode;
};

/* Decorative: the tab's name says the same. All three are equally tall. */
function ChapterState({ isOpen, crown, children }: ChapterStateProps) {
  if (crown) return <Crown kind={crown} className="-my-px size-5.5" />;

  if (!isOpen) return <Lock aria-hidden className="my-0.75 size-3.5" />;

  return <span className="flex items-center gap-0.5">{children}</span>;
}

/*
 * One chapter of levels, with a tab per chapter above it. The popover unmounts
 * it on closing, so it always opens on the current level's chapter.
 */
export function LevelMap({
  game,
  levels,
  level,
  isOpen,
  labelOf,
  timeOf,
  renderMark,
  chapterSummaryOf,
  renderChapterIcon,
  onChange,
}: Props) {
  const { t, i18n } = useTranslation();
  const [shownChapter, setShownChapter] = useState(chapterOf(level));
  const numberFormat = new Intl.NumberFormat(getIntlLocale(i18n.language));

  return (
    <>
      {/* Native radios: arrow keys for free. 17%: at most five in a row, as the levels. */}
      <fieldset className="grid grid-cols-[repeat(auto-fit,minmax(17%,1fr))] gap-1">
        <legend className="sr-only">{t("levels.allLevels")}</legend>
        {Array.from({ length: chapterCountOf(levels.length) }, (_, chapter) => {
          const chapterLevels = levelsOf(chapter, levels.length);
          const range = numberFormat.formatRange(
            levelNumberOf(levels, chapterLevels[0]),
            levelNumberOf(levels, chapterLevels[chapterLevels.length - 1]),
          );
          // Any open level will do: one won before a reorder may not be the first.
          const isChapterOpen = chapterLevels.some(isOpen);
          const { crown, count, label } = chapterSummaryOf(chapter);
          const earned = crown
            ? `${t(`levels.crown.${crown}`)}, ${label}`
            : label;
          const state = isChapterOpen ? earned : t("levels.locked");

          return (
            <label
              key={chapter}
              // relative: keeps the hidden radio here, so focus can't scroll.
              className="relative flex min-h-12 cursor-pointer flex-col items-center justify-center rounded-lg font-bold whitespace-nowrap text-subtle transition-colors [-webkit-tap-highlight-color:transparent] hover:bg-secondary has-checked:bg-selected has-checked:text-heading has-focus-visible:outline-3 has-focus-visible:outline-ring has-disabled:cursor-default has-disabled:text-faint has-disabled:hover:bg-transparent narrow:text-xs"
            >
              <input
                type="radio"
                name={`${game}-chapter`}
                checked={chapter === shownChapter}
                disabled={!isChapterOpen}
                onChange={() => setShownChapter(chapter)}
                aria-label={`${t("levels.levelRange", { range })}: ${state}`}
                className="sr-only"
              />
              {/* Small on a phone, where a tab has little room. */}
              <span className="text-xs md:text-sm">{range}</span>
              <ChapterState isOpen={isChapterOpen} crown={crown}>
                {renderChapterIcon(count, "size-3.5")}
                {count}
              </ChapterState>
            </label>
          );
        })}
      </fieldset>
      <ol className="grid grid-cols-5 gap-2">
        {levelsOf(shownChapter, levels.length).map((index) => {
          const time = timeOf(index);
          const number = levelNumberOf(levels, index);

          return (
            <Fragment key={levels[index].id}>
              {/* Places for levels to come: an empty seat, as in the boat. */}
              {Array.from({ length: number - index - 1 }, (_, place) => (
                <li
                  key={place}
                  aria-hidden
                  className="h-17 rounded-xl border-2 border-dashed border-faint"
                />
              ))}
              <li>
                <PopoverClose
                  disabled={!isOpen(index)}
                  onClick={() => onChange(index)}
                  aria-label={labelOf(index)}
                  aria-current={index === level ? "true" : undefined}
                  className={cn(
                    "flex h-17 w-full flex-col items-center justify-center gap-0.5 rounded-xl bg-secondary text-lg/5.5 font-bold transition [-webkit-tap-highlight-color:transparent] hover:bg-control focus-visible:outline-3 focus-visible:outline-ring active:scale-90 disabled:bg-transparent disabled:text-faint disabled:active:scale-100",
                    index === level && "ring-3 ring-warning",
                  )}
                >
                  {number}
                  {isOpen(index) ? (
                    renderMark(index, "size-3.5")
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
            </Fragment>
          );
        })}
      </ol>
    </>
  );
}
