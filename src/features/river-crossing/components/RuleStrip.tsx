import { Popover, PopoverTrigger } from "@/components/ui/popover";
import { HelpPopoverContent } from "@/features/game-shell/components/HelpButton";
import {
  CAST,
  isQuarrel,
  isTheft,
} from "@/features/river-crossing/engine/cast";
import { LEVELS } from "@/features/river-crossing/engine/levels";
import type { Loss } from "@/features/river-crossing/engine/logic";
import {
  isBrokenBy,
  ruleKeyOf,
  rulesOf,
  type Rule,
} from "@/features/river-crossing/engine/rules";
import { ruleTexts } from "@/features/river-crossing/ruleTexts";
import { cn } from "@/utils/cn";
import { ArrowRight, Ban, Heart, PawPrint, Shield } from "lucide-react";
import { Fragment, type ReactElement, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { CornSeat } from "./CornSeat";
import { FlightArrow } from "./FlightArrow";
import { ItemPicture } from "./ItemPicture";
import { RuleExplanation } from "./RuleExplanation";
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
 * the elephant that calms it is its guard. The kangaroo guards the small ones on
 * the level in the same way; that only one of them fits is told by a tap on it.
 * Beside whoever sends it, the budgie has an arrow over the water, and no
 * triangle, as nothing goes wrong.
 *
 * Every level's signs fit one line at 360px, or the second would push the dock
 * out of view (Scene.tsx counts on it). Four signs, the most on any level, only
 * just do; with a guard or an elephant among them the pictures shrink below
 * 390px, and with a lion and its elephant, or a raccoon, some more, and sooner.
 * A raccoon and a guard need that with three signs too.
 */
export function RuleStrip({ level, loss = null, isTappable = false }: Props) {
  const { t } = useTranslation();
  const rules = rulesOf(LEVELS[level]);
  const pairs = rules.filter((rule) => rule.type === "pair");
  const hasThief = pairs.some(({ pair }) => isTheft(pair));
  // The signs of the kangaroo and the budgie are as long as one with a guard.
  const hasGuard =
    pairs.some(({ guard }) => guard) ||
    rules.some(({ type }) => type === "hides" || type === "fliesAcross");
  const hasCalmer = rules.some((rule) => rule.type === "scare" && rule.calmer);
  const isCrowded =
    (hasThief && hasGuard) ||
    (rules.length >= 4 &&
      (hasThief ||
        hasGuard ||
        pairs.some(({ pair }) => CAST[pair.prey].seats > 1)));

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
      {rules.map((rule, index) => (
        <Fragment key={ruleKeyOf(rule)}>
          {/* Signs are 4px apart, and up to 8px where the line has room. */}
          {index > 0 && <li aria-hidden className="max-w-1 grow" />}
          <Sign
            text={ruleTexts(t, rule).join(". ")}
            isLit={loss !== null && isBrokenBy(rule, loss)}
            explanation={isTappable && <RuleExplanation rule={rule} />}
          >
            <SignPicture rule={rule} />
          </Sign>
        </Fragment>
      ))}
    </ul>
  );
}

