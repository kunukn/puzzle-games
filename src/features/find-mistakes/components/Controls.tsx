import { paths } from "@/app/paths";
import { MISTAKE_COUNT } from "@/features/find-mistakes/logic";
import { GameButton } from "@/features/game-shell/components/GameButton";
import { cn } from "@/utils/cn";
import { Flag, House, RotateCcw, Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

type Props = {
  found: number;
  onGiveUp: () => void;
  onNewGame: () => void;
};

/*
 * The dock while playing: a magnifier per mistake, filled once it is found,
 * so the count needs no reading; then quit, give up and new game.
 */
export function Controls({ found, onGiveUp, onNewGame }: Props) {
  const { t } = useTranslation();

  return (
    <div className="mx-auto flex max-w-lg items-center justify-between gap-2">
      <output className="flex gap-1">
        {Array.from({ length: MISTAKE_COUNT }, (_, index) => (
          <Search
            key={index}
            aria-hidden
            className={cn(
              "size-7 text-muted-foreground narrow:size-5",
              index < found &&
                "fill-success/40 text-success motion-safe:animate-pop",
            )}
          />
        ))}
        <span className="sr-only">
          {t("findMistakes.left", { count: MISTAKE_COUNT - found })}
        </span>
      </output>
      <div className="flex gap-2">
        <GameButton asChild variant="secondary" label={t("nav.home")}>
          <Link to={paths.home}>
            <House aria-hidden />
          </Link>
        </GameButton>
        <GameButton
          variant="secondary"
          label={t("findMistakes.giveUp")}
          onClick={onGiveUp}
        >
          <Flag aria-hidden />
        </GameButton>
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
