import { SettingsSheet } from "@/components/layout/SettingsSheet";
import { deleteAllProgress } from "@/features/game-shell/deleteAllProgress";
import { GameCard } from "@/features/landing/components/GameCard";
import { GAMES } from "@/features/landing/games";
import { Puzzle } from "lucide-react";
import { useTranslation } from "react-i18next";

const listedGames = GAMES.filter((game) => game.isListed);

/*
 * Columns between 15rem and 18rem, centred: one card on a phone, more side by
 * side as the screen widens, and a lone card never stretches across a desktop.
 */
export function Landing() {
  const { t } = useTranslation();

  return (
    <>
      {/* Side columns of equal width keep the logo centred; settings at the end. */}
      <header className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 pb-3 short:pb-1.5">
        <div className="col-start-2 flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-warning text-card">
            <Puzzle aria-hidden className="size-7" />
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight text-heading">
            {t("app.title")}
          </h1>
        </div>
        <div className="justify-self-end">
          <SettingsSheet
            onDeleteProgress={deleteAllProgress}
            deleteQuestion={t("common.deleteProgress.questionAllGames")}
          />
        </div>
      </header>
      <section aria-label={t("home.gamesLabel")} className="py-4">
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),18rem))] justify-center gap-5">
          {listedGames.map((game) => (
            <li key={game.key}>
              <GameCard game={game} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
