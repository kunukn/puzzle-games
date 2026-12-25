import { GameStageTag } from "@/features/game-shell/components/GameStageTag";
import type { Game } from "@/features/landing/games";
import { Play } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

/*
 * Picture first, then the name: most players can't read yet, so the picture
 * says which game it is. The whole card is one link, a big tap target.
 */
export function GameCard({ game }: { game: Game }) {
  const { t } = useTranslation();
  const { Picture } = game;

  return (
    <Link
      to={game.path}
      className="group block rounded-3xl border-2 border-border bg-card p-3 shadow-sm transition [-webkit-tap-highlight-color:transparent] hover:border-ring focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] active:border-ring"
    >
      <Picture className="aspect-square w-full" />
      <span className="mt-3 flex items-center justify-between gap-3 ps-1">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-xl font-bold text-heading">
            {t(`games.${game.key}.name`)}
          </span>
          {game.stage && <GameStageTag stage={game.stage} />}
        </span>
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-success text-card transition group-hover:scale-110">
          <Play aria-hidden className="size-5 fill-current rtl:-scale-x-100" />
        </span>
      </span>
    </Link>
  );
}
