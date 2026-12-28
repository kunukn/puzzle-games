import type { Figure } from "@/features/find-mistakes/figures";
import { LEVELS, type Puzzle } from "@/features/find-mistakes/logic";
import { cn } from "@/utils/cn";
import { useTranslation } from "react-i18next";
import { MarkRing } from "./MarkRing";
import { Tile } from "./Tile";

/* Time between two mistakes appearing after giving up. */
const REVEAL_STEP_MS = 350;

type Props = {
  level: number;
  puzzle: Puzzle;
  found: readonly number[];
  misses: readonly number[];
  isPlaying: boolean;
  /* Once the player gives up, the mistakes left are shown. */
  isRevealed: boolean;
  onTap: (square: number) => void;
};

/*
 * The two screens to compare: stacked on phones, side by side on wider
 * windows. A tap on either one counts, and every mark shows on both.
 *
 * The width is capped by the window's height (the grids are 4:3), as comparing
 * must not need scrolling. Stacked, the whole page fits from 360×640 up:
 * --page-rest is everything but the grids. A lower window keeps the screens at
 * 17rem, or they would get too small to tap, and there only the screens and the
 * dock fit in one view (7.75rem is the dock, gaps and frames).
 *
 * `dir="ltr"`: like a map, the grid must not mirror in right-to-left languages.
 */
export function Screens({ puzzle, ...props }: Props) {
  return (
    <div
      dir="ltr"
      className="flex flex-col items-center gap-2 md:flex-row md:justify-center md:gap-4"
    >
      <Screen {...props} number={1} figures={puzzle.left} puzzle={puzzle} />
      <Screen {...props} number={2} figures={puzzle.right} puzzle={puzzle} />
    </div>
  );
}

type ScreenProps = Props & { number: 1 | 2; figures: readonly Figure[] };

function Screen({
  level,
  puzzle,
  found,
  misses,
  isPlaying,
  isRevealed,
  onTap,
  number,
  figures,
}: ScreenProps) {
  const { t } = useTranslation();
  const {
    columns,
    rows,
    figures: patternFigures,
    oddFigures = [],
  } = LEVELS[level];
  // A figure is a number to screen readers, so nothing needs translating.
  const levelFigures = [...patternFigures, ...oddFigures];
  const hidden = puzzle.mistakes.filter((mistake) => !found.includes(mistake));
  const lastMiss = isPlaying ? misses.at(-1) : undefined;

  function squareLabel(square: number) {
    const label = t("findMistakes.square", {
      row: Math.floor(square / columns) + 1,
      column: (square % columns) + 1,
      value: levelFigures.indexOf(figures[square]) + 1,
    });
    if (found.includes(square)) return `${label}. ${t("findMistakes.found")}`;
    if (isRevealed && hidden.includes(square)) {
      return `${label}. ${t("findMistakes.mistakeWasHere")}`;
    }

    return label;
  }

  return (
    <section
      aria-label={t("findMistakes.screen", { number })}
      className="w-full max-w-[min((100svh-7.75rem)*2/3,max(17rem,(100svh-var(--page-rest))*2/3))] rounded-xl border-3 border-sky-500 bg-sky-50 p-1 shadow-md [--page-rest:16.5rem] md:max-w-[calc((100svh-7.75rem)*4/3)] short:[--page-rest:14.125rem]"
    >
      <div
        className="grid aspect-4/3"
        style={{
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
        }}
      >
        {figures.map((figure, square) => {
          const isFound = found.includes(square);
          const revealIndex = isRevealed ? hidden.indexOf(square) : -1;

          return (
            <button
              key={square}
              type="button"
              disabled={!isPlaying}
              // The same squares as on screen 1: one set of Tab stops is enough.
              tabIndex={number === 2 ? -1 : undefined}
              onClick={() => onTap(square)}
              aria-label={squareLabel(square)}
              className="relative grid touch-manipulation place-items-center rounded-sm [-webkit-tap-highlight-color:transparent] focus-visible:z-20 focus-visible:outline-3 focus-visible:outline-sky-600 enabled:cursor-pointer enabled:hover:bg-sky-200"
            >
              <span
                className={cn(
                  "grid size-full place-items-center",
                  isFound && "motion-safe:animate-pop",
                )}
              >
                <Tile figure={figure} />
              </span>
              {isFound && <MarkRing kind="found" />}
              {revealIndex >= 0 && (
                <MarkRing
                  kind="revealed"
                  delayMs={revealIndex * REVEAL_STEP_MS}
                />
              )}
              {square === lastMiss && <MarkRing kind="miss" />}
            </button>
          );
        })}
      </div>
    </section>
  );
}
