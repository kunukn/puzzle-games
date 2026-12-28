import type { Mark } from "@/features/find-mistakes/progress";
import { cn } from "@/utils/cn";
import { Check, Star } from "lucide-react";

type Props = { mark: Mark; className?: string; iconClassName: string };

/*
 * What a level earned: a star, or its outline while it is still to be won,
 * with a tick beside it once the level is (0012). Decorative: whoever shows it
 * says the same in words.
 */
export function LevelMark({ mark, className, iconClassName }: Props) {
  return (
    <span aria-hidden className={cn("flex items-center", className)}>
      {mark === "tick" && (
        <Check className={cn("stroke-4 text-success", iconClassName)} />
      )}
      <Star
        className={cn(
          mark === "star" ? "fill-current text-warning" : "text-faint",
          iconClassName,
        )}
      />
    </span>
  );
}
