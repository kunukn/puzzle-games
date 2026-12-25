import {
  EATING_PAIRS,
  guardOnLevel,
  isChase,
  LEVELS,
  pairsOnLevel,
} from "@/features/river-crossing/logic";
import { Flag, Pointer, Shield } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Captain, ItemPicture } from "./ItemPicture";
import { RuleStrip } from "./RuleStrip";

/*
 * How to play, with only the rules the current level needs. The exception is
 * the dog and the cat, always there so that both signs are explained.
 */
export function RiverCrossingHelp({ level }: { level: number }) {
  const { t } = useTranslation();
  const pairs = pairsOnLevel(level);
  const shownPairs = EATING_PAIRS.filter(
    (pair) => pairs.includes(pair) || isChase(pair),
  );
  const hasGuard = pairs.some((pair) => guardOnLevel(level, pair));

  return (
    <div className="flex flex-col gap-3">
      <p className="flex items-center gap-3">
        <Flag aria-hidden className="size-9 shrink-0 text-destructive" />
        {t("riverCrossing.help.cross")}
      </p>
      <p className="flex items-center gap-3">
        <Pointer aria-hidden className="size-9 shrink-0 text-subtle" />
        {t("riverCrossing.help.tap")}
      </p>
      {pairs.length > 0 && (
        <>
          <p className="flex items-center gap-3">
            <Captain className="size-9 shrink-0" />
            {t("riverCrossing.help.alone")}
          </p>
          <RuleStrip level={level} pairs={shownPairs} />
        </>
      )}
      {hasGuard && (
        <p className="flex items-center gap-3">
          <Shield
            aria-hidden
            className="size-9 shrink-0 fill-success text-success"
          />
          {t("riverCrossing.help.guard")}
        </p>
      )}
      {LEVELS[level].items.includes("cow") && (
        <p className="flex items-center gap-3">
          <ItemPicture kind="cow" className="h-9 shrink-0" />
          {t("riverCrossing.help.cow")}
        </p>
      )}
      {LEVELS[level].items.includes("chick") && (
        <p className="flex items-center gap-3">
          <ItemPicture kind="chick" className="size-9 shrink-0" />
          {t("riverCrossing.help.chick")}
        </p>
      )}
    </div>
  );
}
