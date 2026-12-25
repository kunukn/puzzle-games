import { create } from "zustand";
import { persist } from "zustand/middleware";

type SettingsStore = {
  /* Sound in every game that has it; on by default (0006). */
  isSoundEnabled: boolean;
  setSoundEnabled: (isSoundEnabled: boolean) => void;
};

export const SETTINGS_STORAGE_KEY = "puzzle-games:settings";

/* Settings that all games share. The language has its own (src/i18n). */
export const useSettings = create<SettingsStore>()(
  persist(
    (set) => ({
      isSoundEnabled: true,
      setSoundEnabled: (isSoundEnabled) => set({ isSoundEnabled }),
    }),
    { name: SETTINGS_STORAGE_KEY, version: 1 },
  ),
);
