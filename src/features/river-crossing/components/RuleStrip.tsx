import { Popover, PopoverTrigger } from "@/components/ui/popover";
import { HelpPopoverContent } from "@/features/game-shell/components/HelpButton";
import {
  isQuarrel,
  isTheft,
  CAST,
} from "@/features/river-crossing/engine/cast";
import { LEVELS } from "@/features/river-crossing/engine/levels";
import {
  carrierOnLevel,
  guardOnLevel,
  pairsOnLevel,
  type Loss,
} from "@/features/river-crossing/engine/logic";
import { cn } from "@/utils/cn";
import { ArrowRight, Ban, Heart, PawPrint, Shield } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { CornSeat } from "./CornSeat";
import { ItemPicture } from "./ItemPicture";
import {
  ChickExplanation,
  DonkeyExplanation,
  LionExplanation,
  OwlExplanation,
  PairExplanation,
  SkunkExplanation,
  SparrowExplanation,
} from "./RuleExplanation";
import { RidingSparrow } from "./RidingSparrow";
import { TwoPaws } from "./TwoPaws";
import { WarningSign } from "./WarningSign";

type Props = {
  level: number;
  /* Its sign is lit up. */
  loss?: Loss | null;
  /* A tap on a sign explains it. */
  isTappable?: boolean;
};

/*
 * Who eats or chases whom, as pictures: the rules, always in sight, without
 * reading. A guard joins its pair behind a green shield, a paw where any other
 * animal will do, as for the raccoon, and two who quarrel
 * face each other, without an arrow. The boat's own rules
 * come last, as they look in the boat: a heart and an empty seat for the chick,
 * who needs company, the same with corn in the seat for the donkey, and a
 * crossed-out paw for the skunk, who sails with no other animal. The sparrow stands on whoever carries it, where it needs no seat. The owl, who flies off when two others stay with it, has two
 * paws and the warning triangle. The lion scares any other animal, one paw, and
 * the elephant that calms it is its guard.
 *
 * Every level's signs fit one line at 360px, or the second would push the dock
 * out of view (Scene.tsx counts on it). Four signs, the most on any level, only
 * just do; with a guard or an elephant among them the pictures shrink below
 * 390px, and with a lion and its elephant, or a raccoon, some more, and sooner.
 * A raccoon and a guard need that with three signs too.
 */
