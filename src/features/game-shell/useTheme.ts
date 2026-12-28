import { useLayoutEffect } from "react";
import { useSettings, type Theme } from "./settings";

/*
 * Applies the Appearance choice to the whole app: index.css reads it from
 * <html>. The script in index.html does the same before the first paint.
 */
export function useTheme() {
  const theme = useSettings((state) => state.theme);

  useLayoutEffect(() => {
    const { dataset } = document.documentElement;
    if (theme === "device") delete dataset.theme;
    else dataset.theme = theme;

    syncThemeColor(theme);
  }, [theme]);
}

/* The browser's bars: index.html has a colour for light and one for dark. */
function syncThemeColor(theme: Theme) {
  for (const scheme of ["light", "dark"] as const) {
    const meta = document.querySelector<HTMLMetaElement>(
      `#theme-color-${scheme}`,
    );
    if (!meta) continue;

    if (theme === "device") meta.media = `(prefers-color-scheme: ${scheme})`;
    else meta.media = theme === scheme ? "all" : "not all";
  }
}
