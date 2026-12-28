import { GameButton } from "@/features/game-shell/components/GameButton";
import { HomeButton } from "@/features/game-shell/components/HomeButton";
import { LEVELS, starsFor } from "@/features/river-crossing/logic";
import {
  winOf,
  type RiverCrossingContext,
} from "@/features/river-crossing/machine";
import { cn } from "@/utils/cn";
import { ArrowRight, RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";
import { LevelStars } from "./LevelStars";
import { PlayTime } from "./PlayTime";

/* The rule behind a loss that isn't about a pair. */
const RULE_BROKEN = { crowd: "owl", scare: "lion" } as const;

type Props = {
  context: RiverCrossingContext;
  onRestart: () => void;
  onNextLevel: () => void;
};

/*
 * The dock once a level ends, as tall as the controls it replaces, so the
 * scene stays in view: stars, the time and the way on, or what went wrong and a retry,
 * and the way home. A sentence may take two lines within that height.
 */
export function LevelResult({ context, onRestart, onNextLevel }: Props) {
  const { t } = useTranslation();
  const { level, loss, playedMs } = context;
  const hasNextLevel = level + 1 < LEVELS.length;

  return (
    <div className="mx-auto flex min-h-16 max-w-lg items-center justify-between gap-2">
      <output className={cn("flex flex-col", loss && "gap-1")}>
        <span className="text-xl leading-5 font-bold text-heading">
          {t(loss ? "result.lost" : "result.won")}
        </span>
        {loss ? (
          <span className="leading-5 text-subtle">
            {loss.type === "pair"
              ? t(`riverCrossing.eats.${loss.pair.key}`)
              : t(`riverCrossing.help.${RULE_BROKEN[loss.type]}`)}
          </span>
        ) : (
          <LevelStars
            stars={starsFor(level, winOf(context))}
            className="gap-1 motion-safe:animate-pop"
            starClassName="size-7"
          />
        )}
        {!loss && playedMs !== null && <PlayTime ms={playedMs} />}
      </output>
      <div className="flex shrink-0 items-center gap-2">
        <HomeButton />
        <GameButton
          variant={loss || !hasNextLevel ? "main" : "secondary"}
          label={t("result.playAgain")}
          onClick={onRestart}
        >
          <RotateCcw aria-hidden />
        </GameButton>
        {!loss && hasNextLevel && (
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
