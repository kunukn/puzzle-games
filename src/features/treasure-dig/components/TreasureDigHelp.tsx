import { LevelMark } from "@/features/game-shell/components/LevelMark";
import { useScoreText } from "@/features/game-shell/useScoreText";
import {
  LEVELS,
  possibleSquares,
  ringSquares,
  type Clue,
} from "@/features/treasure-dig/logic";
import { cn } from "@/utils/cn";
import { Shovel } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Chest } from "./Chest";
import { ClueMark } from "./ClueMark";

/*
 * The example map: 5×5, dug in the middle, chest in the top-right corner (two
 * king moves away, diagonally). The fading and the lit ring come from the
 * game's own logic, so the picture can't drift from the rules.
 */
const SIZE = 5;
const DUG = 12;
const CHEST = 4;
const ARROW_CLUE: Clue = { kind: "arrow", direction: "upRight" };
const DISTANCE_CLUE: Clue = { kind: "distance", distance: 2 };

function ExampleMap({ isArrow }: { isArrow: boolean }) {
  const clue = isArrow ? ARROW_CLUE : DISTANCE_CLUE;
  const possible = isArrow
    ? new Set(possibleSquares(0, [{ square: DUG, clue }]))
    : null;
  const lit = isArrow ? null : new Set(ringSquares(DUG, 2, SIZE));

  return (
    <div
      aria-hidden
      dir="ltr"
      className="grid aspect-square w-48 shrink-0 grid-cols-5 grid-rows-5 gap-0.5 rounded-xl border-3 border-amber-500 bg-amber-300 p-1"
    >
      {Array.from({ length: SIZE * SIZE }, (_, square) => (
        <span
          key={square}
          className={cn(
            "grid place-items-center rounded-sm bg-amber-100",
            square === DUG && "bg-amber-800",
            lit?.has(square) &&
              "bg-yellow-200 ring-2 ring-orange-500 ring-inset",
            // Dug squares never fade (possibleSquares leaves them out).
            possible &&
              square !== DUG &&
              !possible.has(square) &&
              "scale-85 opacity-30",
          )}
        >
          {square === DUG && <ClueMark clue={clue} />}
          {square === CHEST && <Chest className="w-3/4" />}
        </span>
      ))}
    </div>
  );
}

/* How to play Treasure Dig, for the current level's clue, and how hard it is. */
export function TreasureDigHelp({ level }: { level: number }) {
  const { t } = useTranslation();
  const isArrow = LEVELS[level].clue === "arrow";
  const score = useScoreText(LEVELS[level].score);

  return (
    <div className="flex flex-col gap-3">
      <p className="flex items-center gap-3">
        <Chest aria-hidden className="w-9 shrink-0" />
        {t("treasureDig.help.find")}
      </p>
      <p className="flex items-center gap-3">
        <Shovel
          aria-hidden
          className="size-9 shrink-0 text-amber-700 dark:text-amber-400"
        />
        {t("treasureDig.help.shovels")}
      </p>
      <figure className="flex flex-col items-center gap-2">
        <ExampleMap isArrow={isArrow} />
        <figcaption className="text-center">
          {t(isArrow ? "treasureDig.help.arrow" : "treasureDig.help.dots")}
        </figcaption>
      </figure>
      <p className="flex items-center gap-3">
        <LevelMark mark="star" className="shrink-0" iconClassName="size-9" />
        {t("treasureDig.help.star")}
      </p>
      <p className="self-end text-xs text-subtle">
        {t("levels.difficulty", { score })}
      </p>
    </div>
  );
}
