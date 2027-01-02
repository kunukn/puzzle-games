import { useSettings } from "@/features/game-shell/settings";
import { playClip, type ClipPlay } from "@/features/game-shell/sound";
import { i18n } from "@/i18n";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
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

/* jsdom has no Web Audio. */
vi.mock("@/features/game-shell/sound", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/features/game-shell/sound")>()),
  playClip: vi.fn<(play: ClipPlay) => () => void>(() => () => undefined),
}));

/* In a router, as the settings link to the debug pages. */
function renderPage(page: ReactElement) {
  return render(page, { wrapper: MemoryRouter });
}

beforeEach(() => {
  host.isLocalhost = true;
  localStorage.clear();
  vi.mocked(playClip).mockClear();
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

const SOUND_GROUPS = ["soundAnimals", "soundWater", "soundTunes"] as const;

/* Opens the settings of a game whose sounds come in groups. */
async function openSoundGroups() {
  const user = userEvent.setup();
  renderPage(<SettingsSheet hasSoundGroups />);
  await user.click(
    screen.getByRole("button", { name: i18n.t("common.settings") }),
  );
  const toggle = (key: "sound" | (typeof SOUND_GROUPS)[number]) =>
    screen.getByRole("switch", { name: i18n.t(`common.${key}`) });

  return { user, toggle };
}

test.each(SOUND_GROUPS)(
  "%s starts on, and can be left out alone",
  async (left) => {
    const { user, toggle } = await openSoundGroups();
    for (const key of SOUND_GROUPS) expect(toggle(key)).toBeChecked();

    await user.click(toggle(left));

    for (const key of SOUND_GROUPS) {
      expect(toggle(key).getAttribute("aria-checked")).toBe(
        String(key !== left),
      );
    }
    expect(toggle("sound")).toBeChecked();
  },
);

test("sound off locks the groups, and keeps what was left out", async () => {
  const { user, toggle } = await openSoundGroups();
  await user.click(toggle("soundWater"));
  await user.click(toggle("sound"));

  for (const key of SOUND_GROUPS) expect(toggle(key)).toBeDisabled();

  await user.click(toggle("sound"));
  for (const key of SOUND_GROUPS) expect(toggle(key)).toBeEnabled();
  expect(toggle("soundWater")).not.toBeChecked();
  expect(toggle("soundAnimals")).toBeChecked();
});

test("a group is heard when it is turned on, not when it is turned off", async () => {
  const { user, toggle } = await openSoundGroups();

  for (const key of SOUND_GROUPS) {
    await user.click(toggle(key));
    expect(playClip).not.toHaveBeenCalled();
    await user.click(toggle(key));
    expect(playClip).toHaveBeenCalledOnce();
    vi.mocked(playClip).mockClear();
  }
});

test("a page without sound groups has only the one switch", async () => {
  const user = userEvent.setup();
  renderPage(<SettingsSheet />);
  await user.click(
    screen.getByRole("button", { name: i18n.t("common.settings") }),
  );

  expect(screen.getAllByRole("switch")).toHaveLength(1);
});

/* Saved before the water and the tunes had switches of their own. */
test("someone who had left out the animals still hears the rest", async () => {
  localStorage.setItem(
    "puzzle:settings",
    JSON.stringify({
      state: { isSoundEnabled: true, areAnimalSoundsEnabled: false },
      version: 1,
    }),
  );
  await useSettings.persist.rehydrate();

  expect(useSettings.getState()).toMatchObject({
    areAnimalSoundsEnabled: false,
    isWaterSoundEnabled: true,
    areTunesEnabled: true,
  });
});

test.each([true, false])(
  "every page with settings has the volume, which counts only with sound on (%s)",
  async (hasSoundGroups) => {
    const user = userEvent.setup();
    renderPage(<SettingsSheet hasSoundGroups={hasSoundGroups} />);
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

test.each([
  ["en", /^15 Dec 2026/],
  ["da", /^15\. dec\. 2026/],
] as const)(
  "the version is the build's date as written in the language (%s), and its commit",
  async (language, date) => {
    vi.stubEnv("VITE_BUILD_TIME", "2026-12-15T12:00:00.000Z");
    vi.stubEnv("VITE_COMMIT_HASH", "abc1234");
    await i18n.changeLanguage(language);
    try {
      const user = userEvent.setup();
      renderPage(<SettingsSheet />);
      await user.click(
        screen.getByRole("button", { name: i18n.t("common.settings") }),
      );

      expect(screen.getByText(date)).toBeVisible();
      expect(screen.getByText("abc1234")).toBeVisible();
    } finally {
      vi.unstubAllEnvs();
      await i18n.changeLanguage("en");
    }
  },
);

test("the source code is linked on every page, in a new tab", async () => {
  const user = userEvent.setup();
  renderPage(<SettingsSheet />);
  await user.click(
    screen.getByRole("button", { name: i18n.t("common.settings") }),
  );

  const link = screen.getByRole("link", {
    name: `${i18n.t("common.sourceCode")} ${i18n.t("common.opensInNewTab")}`,
  });
  expect(link).toHaveAttribute(
    "href",
    "https://github.com/kunukn/puzzle-games",
  );
  expect(link).toHaveAttribute("target", "_blank");
});

/* Which ring is drawn is up to the browser; jsdom has none (seen on an iPad). */
test.each([
  { how: "the keyboard", hasRing: true },
  { how: "a tap", hasRing: false },
])(
  "closed with $how, the settings button has focus again: ring $hasRing",
  async ({ how, hasRing }) => {
    const user = userEvent.setup();
    renderPage(<SettingsSheet />);
    const button = screen.getByRole("button", {
      name: i18n.t("common.settings"),
    });
    await user.click(button);
    const focus = vi.spyOn(button, "focus");

    if (how === "a tap") {
      // A key pressed before the tap doesn't count.
      await user.keyboard("{Tab}");
      await user.click(
        screen.getByRole("button", { name: i18n.t("common.close") }),
      );
    } else await user.keyboard("{Escape}");

    await waitFor(() => expect(button).toHaveFocus());
    // Left out, the browser decides, and draws it after a key.
    expect(focus.mock.lastCall?.[0]?.focusVisible).toBe(
      hasRing ? undefined : false,
    );
  },
);
