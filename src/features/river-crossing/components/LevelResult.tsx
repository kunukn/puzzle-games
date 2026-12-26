import { GameButton } from "@/features/game-shell/components/GameButton";
import { HomeButton } from "@/features/game-shell/components/HomeButton";
import { LEVELS, starsFor } from "@/features/river-crossing/logic";
import {
  winOf,
  type RiverCrossingContext,
} from "@/features/river-crossing/machine";
import { ArrowRight, RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";
import { LevelStars } from "./LevelStars";

type Props = {
  context: RiverCrossingContext;
  onRestart: () => void;
  onNextLevel: () => void;
};

/*
 * The dock once a level ends, as tall as the controls it replaces, so the
 * scene stays in view: stars and the way on, or who ate whom and a retry,
 * and the way home. A sentence may take two lines within that height.
 */
export function LevelResult({ context, onRestart, onNextLevel }: Props) {
  const { t } = useTranslation();
  const { level, eaten } = context;
  const hasNextLevel = level + 1 < LEVELS.length;

  return (
    <div className="mx-auto flex min-h-16 max-w-lg items-center justify-between gap-2">
      <output className="flex flex-col gap-1">
        <span className="text-xl leading-5 font-bold text-heading">
          {t(eaten ? "result.lost" : "result.won")}
        </span>
        {eaten ? (
          <span className="leading-5 text-subtle">
            {t(`riverCrossing.eats.${eaten.pair.key}`)}
          </span>
        ) : (
          <LevelStars
            stars={starsFor(level, winOf(context))}
            className="gap-1 motion-safe:animate-pop"
            starClassName="size-8"
          />
        )}
      </output>
      <div className="flex shrink-0 items-center gap-2">
        <HomeButton />
        <GameButton
          variant={eaten || !hasNextLevel ? "main" : "secondary"}
          label={t("result.playAgain")}
          onClick={onRestart}
        >
          <RotateCcw aria-hidden />
        </GameButton>
        {!eaten && hasNextLevel && (
          <GameButton
            variant="main"
            label={t("riverCrossing.nextLevel")}
            onClick={onNextLevel}
          >
            <ArrowRight aria-hidden className="stroke-3 rtl:-scale-x-100" />
          </GameButton>
        )}
      </div>
    </div>
  );
}
