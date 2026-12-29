import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { isTradingPlaces } from "./logic";

type SwapHelpStore = { hasSeenSwapHelp: boolean };

/* Apart from the progress, like the game in play: it is no win. */
export const useSwapHelpStore = create<SwapHelpStore>()(
  persist((): SwapHelpStore => ({ hasSeenSwapHelp: false }), {
    name: "puzzle:river-crossing-help",
    version: 1,
  }),
);

/* Leafing past a level isn't seeing its help, and the board shows first. */
export const SWAP_HELP_DELAY_MS = 500;

/*
 * The help opens by itself on the first level where the two sides trade places,
 * once: the goal is another there, and the board alone didn't tell (0001).
 */
export function useSwapHelp(level: number) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const { hasSeenSwapHelp } = useSwapHelpStore.getState();
    if (!isTradingPlaces(level) || hasSeenSwapHelp) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
      useSwapHelpStore.setState({ hasSeenSwapHelp: true });
    }, SWAP_HELP_DELAY_MS);

    return () => clearTimeout(timer);
  }, [level]);

  return { isOpen, onOpenChange: setIsOpen };
}