export function RuleStrip({ level, loss, isTappable = false }: Props) {
  const { t } = useTranslation();
  const pairs = pairsOnLevel(level);
  const hasChick = LEVELS[level].items.includes("chick");
  const hasSkunk = LEVELS[level].items.includes("skunk");
  const hasDonkey = LEVELS[level].items.includes("donkey");
  const carrier = carrierOnLevel(level);
  const hasOwl = LEVELS[level].items.includes("owl");
  const hasLion = LEVELS[level].items.includes("lion");
  const hasCalmer = hasLion && LEVELS[level].items.includes("elephant");
  const signCount =
    pairs.length +
    [hasChick, hasSkunk, hasDonkey, carrier, hasOwl, hasLion].filter(Boolean)
      .length;
  const hasThief = pairs.some(isTheft);
  const hasGuard = pairs.some((pair) => guardOnLevel(level, pair));
  const isCrowded =
    (hasThief && hasGuard) ||
    (signCount >= 4 &&
      (hasThief || hasGuard || pairs.some(({ prey }) => CAST[prey].seats > 1)));

  return (
    <ul
      className={cn(
        "flex w-full flex-wrap justify-center gap-x-0.5 gap-y-1 [--picture:1.75rem]",
        isCrowded &&
          (hasCalmer || hasThief
            ? "max-[429px]:[--picture:1.5rem] max-[389px]:[--picture:1.375rem]"
            : "max-[389px]:[--picture:1.5rem]"),
      )}
    >
      {pairs.map((pair, index) => {
        const guard = guardOnLevel(level, pair);
        const rule = [
          t(`riverCrossing.eats.${pair.key}`),
          ...(guard ? [t(`riverCrossing.guards.${guard}`)] : []),
          ...(isTheft(pair) ? [t("riverCrossing.help.raccoon")] : []),
        ].join(". ");

        return (
          <Fragment key={pair.key}>
            {/* Signs are 4px apart, and up to 8px where the line has room. */}
            {index > 0 && <li aria-hidden className="max-w-1 grow" />}
            <Sign
              rule={rule}
              isLit={loss?.type === "pair" && pair === loss.pair}
              explanation={
                isTappable && <PairExplanation level={level} pair={pair} />
              }
            >
              <ItemPicture
                kind={pair.eater}
                isTempted
                className={cn(
                  "size-(--picture)",
                  isQuarrel(pair) && "ltr:-scale-x-100",
                )}
              />
              <span
                aria-hidden
                className="flex flex-col items-center text-destructive"
              >
                <WarningSign className="size-4" />
                {/*
                 * Grey, so the red reason stands out. Pulled into its own
                 * blank margin, to keep the sign low.
                 */}
                {!isQuarrel(pair) && (
                  <ArrowRight className="-my-px size-3.5 stroke-3 text-muted-foreground opacity-70 rtl:-scale-x-100" />
                )}
              </span>
              <ItemPicture
                kind={pair.prey}
                marking={isQuarrel(pair) ? 1 : 0}
                // Only a height, as the elephant is twice as wide.
                className={cn(
                  "h-(--picture) shrink-0",
                  isQuarrel(pair) && "rtl:-scale-x-100",
                )}
              />
              {guard && (
                <>
                  <Shield
                    aria-hidden
                    className="size-3.5 shrink-0 fill-success text-success"
                  />
                  <ItemPicture kind={guard} className="size-(--picture)" />
                </>
              )}
              {isTheft(pair) && (
                <>
                  <Shield
                    aria-hidden
                    className="size-3.5 shrink-0 fill-success text-success"
                  />
                  <PawPrint
                    aria-hidden
                    className="mx-0.5 size-[calc(var(--picture)-0.5rem)] shrink-0 fill-current stroke-1"
                  />
                </>
              )}
            </Sign>
          </Fragment>
        );
      })}
      {hasChick && (
        <>
          {pairs.length > 0 && <li aria-hidden className="max-w-1 grow" />}
          <Sign
            rule={t("riverCrossing.help.chick")}
            explanation={isTappable && <ChickExplanation />}
          >
            <ItemPicture kind="chick" className="size-(--picture)" />
            <Heart
              aria-hidden
              className="mx-0.5 size-4 fill-current text-pink-500"
            />
            <span
              aria-hidden
              className="size-[calc(var(--picture)-0.25rem)] rounded-full border-2 border-dashed border-subtle"
            />
          </Sign>
        </>
      )}
      {hasSkunk && (
        <>
          {(pairs.length > 0 || hasChick) && (
            <li aria-hidden className="max-w-1 grow" />
          )}
          <Sign
            rule={t("riverCrossing.help.skunk")}
            explanation={isTappable && <SkunkExplanation />}
          >
            <ItemPicture kind="skunk" className="size-(--picture)" />
            <span
              aria-hidden
              className="relative grid size-(--picture) place-items-center"
            >
              {/* Upright, so the bar leaves the pad and most toes in sight. */}
              <PawPrint className="size-2/3 -rotate-45 fill-current stroke-1" />
              <Ban className="absolute inset-0 size-full stroke-2 text-destructive" />
            </span>
          </Sign>
        </>
      )}
      {hasDonkey && (
        <>
          {signCount > 1 && <li aria-hidden className="max-w-1 grow" />}
          <Sign
            rule={t("riverCrossing.help.donkey")}
            explanation={isTappable && <DonkeyExplanation />}
          >
            <ItemPicture kind="donkey" className="size-(--picture)" />
            <Heart
              aria-hidden
              className="mx-0.5 size-4 fill-current text-pink-500"
            />
            <CornSeat className="size-[calc(var(--picture)-0.25rem)] border-2 border-subtle" />
          </Sign>
        </>
      )}
      {carrier && (
        <>
          {signCount > 1 && <li aria-hidden className="max-w-1 grow" />}
          <Sign
            rule={t(`riverCrossing.rides.${carrier}`)}
            explanation={isTappable && <SparrowExplanation carrier={carrier} />}
          >
            <RidingSparrow
              carrier={carrier}
              className="h-(--picture) shrink-0"
            />
          </Sign>
        </>
      )}
      {hasOwl && (
        <>
          {signCount > 1 && <li aria-hidden className="max-w-1 grow" />}
          <Sign
            rule={t("riverCrossing.help.owl")}
            isLit={loss?.type === "crowd"}
            explanation={isTappable && <OwlExplanation />}
          >
            <TwoPaws className="size-(--picture)" />
            <span
              aria-hidden
              className="flex flex-col items-center text-destructive"
            >
              <WarningSign className="size-4" />
              <ArrowRight className="-my-px size-3.5 stroke-3 text-muted-foreground opacity-70 rtl:-scale-x-100" />
            </span>
            <ItemPicture kind="owl" owl="awake" className="size-(--picture)" />
          </Sign>
        </>
      )}
      {hasLion && (
        <>
          {signCount > 1 && <li aria-hidden className="max-w-1 grow" />}
          <Sign
            rule={[
              t("riverCrossing.help.lion"),
              ...(hasCalmer ? [t("riverCrossing.guards.elephant")] : []),
            ].join(". ")}
            isLit={loss?.type === "scare"}
            explanation={isTappable && <LionExplanation level={level} />}
          >
            <ItemPicture
              kind="lion"
              lion="roaring"
              className="size-(--picture)"
            />
            <span
              aria-hidden
              className="flex flex-col items-center text-destructive"
            >
              <WarningSign className="size-4" />
              <ArrowRight className="-my-px size-3.5 stroke-3 text-muted-foreground opacity-70 rtl:-scale-x-100" />
            </span>
            <PawPrint
              aria-hidden
              className="mx-0.5 size-[calc(var(--picture)-0.5rem)] shrink-0 fill-current stroke-1"
            />
            {hasCalmer && (
              <>
                <Shield
                  aria-hidden
                  className="size-3.5 shrink-0 fill-success text-success"
                />
                {/* Only its head: all of it is too wide for four signs. */}
                <ItemPicture
                  kind="elephant"
                  viewBox="64 0 64 64"
                  className="size-(--picture) shrink-0 rounded-full"
                />
              </>
            )}
          </Sign>
        </>
      )}
    </ul>
  );
}

