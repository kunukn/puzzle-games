import { create } from "zustand";
import { persist } from "zustand/middleware";

/* "device" follows the device's own light or dark setting. */
export type Theme = "device" | "light" | "dark";

/* "whenStuck" leaves it to the game to say when a player is stuck (0008). */
export type HintMode = "off" | "whenStuck" | "always";

type SettingsStore = {
  /* On every page (useTheme.ts); follows the device by default. */
  theme: Theme;
  setTheme: (theme: Theme) => void;
  /* Sound in every game that has it; on by default (0006). */
  isSoundEnabled: boolean;
  setSoundEnabled: (isSoundEnabled: boolean) => void;
  /* In percent, from MIN_SOUND_VOLUME to 100, the clips' own loudness (0006). */
  soundVolume: number;
  setSoundVolume: (soundVolume: number) => void;
  /*
   * What can be left out in a game with `hasSoundGroups`. Only heard while sound
   * is on; all on by default (0006).
   */
  areAnimalSoundsEnabled: boolean;
  setAnimalSoundsEnabled: (areAnimalSoundsEnabled: boolean) => void;
  isWaterSoundEnabled: boolean;
  setWaterSoundEnabled: (isWaterSoundEnabled: boolean) => void;
  areTunesEnabled: boolean;
  setTunesEnabled: (areTunesEnabled: boolean) => void;
  /*
   * Only for a game with `hasAnimationsSwitch`. Off is the same as reduced motion
   * on the device; on by default (0007).
   */
  areAnimationsEnabled: boolean;
  setAnimationsEnabled: (areAnimationsEnabled: boolean) => void;
  /* Only for a game with `hasHints`; "whenStuck" by default (0008). */
  hintMode: HintMode;
  setHintMode: (hintMode: HintMode) => void;
  /* Every level can be played, won or not; on by default (0014). */
  areAllLevelsOpen: boolean;
  setAllLevelsOpen: (areAllLevelsOpen: boolean) => void;
};

/* Still heard: only Off is silent. */
export const MIN_SOUND_VOLUME = 10;

/* Also read by the script in index.html, with the shape of `theme`. */
export const SETTINGS_STORAGE_KEY = "puzzle:settings";

/* Settings that all games share. The language has its own (src/i18n). */
export const useSettings = create<SettingsStore>()(
  persist(
    (set) => ({
      theme: "device",
      setTheme: (theme) => set({ theme }),
      isSoundEnabled: true,
      setSoundEnabled: (isSoundEnabled) => set({ isSoundEnabled }),
      soundVolume: 70,
      setSoundVolume: (soundVolume) => set({ soundVolume }),
      areAnimalSoundsEnabled: true,
      setAnimalSoundsEnabled: (areAnimalSoundsEnabled) =>
        set({ areAnimalSoundsEnabled }),
      isWaterSoundEnabled: true,
      setWaterSoundEnabled: (isWaterSoundEnabled) =>
        set({ isWaterSoundEnabled }),
      areTunesEnabled: true,
      setTunesEnabled: (areTunesEnabled) => set({ areTunesEnabled }),
      areAnimationsEnabled: true,
      setAnimationsEnabled: (areAnimationsEnabled) =>
        set({ areAnimationsEnabled }),
      hintMode: "whenStuck",
      setHintMode: (hintMode) => set({ hintMode }),
      areAllLevelsOpen: true,
      setAllLevelsOpen: (areAllLevelsOpen) => set({ areAllLevelsOpen }),
    }),
    { name: SETTINGS_STORAGE_KEY, version: 1 },
  ),
);

/* The device's own setting, which the switch in Settings can't undo. */
export function isMotionReducedByDevice(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/*
 * For timing in code, in a game with `hasAnimationsSwitch`; styles use
 * `motion-safe:` and `motion-reduce:`.
 */
export function isMotionReduced(): boolean {
  return (
    !useSettings.getState().areAnimationsEnabled || isMotionReducedByDevice()
  );
}
