import { Pointer, Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import { MarkRing } from "./MarkRing";
import { Tile } from "./Tile";

/* The example: two 4×3 screens that differ in one square, ringed on both. */
const EXAMPLE = [1, 1, 0, 0, 1, 2, 2, 0, 3, 3, 2, 2];
const MISTAKE = 6;
const MISTAKE_VALUE = 4;

/* How to play, the same on every level. */
export function FindMistakesHelp() {
  const { t } = useTranslation();
  const changed = EXAMPLE.with(MISTAKE, MISTAKE_VALUE);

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
        {[EXAMPLE, changed].map((values, screen) => (
          <div
            key={screen}
            className="grid aspect-4/3 flex-1 grid-cols-4 grid-rows-3 rounded-lg border-3 border-sky-500 bg-sky-50 p-1"
          >
            {values.map((value, square) => (
              <span key={square} className="relative grid place-items-center">
                <Tile value={value} />
                {square === MISTAKE && <MarkRing kind="found" />}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
