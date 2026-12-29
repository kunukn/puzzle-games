import { LevelMark } from "@/features/game-shell/components/LevelMark";
import { useScoreText } from "@/features/game-shell/useScoreText";
import {
  LEVELS,
  possibleSquares,
  ringSquares,
  type Clue,
  type Dig,
} from "@/features/treasure-dig/logic";
import { cn } from "@/utils/cn";
import { Shovel } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Chest } from "./Chest";
import { ClueMark } from "./ClueMark";
import { Palm } from "./Palm";

/*
 * The example maps, 5×5. A search shows one dig in the middle, and an old map
 * clues that cross at the chest. The fading and the lit rings come from the
 * game's own logic, so the picture can't drift from the rules.
 */
const SIZE = 5;

type Example = {
  digs: readonly Dig[];
  palms?: readonly number[];
  chest: number;
};

const ARROW_UP_RIGHT: Clue = { kind: "arrow", direction: "upRight" };
const TWO_STEPS: Clue = { kind: "distance", distance: 2 };

const ARROW_SEARCH: Example = {
  digs: [{ square: 12, clue: ARROW_UP_RIGHT }],
  chest: 4,
};
const DOTS_SEARCH: Example = {
  digs: [{ square: 12, clue: TWO_STEPS }],
  chest: 4,
};
const OLD_DOTS: Example = {
  digs: [
    { square: 20, clue: TWO_STEPS },
    { square: 4, clue: TWO_STEPS },
  ],
  chest: 12,
};
/* The chest is not straight along the arrow: it only gives the side. */
const OLD_MIX: Example = {
  digs: [...OLD_DOTS.digs, { square: 21, clue: ARROW_UP_RIGHT }],
  chest: 12,
};

/* Only one of the palms is near the lit ring. */
const OLD_PALMS: Example = {
  digs: [{ square: 20, clue: TWO_STEPS }],
  palms: [0, 8],
  chest: 12,
};

function exampleOf(
  hasArrow: boolean,
  isOldMap: boolean,
  hasPalms: boolean,
): Example {
  if (hasPalms) return OLD_PALMS;
  if (isOldMap) return hasArrow ? OLD_MIX : OLD_DOTS;

  return hasArrow ? ARROW_SEARCH : DOTS_SEARCH;
}

function ExampleMap({ digs, palms = [], chest }: Example) {
  const clueBySquare = new Map(digs.map((dig) => [dig.square, dig.clue]));
  // The first level is 5×5 too.
  const possible = new Set(
    possibleSquares(
      0,
      digs.filter(({ clue }) => clue.kind === "arrow"),
      palms,
    ),
  );
  const lit = new Set(
    digs.flatMap(({ square, clue }) =>
      clue.kind === "distance" ? ringSquares(square, clue.distance, SIZE) : [],
    ),
  );

  return (
    <div
      aria-hidden
      dir="ltr"
      className="grid aspect-square w-48 shrink-0 grid-cols-5 grid-rows-5 gap-0.5 rounded-xl border-3 border-amber-500 bg-amber-300 p-1"
    >
      {Array.from({ length: SIZE * SIZE }, (_, square) => {
        const clue = clueBySquare.get(square);
        const isPalm = palms.includes(square);

        return (
          <span
            key={square}
            className={cn(
              "grid place-items-center rounded-sm bg-amber-100",
              lit.has(square) &&
                "bg-yellow-200 ring-2 ring-orange-500 ring-inset",
              clue && "bg-amber-800",
              isPalm && "bg-lime-200",
              // These never fade, though the chest can't be there.
              !clue &&
                !isPalm &&
                !possible.has(square) &&
                "scale-85 opacity-30",
            )}
          >
            {clue && <ClueMark clue={clue} />}
            {isPalm && <Palm className="w-4/5" />}
            {square === chest && <Chest className="w-3/4" />}
          </span>
        );
      })}
    </div>
  );
}

/* How to play Treasure Dig, for the current level's clue, and how hard it is. */
export function TreasureDigHelp({ level }: { level: number }) {
  const { t } = useTranslation();
  const { clue, oldClues, palmCount, score: levelScore } = LEVELS[level];
  const hasPalms = palmCount !== undefined;
  const clues = oldClues ?? [clue];
  const hasArrow = clues.includes("arrow");
  const hasDots = clues.some((kind) => kind !== "arrow");
  const score = useScoreText(levelScore);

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
        <ExampleMap
          {...exampleOf(hasArrow, oldClues !== undefined, hasPalms)}
        />
        <figcaption className="text-center">
          {hasArrow && <p>{t("treasureDig.help.arrow")}</p>}
          {hasDots && <p>{t("treasureDig.help.dots")}</p>}
          {hasPalms && <p>{t("treasureDig.help.palm")}</p>}
        </figcaption>
      </figure>
      <p className="flex items-center gap-3">
        <LevelMark mark="star" className="shrink-0" iconClassName="size-9" />
        {t(
          oldClues ? "treasureDig.help.starFirstTry" : "treasureDig.help.star",
        )}
      </p>
      <p className="self-end text-xs text-subtle">
        {t("levels.difficulty", { score })}
      </p>
    </div>
  );
}
