import type { Mark } from "@/features/find-mistakes/progress";
import { cn } from "@/utils/cn";
import { Check, Star } from "lucide-react";

type Props = { mark: Mark; className?: string };

/*
 * What a level earned: a star, a tick, or the outline of the star to win.
 * Decorative: whoever shows it says the same in words.
 */
export function LevelMark({ mark, className }: Props) {
  if (mark === "tick") {
    return (
      <Check aria-hidden className={cn("stroke-4 text-success", className)} />
    );
  }

  return (
    <Star
      aria-hidden
      className={cn(
        mark === "star" ? "fill-current text-warning" : "text-faint",
        className,
      )}
    />
  );
}
