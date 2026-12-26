import { create } from "zustand";
import { persist } from "zustand/middleware";

type SettingsStore = {
  /* Sound in every game that has it; on by default (0006). */
  isSoundEnabled: boolean;
  setSoundEnabled: (isSoundEnabled: boolean) => void;
  /* Off is the same as reduced motion on the device; on by default (0007). */
  areAnimationsEnabled: boolean;
  setAnimationsEnabled: (areAnimationsEnabled: boolean) => void;
  /* Every level can be played, won or not; on by default (0005). */
  areAllLevelsOpen: boolean;
  setAllLevelsOpen: (areAllLevelsOpen: boolean) => void;
};

export const SETTINGS_STORAGE_KEY = "puzzle-games:settings";

/*
 * Changing any setting saves all of them, so version 1 has the levels closed for
 * players who never chose that. They get the new default, open.
 */
function migrate(saved: unknown, version: number) {
  const settings = saved as SettingsStore;

  return version === 1 ? { ...settings, areAllLevelsOpen: true } : settings;
}

/* Settings that all games share. The language has its own (src/i18n). */
export const useSettings = create<SettingsStore>()(
  persist(
    (set) => ({
      isSoundEnabled: true,
      setSoundEnabled: (isSoundEnabled) => set({ isSoundEnabled }),
      areAnimationsEnabled: true,
      setAnimationsEnabled: (areAnimationsEnabled) =>
        set({ areAnimationsEnabled }),
      areAllLevelsOpen: true,
      setAllLevelsOpen: (areAllLevelsOpen) => set({ areAllLevelsOpen }),
    }),
    { name: SETTINGS_STORAGE_KEY, version: 2, migrate },
  ),
);

/* The device's own setting, which the switch in Settings can't undo. */
export function isMotionReducedByDevice(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* For timing in code; styles use `motion-safe:` and `motion-reduce:`. */
export function isMotionReduced(): boolean {
  return (
    !useSettings.getState().areAnimationsEnabled || isMotionReducedByDevice()
  );
}
