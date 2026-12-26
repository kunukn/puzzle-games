import { paths } from "@/app/paths";
import { House } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { GameButton } from "./GameButton";

/*
 * The way back to the landing page. Every game's dock has one at all times,
 * also once a game ends: a game's page has no logo to tap.
 */
export function HomeButton() {
  const { t } = useTranslation();

  return (
    <GameButton asChild variant="secondary" label={t("nav.home")}>
      <Link to={paths.home}>
        <House aria-hidden />
      </Link>
    </GameButton>
  );
}
