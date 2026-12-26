import { useSettings } from "@/features/game-shell/settings";
import { i18n } from "@/i18n";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SettingsSheet } from "./SettingsSheet";

beforeEach(() => {
  localStorage.clear();
  useSettings.setState(useSettings.getInitialState(), true);
});

test("sound starts on, and turning it off is remembered", async () => {
  const user = userEvent.setup();
  render(<SettingsSheet />);
  await user.click(
    screen.getByRole("button", { name: i18n.t("common.settings") }),
  );

  const sound = screen.getByRole("switch", { name: i18n.t("common.sound") });
  expect(sound).toBeChecked();
  await user.click(sound);
  expect(sound).not.toBeChecked();

  // As after a reload: only what was saved is left.
  const saved = localStorage.getItem("puzzle-games:settings");
  useSettings.setState(useSettings.getInitialState(), true);
  localStorage.setItem("puzzle-games:settings", saved ?? "");
  await useSettings.persist.rehydrate();
  expect(useSettings.getState().isSoundEnabled).toBe(false);
});

test("levels saved as closed by an older version open up, once", async () => {
  const reload = async () => {
    const saved = localStorage.getItem("puzzle-games:settings") ?? "";
    useSettings.setState(useSettings.getInitialState(), true);
    localStorage.setItem("puzzle-games:settings", saved);
    await useSettings.persist.rehydrate();
  };
  // Version 1, after turning off the sound: every setting is saved with it.
  localStorage.setItem(
    "puzzle-games:settings",
    JSON.stringify({
      state: {
        isSoundEnabled: false,
        areAnimationsEnabled: true,
        areAllLevelsOpen: false,
      },
      version: 1,
    }),
  );
  await useSettings.persist.rehydrate();
  expect(useSettings.getState()).toMatchObject({
    isSoundEnabled: false,
    areAllLevelsOpen: true,
  });

  useSettings.getState().setAllLevelsOpen(false);
  await reload();
  expect(useSettings.getState().areAllLevelsOpen).toBe(false);
});

test.each([true, false])(
  "opening all levels is offered only where levels lock (%s)",
  async (hasLevelLocks) => {
    const user = userEvent.setup();
    render(<SettingsSheet hasLevelLocks={hasLevelLocks} />);
    await user.click(
      screen.getByRole("button", { name: i18n.t("common.settings") }),
    );

    expect(
      screen.queryAllByRole("switch", { name: i18n.t("common.openAllLevels") }),
    ).toHaveLength(hasLevelLocks ? 1 : 0);
  },
);

test("animations are locked off when the device reduces motion", async () => {
  const matchMedia = vi
    .spyOn(window, "matchMedia")
    .mockImplementation(
      (media) =>
        ({ matches: media.includes("reduce"), media }) as MediaQueryList,
    );
  const user = userEvent.setup();
  render(<SettingsSheet />);
  await user.click(
    screen.getByRole("button", { name: i18n.t("common.settings") }),
  );

  const animations = screen.getByRole("switch", {
    name: i18n.t("common.animations"),
  });
  expect(animations).not.toBeChecked();
  expect(animations).toBeDisabled();
  matchMedia.mockRestore();
});
