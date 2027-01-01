import { GameButton } from "@/features/game-shell/components/GameButton";
import type { Side } from "@/features/river-crossing/engine/machine";
import { cn } from "@/utils/cn";
import { ArrowDown, ArrowUp } from "lucide-react";
import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { BoatIcon } from "./BoatIcon";
import { shake } from "./shake";

type Props = {
  boatSide: Side;
  isSailing: boolean;
  /* Greyed out: the boat won't leave with these passengers. */
  isBlocked: boolean;
  /* The last tap was on it, and did nothing: the next one shakes it (0001). */
  isRefused: boolean;
  /* Nudges the button: "tap me". */
  isNudging: boolean;
  /* The light bulb says so, not the game itself (0008). */
  isHinted: boolean;
  onSail: () => void;
  /* Its place, and its font size, which is the button's height. */
  style: CSSProperties;
};

/*
 * Sends the boat off. It floats beside the boat, where children look, rather
 * than in the dock (0001). Hidden while the boat passes over it, but not
 * removed, to keep keyboard focus.
 */
export function SailButton({
  boatSide,
  isSailing,
  isBlocked,
  isRefused,
  isNudging,
  isHinted,
  onSail,
  style,
}: Props) {
  const { t } = useTranslation();
  // The way the boat goes next: up to the goal, or back down.
  const Arrow = boatSide === "start" ? ArrowUp : ArrowDown;

  return (
    <GameButton
      variant="main"
      label={t("riverCrossing.sail")}
      // Not `disabled`, which would drop keyboard focus on every trip.
      aria-disabled={isSailing || isBlocked}
      onClick={({ currentTarget }) => {
        if (isRefused) shake(currentTarget);
        onSail();
      }}
      className={cn(
        // Above the rain and the snow (z-20).
        "absolute inset-x-0 z-20 mx-auto h-[1em] w-[1.5em] touch-none ring-3 ring-white focus-visible:outline-offset-4 focus-visible:outline-sky-950",
        isSailing && "pointer-events-none opacity-0 transition-none",
        isBlocked &&
          "cursor-default bg-secondary text-subtle hover:brightness-100 active:scale-100",
        isNudging && [
          "motion-safe:animate-nudge",
          // The animals' orange ring, as a shadow: the outline is for focus.
          isHinted
            ? "shadow-[0_0_0_3px_white,0_0_0_7px_var(--color-amber-600),0_0_0_9px_white] ring-0 focus-visible:outline-offset-9"
            : "motion-reduce:outline-4 motion-reduce:outline-offset-3 motion-reduce:outline-sky-950",
        ],
      )}
      style={style}
    >
      <span className="flex items-center gap-[0.06em]">
        <BoatIcon className="size-[0.6em]" />
        <Arrow aria-hidden className="size-[0.44em] stroke-3" />
      </span>
    </GameButton>
  );
}
