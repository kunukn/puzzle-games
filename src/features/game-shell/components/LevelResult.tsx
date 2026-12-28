import { cn } from "@/utils/cn";
import { ArrowRight, RotateCcw } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { GameButton } from "./GameButton";
import { HomeButton } from "./HomeButton";

type Props = {
  isWon: boolean;
  hasNextLevel: boolean;
  /* Under "You won!" or "Oh no!": what was earned, or what went wrong. */
  children?: ReactNode;
  onRestart: () => void;
  onNextLevel: () => void;
};

/*
 * The dock once a numbered level ends, as tall as the controls it replaces, so
 * the board stays in view: how it went and the way on, or a retry, and the way
 * home. A sentence may take two lines within that height.
 */
export function LevelResult({
  isWon,
  hasNextLevel,
  children,
  onRestart,
  onNextLevel,
}: Props) {
  const { t } = useTranslation();
  const canGoOn = isWon && hasNextLevel;

  return (
    <div className="mx-auto flex min-h-16 max-w-lg items-center justify-between gap-2">
      <output className={cn("flex flex-col", !isWon && "gap-1")}>
        <span className="text-xl leading-5 font-bold text-heading">
          {t(isWon ? "result.won" : "result.lost")}
        </span>
        {children}
      </output>
      <div className="flex shrink-0 items-center gap-2">
        <HomeButton />
        <GameButton
          variant={canGoOn ? "secondary" : "main"}
          label={t("result.playAgain")}
          onClick={onRestart}
        >
          <RotateCcw aria-hidden />
        </GameButton>
        {canGoOn && (
          <GameButton
            variant="main"
            label={t("levels.nextLevel")}
            onClick={onNextLevel}
          >
            <ArrowRight aria-hidden className="stroke-3 rtl:-scale-x-100" />
          </GameButton>
        )}
      </div>
    </div>
  );
}
