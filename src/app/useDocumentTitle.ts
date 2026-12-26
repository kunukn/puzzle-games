import { GAMES } from "@/features/landing/games";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { matchPath, useLocation } from "react-router";

/* Developer-only marker, so a localhost tab stands apart from the live site; not translated. */
const LOCAL_HOSTNAMES = new Set(["localhost", "127.0.0.1", "[::1]"]);
const titlePrefix = LOCAL_HOSTNAMES.has(location.hostname) ? "(local) " : "";

/*
 * The tab's title: the game's name on its page, else what the app is. Search
 * engines run the app, so in English it must match the page's title in seo.ts.
 *
 * Not React's <title>: index.html already has one, and the first one wins.
 */
export function useDocumentTitle() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const game = GAMES.find(({ path }) => matchPath(path, pathname));
  const title = game
    ? `${t(`games.${game.key}.name`)} — ${t("app.title")}`
    : t("app.documentTitle");

  useEffect(() => {
    document.title = titlePrefix + title;
  }, [title]);
}
