import { LANGUAGE_STORAGE_KEY } from "@/i18n/languages";
import { SETTINGS_STORAGE_KEY } from "./settings";

const APP_PREFIX = "puzzle-games:";
/* How the app is set up, not what the player has done. */
const KEPT_KEYS = [SETTINGS_STORAGE_KEY, LANGUAGE_STORAGE_KEY];

/*
 * Deletes everything the player has saved, in every game. By key, so a new
 * game is included without being listed here; never `localStorage.clear()`,
 * since other apps on kunukn.github.io share the same storage.
 *
 * The open page still holds the old progress: reload it afterwards.
 */
export function deleteProgress() {
  for (const key of Object.keys(localStorage)) {
    if (key.startsWith(APP_PREFIX) && !KEPT_KEYS.includes(key)) {
      localStorage.removeItem(key);
    }
  }
}
