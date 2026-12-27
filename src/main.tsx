import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { registerSW } from "virtual:pwa-register";
import { App } from "./app/App";
import { i18nReady } from "./i18n";
import "./index.css";

/*
 * The first render waits for the player's language, so it never paints in
 * English by mistake.
 */
void i18nReady.then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});

/*
 * Offline play (0010). A new version installs in the background and then
 * reloads the page by itself; a game in progress carries on (0009). It starts
 * after the page has loaded, so filling the cache never slows the first visit.
 */
registerSW({
  onRegisteredSW(_swUrl, registration) {
    if (!registration) return;

    // An open tab only checks for a new version on navigation, so poll.
    setInterval(() => void registration.update(), 60 * 60 * 1000);

    /*
     * Coming back to an installed iOS app is not a navigation, and its timers
     * are frozen in the background. Check then too, at most once a minute.
     */
    let lastCheck = Date.now();
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "visible") return;

      if (Date.now() - lastCheck < 60 * 1000) return;

      lastCheck = Date.now();
      void registration.update();
    });
  },
});

/* Opt in with VITE_RAINBOW_DEBUG=1 (.env.local) or `?debug_rainbow=1` in the URL. */
if (
  import.meta.env.VITE_RAINBOW_DEBUG === "1" ||
  location.href.includes("debug_rainbow=1")
) {
  void import("@/debug/debugRainbow").then(({ initDebugRainbow }) =>
    initDebugRainbow(),
  );
}
