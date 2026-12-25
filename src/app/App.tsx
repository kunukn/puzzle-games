import { Direction } from "radix-ui";
import { useLayoutEffect } from "react";
import { useTranslation } from "react-i18next";
import { RouterProvider } from "react-router";
import { useSettings } from "@/features/game-shell/settings";
import { getDirection } from "@/i18n/languages";
import { router } from "./router";

export function App() {
  const { i18n } = useTranslation();
  const areAnimationsEnabled = useSettings(
    (state) => state.areAnimationsEnabled,
  );

  // Read by the motion variants in index.css; set before the first paint.
  useLayoutEffect(() => {
    document.documentElement.dataset.animations = areAnimationsEnabled
      ? "on"
      : "off";
  }, [areAnimationsEnabled]);

  /*
   * Radix reads direction from this provider, not from <html dir>: without it
   * popover alignment and keyboard navigation stay left-to-right in Arabic.
   */
  return (
    <Direction.Provider dir={getDirection(i18n.language)}>
      <RouterProvider router={router} />
    </Direction.Provider>
  );
}
