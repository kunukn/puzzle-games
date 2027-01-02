import { CAST, isTheft } from "@/features/river-crossing/engine/cast";
import { useScoreText } from "@/features/game-shell/useScoreText";
import { LEVELS, minAgeOf } from "@/features/river-crossing/engine/levels";
import {
  canTwoSail,
  isTradingPlaces,
  itemsStartingAcross,
} from "@/features/river-crossing/engine/logic";
import {
  isAboutShore,
  ruleKeyOf,
  rulesOf,
  type Rule,
} from "@/features/river-crossing/engine/rules";
import { ruleTexts } from "@/features/river-crossing/ruleTexts";
import { LOOKS } from "@/features/river-crossing/scenery";
import { Pointer, Shield } from "lucide-react";
import { Fragment } from "react";
import { useTranslation } from "react-i18next";
import { Captain } from "./Captain";
import { GoalPicture } from "./GoalPicture";
import { FadedPicture } from "./HomeSpot";
import { ItemPicture } from "./ItemPicture";
import { DotsScene } from "./RuleExplanation";
import { Pouched } from "./Pouched";
import { RuleStrip } from "./RuleStrip";
import { RidingSparrow } from "./RidingSparrow";
import { SwapPicture } from "./SwapPicture";

/* How to play, with only the rules the current level needs. */
export function RiverCrossingHelp({ level }: { level: number }) {
  const { t } = useTranslation();
  const score = useScoreText(LEVELS[level].score);
  const rules = rulesOf(LEVELS[level]);
  const pairs = rules.filter((rule) => rule.type === "pair");
  const fadedKind = LEVELS[level].items[itemsStartingAcross(LEVELS[level])[0]];

  return (
    <div className="flex flex-col gap-3">
      {isTradingPlaces(LEVELS[level]) ? (
        <>
          <SwapPicture level={level} />
          <p className="text-center">{t("riverCrossing.help.trade")}</p>
          <p className="flex items-center gap-3">
            {/* With a width of its own: Safari doesn't take it from the picture. */}
            <span
              aria-hidden
              className="h-[1em] shrink-0 text-4xl leading-none"
              style={{ width: `${CAST[fadedKind].seats}em` }}
            >
              <FadedPicture
                kind={fadedKind}
                grass={LOOKS.sunny.grass}
                className="size-full border-2"
              />
            </span>
            {t("riverCrossing.help.fadedPicture")}
          </p>
        </>
      ) : (
        <p className="flex items-center gap-3">
          <GoalPicture className="size-9 shrink-0" />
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
      {rules.some(isAboutShore) && (
        <>
          <p className="flex items-center gap-3">
            <Captain className="size-9 shrink-0" />
            {t("riverCrossing.help.alone")}
          </p>
          <RuleStrip level={level} />
        </>
      )}
      {pairs.map(
        ({ pair, guard }) =>
          guard && (
            <Guarded key={pair.key}>
              {t(`riverCrossing.guards.${guard}`)}
            </Guarded>
          ),
      )}
      {pairs.some(({ pair }) => isTheft(pair)) && (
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
      {rules.map((rule) => {
        // The strip has shown the pairs, and above is who keeps them apart.
        if (rule.type === "pair") return null;

        const [text, ...exceptions] = ruleTexts(t, rule);

        return (
          <Fragment key={ruleKeyOf(rule)}>
            <p className="flex items-center gap-3">
              <RulePicture rule={rule} />
              {text}
            </p>
            {exceptions.map((exception) => (
              <Guarded key={exception}>{exception}</Guarded>
            ))}
          </Fragment>
        );
      })}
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

/* Who a rule that isn't about a pair belongs to. */
function RulePicture({ rule }: { rule: Exclude<Rule, { type: "pair" }> }) {
  if (rule.type === "rides") {
    return <RidingSparrow carrier={rule.carrier} className="h-9 shrink-0" />;
  }
  if (rule.type === "hides") {
    return (
      <Pouched
        hider={rule.kind}
        hidden={rule.small[0]}
        className="size-9 shrink-0"
      />
    );
  }

  return <ItemPicture kind={rule.kind} className="size-9 shrink-0" />;
}

/* Who keeps a rule from being broken. */
function Guarded({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-3">
      <Shield
        aria-hidden
        className="size-9 shrink-0 fill-success text-success"
      />
      {children}
    </p>
  );
}
