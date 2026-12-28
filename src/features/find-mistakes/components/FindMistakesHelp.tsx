import type { Figure } from "@/features/find-mistakes/figures";
import { LEVELS } from "@/features/find-mistakes/logic";
import { LevelMark } from "@/features/game-shell/components/LevelMark";
import { useScoreText } from "@/features/game-shell/useScoreText";
import { Pointer, Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import { MarkRing } from "./MarkRing";
import { Tile } from "./Tile";

const CIRCLE = "red circle";
const SQUARE = "blue square";
const TRIANGLE = "green triangle";
const STAR = "orange star";

/* The example: two 4×3 screens that differ in one square, ringed on both. */
const EXAMPLE: readonly Figure[] = [
  [SQUARE, SQUARE, CIRCLE, CIRCLE] as const,
  [SQUARE, TRIANGLE, TRIANGLE, CIRCLE] as const,
  [STAR, STAR, TRIANGLE, TRIANGLE] as const,
].flat();
const MISTAKE = 6;
const MISTAKE_FIGURE = "purple heart";

/* How to play, the same on every level, and how hard this one is. */
export function FindMistakesHelp({ level }: { level: number }) {
  const { t } = useTranslation();
  const score = useScoreText(LEVELS[level].score);
  const changed = EXAMPLE.with(MISTAKE, MISTAKE_FIGURE);

  return (
    <div className="flex flex-col gap-3">
      <p className="flex items-center gap-3">
        <Search aria-hidden className="size-9 shrink-0 text-success" />
        {t("findMistakes.help.find")}
      </p>
      <p className="flex items-center gap-3">
        <Pointer aria-hidden className="size-9 shrink-0 text-subtle" />
        {t("findMistakes.help.tap")}
      </p>
      <div aria-hidden dir="ltr" className="flex gap-2">
        {[EXAMPLE, changed].map((figures, screen) => (
          <div
            key={screen}
            className="grid aspect-4/3 flex-1 grid-cols-4 grid-rows-3 rounded-lg border-3 border-sky-500 bg-sky-50 p-1"
          >
            {figures.map((figure, square) => (
              <span key={square} className="relative grid place-items-center">
                <Tile figure={figure} />
                {square === MISTAKE && <MarkRing kind="found" />}
              </span>
            ))}
          </div>
        ))}
      </div>
      <p className="flex items-center gap-3">
        <LevelMark mark="star" className="shrink-0" iconClassName="size-9" />
        {t("findMistakes.help.star")}
      </p>
      <p className="self-end text-xs text-subtle">
        {t("levels.difficulty", { score })}
      </p>
    </div>
  );
}