type SignProps = {
  /* The rule in words, for the tooltip and screen readers. */
  rule: string;
  isLit?: boolean;
  /* What a tap opens. Without it, the sign is only a picture. */
  explanation: ReactNode;
  children: ReactNode;
};

function Sign({ rule, isLit = false, explanation, children }: SignProps) {
  const className = cn(
    "flex min-h-9 items-center rounded-full bg-card p-1 max-[406px]:px-0.5",
    isLit && "ring-3 ring-destructive motion-safe:animate-pop",
  );

  if (!explanation) {
    return (
      <li title={rule} className={className}>
        {children}
        <span className="sr-only">{rule}</span>
      </li>
    );
  }

  return (
    <li>
      <Popover>
        <PopoverTrigger
          title={rule}
          aria-label={rule}
          className={cn(
            className,
            // 44px high to tap, without making the strip taller.
            "relative shadow-sm transition [-webkit-tap-highlight-color:transparent] after:absolute after:inset-x-0 after:-inset-y-1 hover:shadow-md focus-visible:outline-3 focus-visible:outline-ring active:scale-95",
            !isLit && "data-open:ring-3 data-open:ring-ring",
          )}
        >
          {children}
        </PopoverTrigger>
        <HelpPopoverContent aria-label={rule} sideOffset={8}>
          {explanation}
        </HelpPopoverContent>
      </Popover>
    </li>
  );
}
