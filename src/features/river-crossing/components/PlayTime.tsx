import { formatPlayTime } from "@/features/river-crossing/playTime";
import { cn } from "@/utils/cn";
import { useTranslation } from "react-i18next";

type Props = { ms: number; className?: string };

/* How long a win took, in tiny print: it never counts for the stars (0003). */
export function PlayTime({ ms, className }: Props) {
  const { i18n } = useTranslation();

  return (
    <span
      className={cn(
        "text-xs font-normal whitespace-nowrap text-muted-foreground tabular-nums",
        className,
      )}
    >
      <span aria-hidden>{formatPlayTime(ms, i18n.language)}</span>
      <span className="sr-only">
        {formatPlayTime(ms, i18n.language, "long")}
      </span>
    </span>
  );
}
