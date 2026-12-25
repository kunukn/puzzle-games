import { create } from "zustand";
import { persist } from "zustand/middleware";

type SettingsStore = {
  /* Sound in every game that has it; on by default (0006). */
  isSoundEnabled: boolean;
  setSoundEnabled: (isSoundEnabled: boolean) => void;
  /* Every level can be played, won or not; off by default (0005). */
  areAllLevelsOpen: boolean;
  setAllLevelsOpen: (areAllLevelsOpen: boolean) => void;
};

export const SETTINGS_STORAGE_KEY = "puzzle-games:settings";

/* Settings that all games share. The language has its own (src/i18n). */
export const useSettings = create<SettingsStore>()(
  persist(
    (set) => ({
      isSoundEnabled: true,
      setSoundEnabled: (isSoundEnabled) => set({ isSoundEnabled }),
      areAllLevelsOpen: false,
      setAllLevelsOpen: (areAllLevelsOpen) => set({ areAllLevelsOpen }),
    }),
    { name: SETTINGS_STORAGE_KEY, version: 1 },
  ),
);
