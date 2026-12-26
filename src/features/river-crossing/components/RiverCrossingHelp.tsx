import {
  guardOnLevel,
  LEVELS,
  pairsOnLevel,
} from "@/features/river-crossing/logic";
import { getIntlLocale } from "@/i18n/languages";
import { Flag, Pointer, Shield } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Captain, ItemPicture } from "./ItemPicture";
import { DotsScene } from "./RuleExplanation";
import { RuleStrip } from "./RuleStrip";

/* How to play, with only the rules the current level needs. */
export function RiverCrossingHelp({ level }: { level: number }) {
  const { t, i18n } = useTranslation();
  const score = new Intl.NumberFormat(getIntlLocale(i18n.language), {
    minimumFractionDigits: 1,
  }).format(LEVELS[level].score);
  const pairs = pairsOnLevel(level);
  const guards = pairs.flatMap((pair) => guardOnLevel(level, pair) ?? []);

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
          <RuleStrip level={level} />
        </>
      )}
      {guards.map((guard) => (
        <p key={guard} className="flex items-center gap-3">
          <Shield
            aria-hidden
            className="size-9 shrink-0 fill-success text-success"
          />
          {t(`riverCrossing.guards.${guard}`)}
        </p>
      ))}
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
      {LEVELS[level].items.includes("skunk") && (
        <p className="flex items-center gap-3">
          <ItemPicture kind="skunk" className="size-9 shrink-0" />
          {t("riverCrossing.help.skunk")}
        </p>
      )}
      <p className="flex items-center gap-3">
        <span aria-hidden className="flex w-12 shrink-0">
          <DotsScene stars={3} />
        </span>
        {t("riverCrossing.help.threeStars")}
      </p>
      <p className="self-end text-xs text-subtle">
        {t("riverCrossing.difficulty", { score })}
      </p>
    </div>
  );
}
