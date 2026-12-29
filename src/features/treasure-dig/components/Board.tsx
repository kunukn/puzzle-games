import {
  LEVELS,
  possibleSquares,
  ringSquares,
  type Clue,
  type Dig,
} from "@/features/treasure-dig/logic";
import { cn } from "@/utils/cn";
import { useTranslation } from "react-i18next";
import { Chest } from "./Chest";
import { ClueMark } from "./ClueMark";
import { Palm } from "./Palm";

type Props = {
  level: number;
  /* With those of an old map. */
  digs: readonly Dig[];
  palms: readonly number[];
  /* Shown only once the game is lost, so the child sees where it was. */
  revealedTreasure: number | null;
  isPlaying: boolean;
  onDig: (square: number) => void;
};

/*
 * The treasure map. Undug squares are buttons; dug ones show their clue. On
 * the ring level the squares at the last dig's distance light up; on the
 * fading-help level squares that can't hold the treasure fade (but stay
 * diggable). `dir="ltr"`: a map must not mirror in right-to-left languages,
 * or the arrows would point the wrong way.
 */
export function Board({
  level,
  digs,
  palms,
  revealedTreasure,
  isPlaying,
  onDig,
}: Props) {
  const { t } = useTranslation();
  const { size, clue: clueKind, isFadingHelp } = LEVELS[level];
  const clueBySquare = new Map(digs.map((dig) => [dig.square, dig.clue]));
  const lastDig = digs.at(-1);
  const litSquares = new Set(
    clueKind === "ring" && lastDig?.clue.kind === "distance"
      ? ringSquares(lastDig.square, lastDig.clue.distance, size)
      : [],
  );
  const possible =
    isFadingHelp && digs.length > 0
      ? new Set(possibleSquares(level, digs))
      : null;

  function squareLabel(square: number) {
    return t("treasureDig.square", {
      row: Math.floor(square / size) + 1,
      column: (square % size) + 1,
    });
  }

  function clueLabel(clue: Clue) {
    if (clue.kind === "found") return t("treasureDig.found");
    if (clue.kind === "arrow") return t(`treasureDig.arrow.${clue.direction}`);

    return t("treasureDig.distance", { count: clue.distance });
  }

  return (
    <section
      dir="ltr"
      aria-label={t("treasureDig.board")}
      className="grid aspect-square gap-1 rounded-2xl border-4 border-amber-500 bg-amber-300 p-1.5 shadow-md narrow:gap-0.5"
      // Rows sized too: otherwise a dug square's mark stretches its row.
      style={{
        gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${size}, minmax(0, 1fr))`,
      }}
    >
      {Array.from({ length: size * size }, (_, square) => {
        const clue = clueBySquare.get(square);

        if (clue) {
          return (
            <div
              key={square}
              className={cn(
                "grid place-items-center rounded-lg",
                clue.kind === "found" ? "bg-amber-200" : "bg-amber-800",
              )}
            >
              <ClueMark clue={clue} />
              <span className="sr-only">
                {`${squareLabel(square)}: ${clueLabel(clue)}`}
              </span>
            </div>
          );
        }

        if (palms.includes(square)) {
          return (
            <div
              key={square}
              className="grid place-items-center rounded-lg bg-lime-200"
            >
              <Palm className="w-4/5" />
              <span className="sr-only">
                {`${squareLabel(square)}: ${t("treasureDig.palm")}`}
              </span>
            </div>
          );
        }

        if (square === revealedTreasure) {
          return (
            <div
              key={square}
              className="grid place-items-center rounded-lg bg-amber-100 ring-3 ring-destructive ring-inset"
            >
              <Chest className="w-3/4 motion-safe:animate-in motion-safe:duration-500 motion-safe:fade-in" />
              <span className="sr-only">
                {t("treasureDig.treasureWasHere")}
              </span>
            </div>
          );
        }

        const isLit = litSquares.has(square);
        const isFaded = possible !== null && !possible.has(square);

        return (
          <button
            key={square}
            type="button"
            disabled={!isPlaying}
            onClick={() => onDig(square)}
            aria-label={squareLabel(square)}
            className={cn(
              "rounded-lg bg-amber-100 transition [-webkit-tap-highlight-color:transparent] focus-visible:outline-3 focus-visible:outline-sky-600 enabled:cursor-pointer enabled:hover:bg-amber-50 enabled:active:scale-90",
              isLit && "bg-yellow-200 ring-3 ring-orange-500 ring-inset",
              isFaded && "scale-85 opacity-30",
            )}
          />
        );
      })}
    </section>
  );
}
