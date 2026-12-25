import {
  guardOnLevel,
  isChase,
  LEVELS,
  pairsOnLevel,
  type EatingPair,
} from "@/features/river-crossing/logic";
import { cn } from "@/utils/cn";
import { ArrowRight, Heart, PawPrint, Shield } from "lucide-react";
import { Fragment } from "react";
import { useTranslation } from "react-i18next";
import { ItemPicture } from "./ItemPicture";
import { WarningSign } from "./WarningSign";

type Props = {
  level: number;
  /* The pairs to show; the level's own by default. */
  pairs?: readonly EatingPair[];
  /* The pair that just lost the level, lit up. */
  litPair?: EatingPair;
};

/*
 * Who eats (warning sign) or chases (paw) whom, as pictures: the rules,
 * always in sight, without reading. The chick comes last: a heart and an empty
 * seat, as in the boat when it needs company. Sized so that four pairs, the most on any
 * level, fit one line at 360px, and at 390px with a guard, who joins its pair
 * behind a green shield; narrow screens trim the padding for it.
 */
export function RuleStrip({
  level,
  pairs = pairsOnLevel(level),
  litPair,
}: Props) {
  const { t } = useTranslation();

  return (
    <ul className="flex w-full flex-wrap justify-center gap-x-0.5 gap-y-1">
      {pairs.map((pair, index) => {
        const guard = guardOnLevel(level, pair);
        const rule = [
          t(`riverCrossing.eats.${pair.key}`),
          ...(guard ? [t("riverCrossing.help.guard")] : []),
        ].join(". ");

        return (
          <Fragment key={pair.key}>
            {/* Signs are 4px apart, and up to 8px where the line has room. */}
            {index > 0 && <li aria-hidden className="max-w-1 grow" />}
            <li
              title={rule}
              className={cn(
                "flex items-center rounded-full bg-card p-1 max-[406px]:px-0.5",
                pair === litPair &&
                  "ring-3 ring-destructive motion-safe:animate-pop",
              )}
            >
              <ItemPicture kind={pair.eater} className="size-7" />
              <span
                aria-hidden
                className="flex flex-col items-center text-destructive"
              >
                {isChase(pair) ? (
                  <PawPrint className="size-4 fill-current" />
                ) : (
                  <WarningSign className="size-4" />
                )}
                {/*
                 * Grey, so the red reason stands out. Pulled into its own
                 * blank margin, to keep the sign low.
                 */}
                <ArrowRight className="-my-px size-3.5 stroke-3 text-muted-foreground opacity-70 rtl:-scale-x-100" />
              </span>
              <ItemPicture kind={pair.prey} className="size-7" />
              {guard && (
                <>
                  <Shield
                    aria-hidden
                    className="size-3.5 shrink-0 fill-success text-success"
                  />
                  <ItemPicture kind={guard} className="size-7" />
                </>
              )}
              <span className="sr-only">{rule}</span>
            </li>
          </Fragment>
        );
      })}
      {LEVELS[level].items.includes("chick") && (
        <>
          {pairs.length > 0 && <li aria-hidden className="max-w-1 grow" />}
          <li
            title={t("riverCrossing.help.chick")}
            className="flex items-center gap-0.5 rounded-full bg-card p-1 max-[406px]:px-0.5"
          >
            <ItemPicture kind="chick" className="size-7" />
            <Heart aria-hidden className="size-4 fill-current text-pink-500" />
            <span
              aria-hidden
              className="size-6 rounded-full border-2 border-dashed border-subtle"
            />
            <span className="sr-only">{t("riverCrossing.help.chick")}</span>
          </li>
        </>
      )}
    </ul>
  );
}
