import { useScoreText } from "@/features/game-shell/useScoreText";
import { LEVELS, minAgeOf } from "@/features/river-crossing/engine/levels";
import {
  canTwoSail,
  carrierIn,
  guardIn,
  isTradingPlaces,
  itemsStartingAcross,
  pairsIn,
} from "@/features/river-crossing/engine/logic";
import { LOOKS } from "@/features/river-crossing/scenery";
import { Flag, Pointer, Shield } from "lucide-react";
import { useTranslation } from "react-i18next";
import { FadedPicture } from "./HomeSpot";
import { Captain, ItemPicture } from "./ItemPicture";
import { DotsScene } from "./RuleExplanation";
import { RuleStrip } from "./RuleStrip";
import { RidingSparrow } from "./RidingSparrow";
import { SwapPicture } from "./SwapPicture";

/* How to play, with only the rules the current level needs. */
export function RiverCrossingHelp({ level }: { level: number }) {
  const { t } = useTranslation();
  const score = useScoreText(LEVELS[level].score);
  const pairs = pairsIn(LEVELS[level]);
  const carrier = carrierIn(LEVELS[level]);
  const guards = pairs.flatMap((pair) => guardIn(LEVELS[level], pair) ?? []);

  return (
    <div className="flex flex-col gap-3">
      {isTradingPlaces(LEVELS[level]) ? (
        <>
          <SwapPicture level={level} />
          <p className="text-center">{t("riverCrossing.help.trade")}</p>
          <p className="flex items-center gap-3">
            <span aria-hidden className="shrink-0">
              <FadedPicture
                kind={
                  LEVELS[level].items[itemsStartingAcross(LEVELS[level])[0]]
                }
                grass={LOOKS.sunny.grass}
                className="h-9 border-2"
              />
            </span>
            {t("riverCrossing.help.fadedPicture")}
          </p>
        </>
      ) : (
        <p className="flex items-center gap-3">
          <Flag aria-hidden className="size-9 shrink-0 text-destructive" />
          {t("riverCrossing.help.cross")}
        </p>
      )}
      <p className="flex items-center gap-3">
        <Pointer aria-hidden className="size-9 shrink-0 text-subtle" />
        {t("riverCrossing.help.tap")}
      </p>
      {canTwoSail(LEVELS[level]) && (
        // Only where a finger can tap, also on a laptop with a touchscreen.
        <p className="hidden items-center gap-3 any-pointer-coarse:flex">
          <span aria-hidden className="flex w-9 shrink-0 text-subtle">
            <Pointer className="size-6 shrink-0" />
            <Pointer className="-ms-3 mt-3 size-6 shrink-0" />
          </span>
          {t("riverCrossing.help.twoFingers")}
        </p>
      )}
      {(pairs.length > 0 ||
        LEVELS[level].items.includes("owl") ||
        LEVELS[level].items.includes("lion")) && (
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
      {LEVELS[level].items.includes("raccoon") && (
        <p className="flex items-center gap-3">
          <ItemPicture kind="raccoon" className="size-9 shrink-0" />
          {t("riverCrossing.help.raccoon")}
        </p>
      )}
      {(["cow", "elephant"] as const)
        .filter((kind) => LEVELS[level].items.includes(kind))
        .map((kind) => (
          <p key={kind} className="flex items-center gap-3">
            <ItemPicture kind={kind} className="h-9 shrink-0" />
            {t(`riverCrossing.help.${kind}`)}
          </p>
        ))}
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
      {LEVELS[level].items.includes("donkey") && (
        <p className="flex items-center gap-3">
          <ItemPicture kind="donkey" className="size-9 shrink-0" />
          {t("riverCrossing.help.donkey")}
        </p>
      )}
      {carrier && (
        <p className="flex items-center gap-3">
          <RidingSparrow carrier={carrier} className="h-9 shrink-0" />
          {t(`riverCrossing.rides.${carrier}`)}
        </p>
      )}
      {LEVELS[level].items.includes("owl") && (
        <p className="flex items-center gap-3">
          <ItemPicture kind="owl" className="size-9 shrink-0" />
          {t("riverCrossing.help.owl")}
        </p>
      )}
      {LEVELS[level].items.includes("lion") && (
        <p className="flex items-center gap-3">
          <ItemPicture kind="lion" className="size-9 shrink-0" />
          {t("riverCrossing.help.lion")}
        </p>
      )}
      {LEVELS[level].items.includes("lion") &&
        LEVELS[level].items.includes("elephant") && (
          <p className="flex items-center gap-3">
            <Shield
              aria-hidden
              className="size-9 shrink-0 fill-success text-success"
            />
            {t("riverCrossing.guards.elephant")}
          </p>
        )}
      <p className="flex items-center gap-3">
        <span aria-hidden className="flex w-12 shrink-0">
          <DotsScene stars={3} />
        </span>
        {t("riverCrossing.help.threeStars")}
      </p>
      <p className="self-end text-xs text-subtle">
        {t("levels.difficulty", { score })} ·{" "}
        {t("riverCrossing.age", { age: minAgeOf(LEVELS[level].score) })}
      </p>
    </div>
  );
}
