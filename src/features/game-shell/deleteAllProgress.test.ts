import { riverCrossingMachine } from "@/features/river-crossing/engine/machine";
import { useProgress } from "@/features/river-crossing/progress";
import { saveGame } from "@/features/river-crossing/savedGame";
import { drawCoats, drawScenery } from "@/features/river-crossing/scenery";
import { useProgress as useTreasureDigProgress } from "@/features/treasure-dig/progress";
import { LANGUAGE_STORAGE_KEY } from "@/i18n/languages";
import { createActor } from "xstate";
import { deleteAllProgress } from "./deleteAllProgress";
import { useLevels } from "./levels";
import { SETTINGS_STORAGE_KEY, useSettings } from "./settings";

beforeEach(() => {
  localStorage.clear();
});

test("deletes every game's progress, but no settings and no other app's data", () => {
  useProgress.getState().recordWin(0, { trips: 1, broughtBack: 0 });
  useLevels.getState().setLevel("riverCrossing", 1);
  saveGame(
    createActor(riverCrossingMachine, { input: { level: 1 } }).getSnapshot()
      .context,
    { scenery: drawScenery(1, null), coats: drawCoats(1, () => 0) },
  );
  useTreasureDigProgress.getState().recordWin(0, { digs: 3, timeMs: 1_000 });
  // Left by a version that still had high scores.
  localStorage.setItem("puzzle:highscores", '{"state":{"lists":{}}}');
  useSettings.getState().setSoundEnabled(false);
  localStorage.setItem(LANGUAGE_STORAGE_KEY, JSON.stringify("da"));
  localStorage.setItem("another-app", "kept");
  expect(localStorage).toHaveLength(8);

  deleteAllProgress();

  expect(Object.keys(localStorage).toSorted()).toEqual(
    ["another-app", LANGUAGE_STORAGE_KEY, SETTINGS_STORAGE_KEY].toSorted(),
  );
});
