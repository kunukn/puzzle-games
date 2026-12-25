import { create } from "zustand";
import { persist } from "zustand/middleware";

type SettingsStore = {
  /* Sound in every game that has it; on by default (0006). */
  isSoundEnabled: boolean;
  setSoundEnabled: (isSoundEnabled: boolean) => void;
};

/* Settings that all games share. The language has its own (src/i18n). */
export const useSettings = create<SettingsStore>()(
  persist(
    (set) => ({
      isSoundEnabled: true,
      setSoundEnabled: (isSoundEnabled) => set({ isSoundEnabled }),
    }),
    { name: "puzzle-games:settings", version: 1 },
  ),
);
