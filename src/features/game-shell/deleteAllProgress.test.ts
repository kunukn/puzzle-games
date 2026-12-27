import { riverCrossingMachine } from "@/features/river-crossing/machine";
import { useProgress } from "@/features/river-crossing/progress";
import { saveGame } from "@/features/river-crossing/savedGame";
import { LANGUAGE_STORAGE_KEY } from "@/i18n/languages";
import { createActor } from "xstate";
import { deleteAllProgress } from "./deleteAllProgress";
import { useHighScores } from "./highScores";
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
  );
  useHighScores.getState().addEntry("treasureDig", 0, {
    id: 1,
    animal: "koala",
    steps: 3,
    elapsedMs: 1000,
  });
  useSettings.getState().setSoundEnabled(false);
  localStorage.setItem(LANGUAGE_STORAGE_KEY, JSON.stringify("da"));
  localStorage.setItem("another-app", "kept");
  expect(localStorage).toHaveLength(7);

  deleteAllProgress();

  expect(Object.keys(localStorage).toSorted()).toEqual(
    ["another-app", LANGUAGE_STORAGE_KEY, SETTINGS_STORAGE_KEY].toSorted(),
  );
});