function SignPicture({ rule }: { rule: Rule }): ReactElement {
  switch (rule.type) {
    case "pair": {
      const { pair, guard } = rule;

      return (
        <>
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
            marking={isQuarrel(pair) ? 1 : undefined}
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
        </>
      );
    }
    case "needsCompany":
      return (
        <>
          <ItemPicture kind={rule.kind} className="size-(--picture)" />
          <Heart
            aria-hidden
            className="mx-0.5 size-4 fill-current text-pink-500"
          />
          <span
            aria-hidden
            className="size-[calc(var(--picture)-0.25rem)] rounded-full border-2 border-dashed border-subtle"
          />
        </>
      );
    case "shunsCompany":
      return (
        <>
          <ItemPicture kind={rule.kind} className="size-(--picture)" />
          <span
            aria-hidden
            className="relative grid size-(--picture) place-items-center"
          >
            {/* Upright, so the bar leaves the pad and most toes in sight. */}
            <PawPrint className="size-2/3 -rotate-45 fill-current stroke-1" />
            <Ban className="absolute inset-0 size-full stroke-2 text-destructive" />
          </span>
        </>
      );
    case "needsFood":
      return (
        <>
          <ItemPicture kind={rule.kind} className="size-(--picture)" />
          <Heart
            aria-hidden
            className="mx-0.5 size-4 fill-current text-pink-500"
          />
          <CornSeat className="size-[calc(var(--picture)-0.25rem)] border-2 border-subtle" />
        </>
      );
    case "rides":
      return (
        <RidingSparrow
          carrier={rule.carrier}
          className="h-(--picture) shrink-0"
        />
      );
    case "hides":
      return (
        <>
          {rule.small.map((kind) => (
            <ItemPicture key={kind} kind={kind} className="size-(--picture)" />
          ))}
          <Shield
            aria-hidden
            className="size-3.5 shrink-0 fill-success text-success"
          />
          <ItemPicture kind={rule.kind} className="size-(--picture)" />
        </>
      );
    case "fliesAcross":
      return (
        <>
          {rule.senders.map((kind) => (
            <ItemPicture key={kind} kind={kind} className="size-(--picture)" />
          ))}
          <ItemPicture kind={rule.kind} className="ms-1 size-(--picture)" />
          <FlightArrow className="mx-0.5 size-[calc(var(--picture)-0.25rem)] shrink-0 rtl:-scale-x-100" />
        </>
      );
    case "crowd":
      return (
        <>
          <TwoPaws className="size-(--picture)" />
          <span
            aria-hidden
            className="flex flex-col items-center text-destructive"
          >
            <WarningSign className="size-4" />
            <ArrowRight className="-my-px size-3.5 stroke-3 text-muted-foreground opacity-70 rtl:-scale-x-100" />
          </span>
          <ItemPicture
            kind={rule.kind}
            lossRole="warns"
            className="size-(--picture)"
          />
        </>
      );
    case "scare":
      return (
        <>
          <ItemPicture
            kind={rule.kind}
            lossRole="warns"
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
          {rule.calmer && (
            <>
              <Shield
                aria-hidden
                className="size-3.5 shrink-0 fill-success text-success"
              />
              {/* Only its head: all of it is too wide for four signs. */}
              <ItemPicture
                kind={rule.calmer}
                viewBox="64 0 64 64"
                className="size-(--picture) shrink-0 rounded-full"
              />
            </>
          )}
        </>
      );
  }
}

type SignProps = {
  /* The rule in words, for the tooltip and screen readers. */
  text: string;
  isLit: boolean;
  /* What a tap opens. Without it, the sign is only a picture. */
  explanation: ReactNode;
  children: ReactNode;
};

function Sign({ text, isLit, explanation, children }: SignProps) {
  const className = cn(
    "flex min-h-9 items-center rounded-full bg-card p-1 max-[406px]:px-0.5",
    isLit && "ring-3 ring-destructive motion-safe:animate-pop",
  );

  if (!explanation) {
    return (
      <li title={text} className={className}>
        {children}
        <span className="sr-only">{text}</span>
      </li>
    );
  }

  return (
    <li>
      <Popover>
        <PopoverTrigger
          title={text}
          aria-label={text}
          className={cn(
            className,
            // 44px high to tap, without making the strip taller.
            "relative shadow-sm transition [-webkit-tap-highlight-color:transparent] after:absolute after:inset-x-0 after:-inset-y-1 hover:shadow-md focus-visible:outline-3 focus-visible:outline-ring active:scale-95",
            !isLit && "data-open:ring-3 data-open:ring-ring",
          )}
        >
          {children}
        </PopoverTrigger>
        <HelpPopoverContent aria-label={text} sideOffset={8}>
          {explanation}
        </HelpPopoverContent>
      </Popover>
    </li>
  );
}
