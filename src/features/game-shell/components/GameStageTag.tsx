import type { GameStage } from "@/features/landing/games";
import { cn } from "@/utils/cn";
import { useTranslation } from "react-i18next";

/* Alpha is the roughest, so it gets the warning colour; beta is calmer. */
const STAGE_COLOURS: Record<GameStage, string> = {
  alpha: "bg-amber-100 text-amber-900 dark:bg-amber-900 dark:text-amber-100",
  beta: "bg-sky-100 text-sky-900 dark:bg-sky-900 dark:text-sky-100",
};

/* Marks an unfinished game, on its card and beside its name on its page. */
export function GameStageTag({ stage }: { stage: GameStage }) {
  const { t } = useTranslation();

  return (
    <span
      className={cn(
        "rounded-md px-2 py-0.5 text-sm font-bold",
        STAGE_COLOURS[stage],
      )}
    >
      {t(`stage.${stage}`)}
    </span>
  );
}
