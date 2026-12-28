import { MISTAKE_COUNT } from "@/features/find-mistakes/logic";
import { GameButton } from "@/features/game-shell/components/GameButton";
import { HomeButton } from "@/features/game-shell/components/HomeButton";
import { cn } from "@/utils/cn";
import { Flag, RotateCcw, Search } from "lucide-react";
import { useTranslation } from "react-i18next";

type Props = {
  found: number;
  onGiveUp: () => void;
  onNewGame: () => void;
};

/*
 * The dock while playing: a magnifier per mistake, filled once it is found,
 * so the count needs no reading; then give up, quit and new game. As tall as the
 * result that replaces it, so the screens stay put.
 */
export function Controls({ found, onGiveUp, onNewGame }: Props) {
  const { t } = useTranslation();

  return (
    <div className="mx-auto flex min-h-16 max-w-lg items-center justify-between gap-2">
      <output className="flex gap-1">
        {Array.from({ length: MISTAKE_COUNT }, (_, index) => (
          <Search
            key={index}
            aria-hidden
            className={cn(
              "size-6 text-muted-foreground narrow:size-5",
              index < found &&
                "fill-success/40 text-success motion-safe:animate-pop",
            )}
          />
        ))}
        <span className="sr-only">
          {t("findMistakes.left", { count: MISTAKE_COUNT - found })}
        </span>
      </output>
      <div className="flex shrink-0 gap-2">
        <GameButton
          variant="secondary"
          label={t("findMistakes.giveUp")}
          onClick={onGiveUp}
        >
          <Flag aria-hidden />
        </GameButton>
        <HomeButton />
        <GameButton
          variant="secondary"
          label={t("findMistakes.newGame")}
          onClick={onNewGame}
        >
          <RotateCcw aria-hidden />
        </GameButton>
      </div>
    </div>
  );
}
