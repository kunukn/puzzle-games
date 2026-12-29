import { ringSquares } from "@/features/treasure-dig/logic";
import { cn } from "@/utils/cn";
import { useTranslation } from "react-i18next";
import { Chest } from "./Chest";
import { Palm } from "./Palm";

/* A 3×3 map: the palm in the middle, the chest slantwise beside it. */
const SIZE = 3;
const PALM = 4;
const CHEST = 2;

/*
 * The clue that the chest is beside a palm, above the map: the squares around
 * a palm light up, as those around a dig do on the ring level.
 */
export function PalmClue() {
  const { t } = useTranslation();
  const lit = ringSquares(PALM, 1, SIZE);

  return (
    <p className="flex items-center justify-center gap-3">
      <span
        aria-hidden
        dir="ltr"
        className="grid size-16 shrink-0 grid-cols-3 grid-rows-3 gap-0.5 rounded-lg bg-amber-300 p-0.5"
      >
        {Array.from({ length: SIZE * SIZE }, (_, square) => (
          <span
            key={square}
            className={cn(
              "grid place-items-center rounded-xs",
              lit.includes(square)
                ? "bg-yellow-200 ring-1 ring-orange-500 ring-inset"
                : "bg-lime-200",
            )}
          >
            {square === PALM && <Palm className="w-full" />}
            {square === CHEST && <Chest className="w-3/4" />}
          </span>
        ))}
      </span>
      {t("treasureDig.help.palm")}
    </p>
  );
}
