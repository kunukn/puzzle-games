import { MAX_STARS } from "@/features/river-crossing/engine/logic";
import { cn } from "@/utils/cn";
import { Star } from "lucide-react";
import { useTranslation } from "react-i18next";

type Props = { stars: number; className?: string; starClassName: string };

/* Earned stars filled, the rest as outlines. */
export function LevelStars({ stars, className, starClassName }: Props) {
  const { t } = useTranslation();

  return (
    <span className={cn("flex items-center", className)}>
      {Array.from({ length: MAX_STARS }, (_, index) => (
        <Star
          key={index}
          aria-hidden
          className={cn(
            starClassName,
            index < stars ? "fill-current text-warning" : "text-faint",
          )}
        />
      ))}
      <span className="sr-only">{t("difficulty.stars", { count: stars })}</span>
    </span>
  );
}
