import { useSettings } from "@/features/game-shell/settings";
import { i18n } from "@/i18n";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactElement } from "react";
import { MemoryRouter } from "react-router";
import { SettingsSheet } from "./SettingsSheet";

const host = vi.hoisted(() => ({ isLocalhost: true }));
vi.mock("@/app/isLocalhost", () => ({
  get isLocalhost() {
    return host.isLocalhost;
  },
}));

/* In a router, as the settings link to the debug pages. */
function renderPage(page: ReactElement) {
  return render(page, { wrapper: MemoryRouter });
}

beforeEach(() => {
  host.isLocalhost = true;
  localStorage.clear();
  useSettings.setState(useSettings.getInitialState(), true);
});

test("sound starts on, and turning it off is remembered", async () => {
  const user = userEvent.setup();
  renderPage(<SettingsSheet />);
  await user.click(
    screen.getByRole("button", { name: i18n.t("common.settings") }),
  );

  const sound = screen.getByRole("switch", { name: i18n.t("common.sound") });
  expect(sound).toBeChecked();
  await user.click(sound);
  expect(sound).not.toBeChecked();

  // As after a reload: only what was saved is left.
  const saved = localStorage.getItem("puzzle:settings");
  useSettings.setState(useSettings.getInitialState(), true);
  localStorage.setItem("puzzle:settings", saved ?? "");
  await useSettings.persist.rehydrate();
  expect(useSettings.getState().isSoundEnabled).toBe(false);
});

/* Opens the settings of a game with animal sounds. */
async function openSoundChoice() {
  const user = userEvent.setup();
  renderPage(<SettingsSheet hasAnimalSounds />);
  await user.click(
    screen.getByRole("button", { name: i18n.t("common.settings") }),
  );
  const option = (key: "soundOff" | "soundSimple" | "soundAnimals") =>
    screen.getByRole("radio", { name: i18n.t(`common.${key}`) });

  return { user, option };
}

test("a game with animal sounds starts with them, and can leave them out", async () => {
  const { user, option } = await openSoundChoice();
  expect(option("soundAnimals")).toBeChecked();
  expect(screen.queryByRole("switch", { name: i18n.t("common.sound") })).toBe(
    null,
  );

  await user.click(option("soundSimple"));

  expect(option("soundSimple")).toBeChecked();
  expect(useSettings.getState()).toMatchObject({
    isSoundEnabled: true,
    areAnimalSoundsEnabled: false,
  });
});

test("off is off in every game, and keeps the choice between the other two", async () => {
  const { user, option } = await openSoundChoice();
  await user.click(option("soundSimple"));
  await user.click(option("soundOff"));

  expect(option("soundOff")).toBeChecked();
  expect(useSettings.getState().isSoundEnabled).toBe(false);

  // Back on with the plain switch, as on the landing page.
  act(() => useSettings.getState().setSoundEnabled(true));
  expect(option("soundSimple")).toBeChecked();
});

test.each([true, false])(
  "every page with settings has the volume, which counts only with sound on (%s)",
  async (hasAnimalSounds) => {
    const user = userEvent.setup();
    renderPage(<SettingsSheet hasAnimalSounds={hasAnimalSounds} />);
    await user.click(
      screen.getByRole("button", { name: i18n.t("common.settings") }),
    );
    const volume = screen.getByRole("slider", {
      name: i18n.t("common.volume"),
    });

    fireEvent.change(volume, { target: { value: "40" } });
    expect(useSettings.getState().soundVolume).toBe(40);
    expect(screen.getByText("40%")).toBeVisible();

    act(() => useSettings.getState().setSoundEnabled(false));
    expect(volume).toBeDisabled();
    expect(volume).toHaveValue("40");
  },
);

test("picking a sound while it is off turns it on", async () => {
  useSettings.getState().setSoundEnabled(false);
  const { user, option } = await openSoundChoice();

  await user.click(option("soundAnimals"));

  expect(useSettings.getState().isSoundEnabled).toBe(true);
});

test.each([true, false])(
  "opening all levels is offered only where levels lock (%s)",
  async (hasLevelLocks) => {
    const user = userEvent.setup();
    renderPage(<SettingsSheet hasLevelLocks={hasLevelLocks} />);
    await user.click(
      screen.getByRole("button", { name: i18n.t("common.settings") }),
    );

    expect(
      screen.queryAllByRole("switch", { name: i18n.t("common.openAllLevels") }),
    ).toHaveLength(hasLevelLocks ? 1 : 0);
  },
);

test.each([true, false])(
  "deleting progress is offered only by a game that can (%s)",
  async (canDelete) => {
    const user = userEvent.setup();
    renderPage(
      <SettingsSheet onDeleteProgress={canDelete ? () => {} : undefined} />,
    );
    await user.click(
      screen.getByRole("button", { name: i18n.t("common.settings") }),
    );

    expect(
      screen.queryAllByRole("button", {
        name: i18n.t("common.deleteProgress.button"),
      }),
    ).toHaveLength(canDelete ? 1 : 0);
  },
);

test.each([true, false])(
  "the animations switch is only on the page of a game that has it (%s)",
  async (hasAnimationsSwitch) => {
    const user = userEvent.setup();
    renderPage(<SettingsSheet hasAnimationsSwitch={hasAnimationsSwitch} />);
    await user.click(
      screen.getByRole("button", { name: i18n.t("common.settings") }),
    );

    expect(
      screen.queryAllByRole("switch", { name: i18n.t("common.animations") }),
    ).toHaveLength(hasAnimationsSwitch ? 1 : 0);
  },
);

test.each([true, false])(
  "the choice of hints is only on the page of a game that has them (%s)",
  async (hasHints) => {
    const user = userEvent.setup();
    renderPage(<SettingsSheet hasHints={hasHints} />);
    await user.click(
      screen.getByRole("button", { name: i18n.t("common.settings") }),
    );

    expect(
      screen.queryAllByRole("group", { name: i18n.t("common.hints") }),
    ).toHaveLength(hasHints ? 1 : 0);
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
  renderPage(<SettingsSheet hasAnimationsSwitch />);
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

test.each([true, false])(
  "the debug pages are linked only on localhost (%s)",
  async (isLocalhost) => {
    host.isLocalhost = isLocalhost;
    const user = userEvent.setup();
    renderPage(<SettingsSheet />);
    await user.click(
      screen.getByRole("button", { name: i18n.t("common.settings") }),
    );

    expect(screen.queryAllByRole("link", { name: "Debug pages" })).toHaveLength(
      isLocalhost ? 1 : 0,
    );
  },
);
