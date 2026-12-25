import { GameCard } from "@/features/landing/components/GameCard";
import { GAMES } from "@/features/landing/games";
import { useTranslation } from "react-i18next";

const listedGames = GAMES.filter((game) => game.isListed);

/*
 * Columns between 15rem and 18rem, centred: one card on a phone, more side by
 * side as the screen widens, and a lone card never stretches across a desktop.
 */
export function Landing() {
  const { t } = useTranslation();

  return (
    <section aria-label={t("home.gamesLabel")} className="py-4">
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),18rem))] justify-center gap-5">
        {listedGames.map((game) => (
          <li key={game.key}>
            <GameCard game={game} />
          </li>
        ))}
      </ul>
    </section>
  );
}
