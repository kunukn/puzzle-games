import { paths } from "@/app/paths";
import { chapterOf, levelsOf } from "@/features/game-shell/chapters";
import { levelNumberOf, useLevels } from "@/features/game-shell/levels";
import { useSettings } from "@/features/game-shell/settings";
import { budgieFeathersOf } from "@/features/river-crossing/components/pictures/budgie";
import { LEVELS } from "@/features/river-crossing/engine/levels";
import {
  hintAfterLosses,
  SAIL_MS,
} from "@/features/river-crossing/engine/machine";
import { useProgress } from "@/features/river-crossing/progress";
import { useSavedGame } from "@/features/river-crossing/savedGame";
import { i18n } from "@/i18n";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { createMemoryRouter, MemoryRouter, RouterProvider } from "react-router";
import { RiverCrossing } from "./RiverCrossing";

beforeEach(() => {
  localStorage.clear();
  useLevels.setState(useLevels.getInitialState(), true);
  useProgress.setState(useProgress.getInitialState(), true);
  useSettings.setState(useSettings.getInitialState(), true);
  useSavedGame.setState(useSavedGame.getInitialState(), true);
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

function renderGame() {
  render(
    <MemoryRouter>
      <RiverCrossing />
    </MemoryRouter>,
  );
}

const button = (name: string | RegExp) => screen.getByRole("button", { name });
const levelName = (number: number) =>
  new RegExp(`^${i18n.t("levels.level", { number })}:`);
const item = (
  kind:
    | "wolf"
    | "sheep"
    | "goat"
    | "corn"
    | "cabbage"
    | "hen"
    | "chick"
    | "skunk"
    | "donkey"
    | "budgie",
) => button(new RegExp(`^${i18n.t(`riverCrossing.items.${kind}`)}:`));

function sail() {
  fireEvent.click(button(i18n.t("riverCrossing.sail")));
  act(() => vi.advanceTimersByTime(SAIL_MS));
}

function chooseHints(key: "hintsOff" | "hintsWhenStuck" | "hintsAlways") {
  fireEvent.click(button(i18n.t("common.settings")));
  const choice = screen.getByRole("group", { name: i18n.t("common.hints") });
  fireEvent.click(
    within(choice).getByRole("radio", { name: i18n.t(`common.${key}`) }),
  );
  fireEvent.click(button(i18n.t("common.close")));
}

test("with levels closed, winning one opens the next", () => {
  useSettings.getState().setAllLevelsOpen(false);
  renderGame();
  expect(button(levelName(1))).toBeInTheDocument();
  expect(button(i18n.t("levels.nextLevel"))).toBeDisabled();

  fireEvent.click(item("sheep"));
  sail();
  expect(screen.getByText(i18n.t("result.won"))).toBeInTheDocument();

  // The level picker's arrow and the result's big button both lead on.
  const [pickerNext, resultNext] = screen.getAllByRole("button", {
    name: i18n.t("levels.nextLevel"),
  });
  expect(pickerNext).toBeEnabled();
  fireEvent.click(resultNext);
  expect(button(levelName(2))).toBeInTheDocument();
  expect(item("wolf")).toBeInTheDocument();
});

test("a win shows its time, also on the level, but only time in view", () => {
  const setVisibility = (visibility: DocumentVisibilityState) => {
    vi.spyOn(document, "visibilityState", "get").mockReturnValue(visibility);
    fireEvent(document, new Event("visibilitychange"));
  };
  renderGame();

  fireEvent.click(item("sheep"));
  act(() => vi.advanceTimersByTime(4_100));
  setVisibility("hidden");
  act(() => vi.advanceTimersByTime(60_000));
  setVisibility("visible");
  sail();

  // 4.1 seconds, and 0.9 for the trip.
  const result = screen.getByText(i18n.t("result.won")).parentElement;
  expect(result).toHaveTextContent("5.0 seconds");
  expect(button(levelName(1))).toHaveAccessibleName(/5\.0 seconds/);
  vi.restoreAllMocks();
});

test("the stars of a win explain what costs one", () => {
  renderGame();
  fireEvent.click(item("sheep"));
  sail();

  const result = screen.getByText(i18n.t("result.won")).parentElement!;
  fireEvent.click(within(result).getByRole("button"));

  expect(screen.getByRole("dialog")).toHaveTextContent(
    i18n.t("riverCrossing.help.sailedForNothing"),
  );
});

test("a lost level says who ate whom, leads home and starts over with one tap", () => {
  useProgress.getState().recordWin(0, { trips: 1, broughtBack: 0 });
  useLevels.getState().setLevel("riverCrossing", 1);
  renderGame();

  sail();
  const result = screen.getByText(i18n.t("result.lost")).parentElement;
  expect(result).toHaveTextContent(i18n.t("riverCrossing.eats.wolfSheep"));
  expect(
    screen.getByRole("link", { name: i18n.t("nav.home") }),
  ).toBeInTheDocument();

  fireEvent.click(button(i18n.t("result.playAgain")));
  expect(screen.queryByText(i18n.t("result.lost"))).not.toBeInTheDocument();
  expect(item("sheep")).toHaveAccessibleName(
    `${i18n.t("riverCrossing.items.sheep")}: ${i18n.t("riverCrossing.place.start")}`,
  );
});

test("after some losses a hint says what to tap, step by step", () => {
  const classic = LEVELS.findIndex(({ id }) => id === "classic");
  useLevels.getState().setLevel("riverCrossing", classic);
  renderGame();
  const hint = i18n.t("riverCrossing.hint");
  const status = () => screen.getByRole("status");
  expect(screen.queryByRole("button", { name: hint })).not.toBeInTheDocument();

  for (let loss = 0; loss < hintAfterLosses(classic); loss++) {
    sail();
    fireEvent.click(button(i18n.t("result.playAgain")));
  }
  expect(status()).not.toHaveTextContent(hint);
  fireEvent.click(button(hint));
  expect(status()).toHaveTextContent(
    `${hint}: ${i18n.t("riverCrossing.items.goat")}`,
  );

  fireEvent.click(item("goat"));
  expect(status()).toHaveTextContent(
    `${hint}: ${i18n.t("riverCrossing.sail")}`,
  );

  sail();
  expect(status()).not.toHaveTextContent(hint);
});

test("starting over takes the light bulb away, but a double tap on play again doesn't", () => {
  const classic = LEVELS.findIndex(({ id }) => id === "classic");
  useLevels.getState().setLevel("riverCrossing", classic);
  renderGame();
  const hint = () =>
    screen.queryByRole("button", { name: i18n.t("riverCrossing.hint") });
  const startOver = () =>
    fireEvent.click(button(i18n.t("riverCrossing.startOver")));

  for (let loss = 0; loss < hintAfterLosses(classic); loss++) {
    sail();
    fireEvent.click(button(i18n.t("result.playAgain")));
  }
  startOver();
  expect(hint()).toBeInTheDocument();

  act(() => vi.advanceTimersByTime(1_000));
  startOver();
  expect(hint()).not.toBeInTheDocument();
});

test("hints can be turned off, and an earned one is back when they are on again", () => {
  const classic = LEVELS.findIndex(({ id }) => id === "classic");
  useLevels.getState().setLevel("riverCrossing", classic);
  renderGame();
  const hint = i18n.t("riverCrossing.hint");
  const lightBulb = () => screen.queryByRole("button", { name: hint });
  for (let loss = 0; loss < hintAfterLosses(classic); loss++) {
    sail();
    fireEvent.click(button(i18n.t("result.playAgain")));
  }
  fireEvent.click(button(hint));
  expect(screen.getByRole("status")).toHaveTextContent(hint);

  chooseHints("hintsOff");
  expect(lightBulb()).not.toBeInTheDocument();
  expect(screen.getByRole("status")).not.toHaveTextContent(hint);

  // Also after a move, which saves the game, and a reload.
  fireEvent.click(item("goat"));
  cleanup();
  renderGame();
  expect(lightBulb()).not.toBeInTheDocument();
  chooseHints("hintsWhenStuck");
  expect(lightBulb()).toBeInTheDocument();
});

test("with hints always on, the light bulb is there from the first move", () => {
  useLevels.getState().setLevel(
    "riverCrossing",
    LEVELS.findIndex(({ id }) => id === "classic"),
  );
  renderGame();
  const hint = i18n.t("riverCrossing.hint");
  const lightBulb = () => screen.queryByRole("button", { name: hint });
  const status = () => screen.getByRole("status");
  expect(lightBulb()).not.toBeInTheDocument();

  chooseHints("hintsAlways");
  // It waits for a tap, and is still there after starting over.
  expect(status()).not.toHaveTextContent(hint);
  fireEvent.click(button(hint));
  expect(status()).toHaveTextContent(
    `${hint}: ${i18n.t("riverCrossing.items.goat")}`,
  );
  act(() => vi.advanceTimersByTime(1_000));
  fireEvent.click(button(i18n.t("riverCrossing.startOver")));
  expect(lightBulb()).toBeInTheDocument();

  // Not earned yet, so a hint in view goes too.
  fireEvent.click(button(hint));
  chooseHints("hintsWhenStuck");
  expect(lightBulb()).not.toBeInTheDocument();
  expect(status()).not.toHaveTextContent(hint);
});

test("a tap on someone the boat has left behind points at the sail button", () => {
  useLevels.getState().setLevel(
    "riverCrossing",
    LEVELS.findIndex(({ id }) => id === "classic"),
  );
  renderGame();
  const status = () => screen.getByRole("status");
  const sailName = i18n.t("riverCrossing.sail");

  fireEvent.click(item("goat"));
  sail();
  expect(status()).not.toHaveTextContent(sailName);
  fireEvent.click(item("wolf"));
  expect(status()).toHaveTextContent(sailName);

  sail();
  expect(status()).not.toHaveTextContent(sailName);
});

test("a chick on its own blocks the sail button and says why", () => {
  const level = LEVELS.findIndex(({ id }) => id === "first-chick");
  useProgress.getState().recordWin(level - 1, { trips: 99, broughtBack: 0 });
  useLevels.getState().setLevel("riverCrossing", level);
  renderGame();
  const sailButton = button(i18n.t("riverCrossing.sail"));
  const reason = new RegExp(i18n.t("riverCrossing.help.chick"));

  fireEvent.click(item("chick"));
  expect(sailButton).toHaveAttribute("aria-disabled", "true");
  expect(screen.getByRole("status")).toHaveTextContent(reason);

  fireEvent.click(item("sheep"));
  expect(sailButton).toHaveAttribute("aria-disabled", "false");
  expect(screen.getByRole("status")).not.toHaveTextContent(reason);
});

/* Google Translate moves every text node into two <font> elements. */
function translatePage() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walker.nextNode()) texts.push(walker.currentNode as Text);

  for (const text of texts) {
    const outer = document.createElement("font");
    const inner = document.createElement("font");
    text.replaceWith(outer);
    outer.append(inner);
    inner.append(text);
  }
}

test("the game survives a browser that translates the page", () => {
  useLevels.getState().setLevel(
    "riverCrossing",
    LEVELS.findIndex(({ id }) => id === "first-chick"),
  );
  renderGame();

  translatePage();
  fireEvent.click(item("chick"));
  translatePage();
  fireEvent.click(item("sheep"));
  sail();

  expect(item("chick")).toHaveAccessibleName(
    new RegExp(i18n.t("riverCrossing.place.goal")),
  );
});

test("food is no company for a chick, and the game says so", () => {
  useLevels.getState().setLevel(
    "riverCrossing",
    LEVELS.findIndex(({ id }) => id === "corn-hen-cat-chick"),
  );
  renderGame();
  const sailButton = button(i18n.t("riverCrossing.sail"));
  const reason = new RegExp(i18n.t("riverCrossing.help.chickFood"));

  fireEvent.click(item("chick"));
  expect(screen.getByRole("status")).not.toHaveTextContent(reason);

  fireEvent.click(item("corn"));
  expect(sailButton).toHaveAttribute("aria-disabled", "true");
  expect(screen.getByRole("status")).toHaveTextContent(reason);

  fireEvent.click(item("corn"));
  fireEvent.click(item("hen"));
  expect(sailButton).toHaveAttribute("aria-disabled", "false");
  expect(screen.getByRole("status")).not.toHaveTextContent(reason);
});

test("a skunk with company blocks the sail button and says why", () => {
  useLevels.getState().setLevel(
    "riverCrossing",
    LEVELS.findIndex(({ id }) => id === "first-skunk"),
  );
  renderGame();
  const sailButton = button(i18n.t("riverCrossing.sail"));
  const reason = new RegExp(i18n.t("riverCrossing.help.skunk"));

  fireEvent.click(item("skunk"));
  expect(sailButton).toHaveAttribute("aria-disabled", "false");

  fireEvent.click(item("sheep"));
  expect(sailButton).toHaveAttribute("aria-disabled", "true");
  expect(screen.getByRole("status")).toHaveTextContent(reason);

  fireEvent.click(item("skunk"));
  expect(sailButton).toHaveAttribute("aria-disabled", "false");
  expect(screen.getByRole("status")).not.toHaveTextContent(reason);
});

test("a donkey without corn blocks the sail button and says why", () => {
  useLevels.getState().setLevel(
    "riverCrossing",
    LEVELS.findIndex(({ id }) => id === "donkey-and-hen"),
  );
  renderGame();
  const sailButton = button(i18n.t("riverCrossing.sail"));
  const reason = new RegExp(i18n.t("riverCrossing.help.donkey"));

  fireEvent.click(item("donkey"));
  expect(sailButton).toHaveAttribute("aria-disabled", "true");
  expect(screen.getByRole("status")).toHaveTextContent(reason);

  fireEvent.click(item("corn"));
  expect(sailButton).toHaveAttribute("aria-disabled", "false");
  expect(screen.getByRole("status")).not.toHaveTextContent(reason);
});

describe("tapping a rule explains it", () => {
  const explain = (level: string, rule: string) => {
    useLevels.getState().setLevel(
      "riverCrossing",
      LEVELS.findIndex(({ id }) => id === level),
    );
    renderGame();
    fireEvent.click(button(new RegExp(`^${rule}`)));

    return screen.getByRole("dialog");
  };

  test("another animal keeps the raccoon from the food, but food doesn't", () => {
    const dialog = explain(
      "raccoon-and-cow",
      i18n.t("riverCrossing.eats.raccoonCheese"),
    );

    expect(dialog).toHaveTextContent(i18n.t("riverCrossing.help.raccoon"));
    expect(dialog).toHaveTextContent(i18n.t("riverCrossing.help.raccoonFood"));
  });

  test("the kangaroo hides one small animal, ashore only", () => {
    const hides = i18n.t("riverCrossing.help.kangaroo");
    const dialog = explain("kangaroo-and-hens", hides);

    for (const key of [
      "kangaroo",
      "kangarooOne",
      "kangarooFood",
      "kangarooBoat",
    ] as const) {
      expect(dialog).toHaveTextContent(i18n.t(`riverCrossing.help.${key}`));
    }
  });

  test("the dog keeps the wolf from the sheep, on levels with a dog", () => {
    const wolfSheep = i18n.t("riverCrossing.eats.wolfSheep");

    expect(explain("chick-and-dog", wolfSheep)).toHaveTextContent(
      i18n.t("riverCrossing.guards.dog"),
    );
    cleanup();
    expect(
      explain("classic", i18n.t("riverCrossing.eats.wolfGoat")),
    ).not.toHaveTextContent(i18n.t("riverCrossing.guards.dog"));
  });

  test("two geese keep the fox away", () => {
    expect(
      explain("two-geese", i18n.t("riverCrossing.eats.foxGoose")),
    ).toHaveTextContent(i18n.t("riverCrossing.guards.goose"));
  });

  test("two roosters quarrel, and without corn nothing is said of it", () => {
    const quarrel = i18n.t("riverCrossing.eats.roosters");

    expect(explain("two-roosters", quarrel)).toHaveTextContent(quarrel);
    expect(
      screen.queryByRole("button", {
        name: i18n.t("riverCrossing.eats.roosterCorn"),
        hidden: true,
      }),
    ).not.toBeInTheDocument();
  });

  test("the chick may be alone on land", () => {
    expect(
      explain("chick-and-dog", i18n.t("riverCrossing.help.chick")),
    ).toHaveTextContent(i18n.t("riverCrossing.help.chickAshore"));
  });
});

test("tapping the trip dots explains them and keeps the game", () => {
  renderGame();
  fireEvent.click(item("sheep"));
  const steps = i18n.t("levels.steps", { count: 0 });
  fireEvent.click(button(new RegExp(`^${steps}`)));

  const explanation = screen.getByRole("dialog");
  expect(explanation).toHaveTextContent(
    i18n.t("riverCrossing.help.threeStars"),
  );
  expect(explanation).toHaveTextContent(
    i18n.t("riverCrossing.help.sailedForNothing"),
  );

  fireEvent.keyDown(explanation, { key: "Escape" });
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(item("sheep")).toHaveAccessibleName(
    `${i18n.t("riverCrossing.items.sheep")}: ${i18n.t("riverCrossing.place.boat")}`,
  );
});

describe("the help", () => {
  const helpOn = (level: string) => {
    useLevels.getState().setLevel(
      "riverCrossing",
      LEVELS.findIndex(({ id }) => id === level),
    );
    renderGame();
    fireEvent.click(button(i18n.t("help.button")));

    return screen.getByRole("dialog");
  };

  test("shows how hard the level is, always with one decimal", () => {
    const difficulty = (score: string) =>
      i18n.t("levels.difficulty", { score });

    expect(helpOn("classic")).toHaveTextContent(difficulty("4.0"));
    cleanup();
    expect(helpOn("hens-dog-mice")).toHaveTextContent(difficulty("10.0"));
  });

  test("tells what a faded picture is, only where there are some", () => {
    const faded = i18n.t("riverCrossing.help.fadedPicture");

    expect(helpOn("trade-chain")).toHaveTextContent(faded);
    cleanup();
    expect(helpOn("classic")).not.toHaveTextContent(faded);
  });

  /* On `first-cow` the cow fills both seats, so nobody can board with it. */
  test("tells of two fingers only where two can board together", () => {
    const tip = i18n.t("riverCrossing.help.twoFingers");

    expect(helpOn("first-cow")).not.toHaveTextContent(tip);
    cleanup();
    expect(helpOn("first-chick")).toHaveTextContent(tip);
  });

  /* `geese-and-owl` scores 7.0, right where the age goes up. */
  test.each([
    ["first-trip", 5],
    ["two-trips", 5],
    ["classic", 6],
    ["skunk-cheese-cow", 8],
    ["geese-and-owl", 10],
    ["fox-cat-geese", 12],
  ])("shows from what age %s is meant", (level, age) => {
    expect(helpOn(level)).toHaveTextContent(
      i18n.t("riverCrossing.age", { age }),
    );
  });
});

describe("the finger that teaches the controls on the first level", () => {
  const isShown = () => screen.queryByTestId("tap-finger") !== null;
  const sailButton = () =>
    screen.queryByRole("button", { name: i18n.t("riverCrossing.sail") });
  const status = () => screen.getByRole("status");
  const sheep = i18n.t("riverCrossing.items.sheep");

  test("taps the sheep, then the sail button, which waits for the sheep", () => {
    renderGame();
    expect(isShown()).toBe(true);
    expect(status()).toHaveTextContent(sheep);
    expect(sailButton()).not.toBeInTheDocument();

    fireEvent.click(item("sheep"));
    expect(isShown()).toBe(true);
    expect(status()).toHaveTextContent(i18n.t("riverCrossing.sail"));
    expect(sailButton()).toBeInTheDocument();

    // Out of the boat again: back to the first step.
    fireEvent.click(item("sheep"));
    expect(status()).toHaveTextContent(sheep);
    expect(sailButton()).not.toBeInTheDocument();

    fireEvent.click(item("sheep"));
    sail();
    expect(screen.getByText(i18n.t("result.won"))).toBeInTheDocument();
    expect(isShown()).toBe(false);
  });

  test("stays away once the level is won", () => {
    useProgress.getState().recordWin(0, { trips: 1, broughtBack: 0 });
    renderGame();

    expect(isShown()).toBe(false);
    expect(sailButton()).toBeInTheDocument();
  });

  test("is only on the first level", () => {
    useLevels.getState().setLevel("riverCrossing", 1);
    renderGame();

    expect(isShown()).toBe(false);
    expect(sailButton()).toBeInTheDocument();
  });
});

describe("the arrow that teaches trading places", () => {
  const openLevel = (id: string) => {
    useLevels.getState().setLevel(
      "riverCrossing",
      LEVELS.findIndex((level) => level.id === id),
    );
    renderGame();
  };
  const isShown = () => screen.queryByTestId("swap-arrow") !== null;

  test("shows once the boat is where the sheep is, until it boards", () => {
    openLevel("trade-classic");
    const trade = i18n.t("riverCrossing.help.trade");
    expect(isShown()).toBe(false);

    fireEvent.click(item("corn"));
    sail();
    expect(isShown()).toBe(true);
    expect(screen.getByRole("status")).toHaveTextContent(trade);

    fireEvent.click(item("sheep"));
    expect(isShown()).toBe(false);
    expect(screen.getByRole("status")).not.toHaveTextContent(trade);
  });

  test("comes back after a loss, but not after a win", () => {
    openLevel("trade-classic");
    fireEvent.click(item("corn"));
    sail();
    sail();
    expect(screen.getByText(i18n.t("result.lost"))).toBeInTheDocument();
    expect(isShown()).toBe(false);

    fireEvent.click(button(i18n.t("result.playAgain")));
    for (const kind of ["corn", "sheep", "wolf"] as const) {
      fireEvent.click(item(kind));
      sail();
      expect(isShown()).toBe(kind === "corn");
    }
    expect(screen.getByText(i18n.t("result.won"))).toBeInTheDocument();

    fireEvent.click(button(i18n.t("result.playAgain")));
    fireEvent.click(item("corn"));
    sail();
    expect(isShown()).toBe(false);
  });

  test("is only on the first such level", () => {
    openLevel("trade-chain");
    const cat = i18n.t("riverCrossing.items.cat");
    fireEvent.click(button(new RegExp(`^${cat}:`)));
    sail();
    // Still playing, so nothing else keeps the arrow away.
    expect(button(i18n.t("riverCrossing.sail"))).toBeInTheDocument();
    expect(isShown()).toBe(false);
  });
});

test.each([
  ["first-trip", "easy", "1.0"],
  ["skunk-cheese-cow", "medium", "5.0"],
  ["geese-and-owl", "hard", "7.0"],
  ["fox-cat-geese", "veryHard", "9.0"],
] as const)(
  "the level picker says how hard %s is, without opening the help",
  (id, key, score) => {
    useLevels.getState().setLevel(
      "riverCrossing",
      LEVELS.findIndex((level) => level.id === id),
    );
    renderGame();
    const howHard = i18n.t(`levels.howHard.${key}`);
    const difficulty = i18n.t("levels.difficulty", {
      score: `${howHard}, ${score}`,
    });

    expect(screen.getByText(`${howHard} · ${score}`)).toBeVisible();
    expect(
      screen.getByRole("button", { name: (name) => name.endsWith(difficulty) }),
    ).toBeInTheDocument();
  },
);

describe("the character catalog", () => {
  const catalog = i18n.t("riverCrossing.catalog");
  const choose = (name: string) =>
    fireEvent.click(screen.getByRole("radio", { name }));

  test("opens up with the first win", () => {
    renderGame();
    expect(
      screen.queryByRole("button", { name: catalog }),
    ).not.toBeInTheDocument();

    fireEvent.click(item("sheep"));
    sail();
    expect(button(catalog)).toBeInTheDocument();
  });

  test("shows every job of the dog", () => {
    useProgress.getState().recordWin(0, { trips: 1, broughtBack: 0 });
    renderGame();
    fireEvent.click(button(catalog));
    choose(i18n.t("riverCrossing.items.dog"));

    const facts = screen
      .getAllByRole("listitem")
      .map((fact) => fact.textContent);
    expect(facts).toEqual([
      i18n.t("riverCrossing.eats.dogCat"),
      // The sheep, and the goat.
      i18n.t("riverCrossing.guards.dog"),
      i18n.t("riverCrossing.guards.dog"),
      i18n.t("riverCrossing.help.budgie"),
    ]);
  });

  test("shows a goose alone with the fox, and two of them", () => {
    useProgress.getState().recordWin(0, { trips: 1, broughtBack: 0 });
    renderGame();
    fireEvent.click(button(catalog));
    choose(i18n.t("riverCrossing.items.goose"));

    const facts = screen
      .getAllByRole("listitem")
      .map((fact) => fact.textContent);
    expect(facts).toEqual([
      i18n.t("riverCrossing.eats.gooseCorn"),
      i18n.t("riverCrossing.eats.foxGoose"),
      i18n.t("riverCrossing.guards.goose"),
    ]);
  });

  test("shows the roosters' quarrel once", () => {
    useProgress.getState().recordWin(0, { trips: 1, broughtBack: 0 });
    renderGame();
    fireEvent.click(button(catalog));
    choose(i18n.t("riverCrossing.items.rooster"));

    const facts = screen
      .getAllByRole("listitem")
      .map((fact) => fact.textContent);
    expect(facts).toEqual([
      i18n.t("riverCrossing.eats.roosterCorn"),
      i18n.t("riverCrossing.eats.roosters"),
    ]);
  });

  test("says what wakes the owl and what doesn't", () => {
    useProgress.getState().recordWin(0, { trips: 1, broughtBack: 0 });
    renderGame();
    fireEvent.click(button(catalog));
    choose(i18n.t("riverCrossing.items.owl"));

    const facts = screen
      .getAllByRole("listitem")
      .map((fact) => fact.textContent);
    expect(facts).toEqual([
      i18n.t("riverCrossing.help.owl"),
      i18n.t("riverCrossing.help.owlFriend"),
      i18n.t("riverCrossing.help.owlFood"),
    ]);
  });

  test("gives the elephant its own words for its fear and its seats", () => {
    useProgress.getState().recordWin(0, { trips: 1, broughtBack: 0 });
    renderGame();
    fireEvent.click(button(catalog));
    choose(i18n.t("riverCrossing.items.elephant"));

    const facts = screen
      .getAllByRole("listitem")
      .map((fact) => fact.textContent);
    expect(facts).toEqual([
      i18n.t("riverCrossing.eats.mouseElephant"),
      i18n.t("riverCrossing.guards.elephant"),
      i18n.t("riverCrossing.help.elephant"),
      i18n.t("riverCrossing.rides.elephant"),
    ]);
  });

  test("warns about the cat on the chick's card, beside its need for company", () => {
    useProgress.getState().recordWin(0, { trips: 1, broughtBack: 0 });
    renderGame();
    fireEvent.click(button(catalog));
    choose(i18n.t("riverCrossing.items.chick"));

    const facts = screen
      .getAllByRole("listitem")
      .map((fact) => fact.textContent);
    expect(facts).toEqual([
      i18n.t("riverCrossing.eats.catChick"),
      i18n.t("riverCrossing.help.chick"),
      i18n.t("riverCrossing.help.chickFriend"),
      i18n.t("riverCrossing.help.chickFood"),
      i18n.t("riverCrossing.help.chickAshore"),
      i18n.t("riverCrossing.help.kangaroo"),
    ]);
  });

  test("names everyone who fits in the kangaroo's pouch", () => {
    useProgress.getState().recordWin(0, { trips: 1, broughtBack: 0 });
    renderGame();
    fireEvent.click(button(catalog));
    choose(i18n.t("riverCrossing.items.kangaroo"));

    const facts = screen
      .getAllByRole("listitem")
      .map((fact) => fact.textContent);
    expect(facts).toEqual([
      i18n.t("riverCrossing.help.kangaroo"),
      "Mouse, Sparrow, Chick and Hen",
      i18n.t("riverCrossing.help.kangarooOne"),
      i18n.t("riverCrossing.help.kangarooFood"),
      i18n.t("riverCrossing.help.kangarooBoat"),
    ]);
  });

  test("has something to say about everyone", () => {
    useProgress.getState().recordWin(0, { trips: 1, broughtBack: 0 });
    renderGame();
    fireEvent.click(button(catalog));

    const silent = screen
      .getAllByRole<HTMLInputElement>("radio")
      .filter((character) => {
        fireEvent.click(character);

        return screen.queryAllByRole("listitem").length === 0;
      })
      .map((character) => character.ariaLabel);
    expect(silent).toEqual([]);
  });

  test("keeps the game", () => {
    useProgress.getState().recordWin(0, { trips: 1, broughtBack: 0 });
    renderGame();
    fireEvent.click(item("sheep"));
    fireEvent.click(button(catalog));
    choose(i18n.t("riverCrossing.items.wolf"));

    fireEvent.click(button(i18n.t("common.close")));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(item("sheep")).toHaveAccessibleName(
      `${i18n.t("riverCrossing.items.sheep")}: ${i18n.t("riverCrossing.place.boat")}`,
    );
  });
});

test("the weather button comes with the first win", () => {
  const changeWeather = i18n.t("riverCrossing.changeWeather");
  renderGame();
  expect(
    screen.queryByRole("button", { name: changeWeather }),
  ).not.toBeInTheDocument();

  fireEvent.click(item("sheep"));
  sail();
  expect(button(changeWeather)).toBeInTheDocument();
});

test("a saved level that isn't open falls back to the first not yet won", () => {
  useSettings.getState().setAllLevelsOpen(false);
  // Level 5 was won before a reorder put unwon levels in front of it.
  for (const level of [0, 1, 4]) {
    useProgress.getState().recordWin(level, { trips: 99, broughtBack: 0 });
  }
  useLevels.getState().setLevel("riverCrossing", 9);
  renderGame();

  expect(button(levelName(3))).toBeInTheDocument();
});

describe("a link to a level", () => {
  function openAt(search: string) {
    const router = createMemoryRouter(
      [
        { path: "/", element: null },
        { path: paths.riverCrossing, element: <RiverCrossing /> },
      ],
      { initialEntries: ["/", `${paths.riverCrossing}${search}`] },
    );
    render(<RouterProvider router={router} />);

    return router;
  }

  test("opens it, also when locked, and then leaves the address", async () => {
    useSettings.getState().setAllLevelsOpen(false);
    const router = openAt("?level=100&other=1");

    expect(button(levelName(100))).toBeInTheDocument();
    expect(router.state.location.search).toBe("?other=1");

    // Not a step of its own: one step back is out of the game.
    await act(() => router.navigate(-1));
    expect(router.state.location.pathname).toBe("/");
  });

  test("is the level a reload opens", () => {
    openAt("?level=100");
    cleanup();
    renderGame();

    expect(button(levelName(100))).toBeInTheDocument();
  });

  test.each(["0", "9999", "abc", ""])(
    "to no level (%j) opens the one last played",
    (number) => {
      useLevels.getState().setLevel("riverCrossing", 4);
      const router = openAt(`?level=${number}`);

      expect(button(levelName(5))).toBeInTheDocument();
      expect(router.state.location.search).toBe("");
    },
  );
});

test("the level map opens on the current chapter, and looking at another keeps the game", () => {
  useSettings.getState().setAllLevelsOpen(false);
  for (const level of levelsOf(0, LEVELS.length)) {
    useProgress.getState().recordWin(level, { trips: 99, broughtBack: 0 });
  }
  useLevels.getState().setLevel("riverCrossing", 10);
  renderGame();
  const chapter = (range: string) =>
    screen.getByRole("radio", {
      name: new RegExp(`^${i18n.t("levels.levelRange", { range })}:`),
    });
  const map = () => screen.getByRole("dialog");

  fireEvent.click(button(levelName(11)));
  expect(chapter("11–20")).toBeChecked();
  expect(chapter("11–20")).toHaveFocus();
  expect(chapter("21–30")).toBeDisabled();

  fireEvent.click(chapter("1–10"));
  expect(
    within(map()).queryByRole("button", { name: levelName(11) }),
  ).not.toBeInTheDocument();
  expect(useLevels.getState().levels.riverCrossing).toBe(10);

  fireEvent.click(within(map()).getByRole("button", { name: levelName(3) }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(button(levelName(3))).toBeInTheDocument();

  fireEvent.click(button(levelName(3)));
  expect(chapter("1–10")).toBeChecked();
});

test("empty places before the last level are skipped, and can't be tapped", () => {
  const last = LEVELS.length - 1;
  const lastNumber = levelNumberOf(LEVELS, last);
  useLevels.getState().setLevel("riverCrossing", last - 1);
  renderGame();

  fireEvent.click(button(i18n.t("levels.nextLevel")));
  expect(button(levelName(lastNumber))).toBeInTheDocument();
  fireEvent.click(button(i18n.t("levels.previousLevel")));
  expect(button(levelName(last))).toBeInTheDocument();

  fireEvent.click(button(i18n.t("levels.nextLevel")));
  expect(button(i18n.t("levels.nextLevel"))).toBeDisabled();

  fireEvent.click(button(levelName(lastNumber)));
  const onMap = within(screen.getByRole("dialog")).getAllByRole("button");
  const levels = levelsOf(chapterOf(last), LEVELS.length);
  expect(onMap).toHaveLength(levels.length);
  for (const [index, level] of levels.entries()) {
    expect(onMap[index]).toHaveAccessibleName(
      levelName(levelNumberOf(LEVELS, level)),
    );
  }
});

test("a new player can play any level, and close them mid-game", () => {
  useLevels.getState().setLevel("riverCrossing", 11);
  renderGame();
  const nextLevel = button(i18n.t("levels.nextLevel"));
  const chapters = () =>
    screen
      .getAllByRole<HTMLInputElement>("radio")
      .map((chapter) => !chapter.disabled);

  expect(nextLevel).toBeEnabled();
  fireEvent.click(button(levelName(12)));
  expect(chapters()).not.toContain(false);

  // The level in play stays open, the rest are as won: only the first.
  act(() => useSettings.getState().setAllLevelsOpen(false));
  expect(nextLevel).toBeDisabled();
  expect(chapters().slice(0, 3)).toEqual([true, true, false]);
  expect(useProgress.getState().bestWins).toEqual({});
});

describe("after a reload", () => {
  /* Only what was saved is left. */
  async function reload() {
    cleanup();
    await useSavedGame.persist.rehydrate();
    renderGame();
  }

  const openClassic = () => {
    useLevels.getState().setLevel(
      "riverCrossing",
      LEVELS.findIndex(({ id }) => id === "classic"),
    );
    renderGame();
  };
  const place = (kind: "wolf" | "goat" | "cabbage") =>
    item(kind).getAttribute("aria-label")?.split(": ")[1];
  const places = () => [place("wolf"), place("goat"), place("cabbage")];
  const at = (where: "start" | "boat" | "goal") =>
    i18n.t(`riverCrossing.place.${where}`);
  const tripsMade = (count: number) =>
    button(new RegExp(`^${i18n.t("levels.steps", { count })}`));

  test("the game goes on where it was", async () => {
    openClassic();
    fireEvent.click(item("goat"));
    sail();
    sail();
    fireEvent.click(item("cabbage"));

    await reload();
    expect(places()).toEqual([at("start"), at("goal"), at("boat")]);
    expect(tripsMade(2)).toBeInTheDocument();

    // The boat is back at the start too, so it sails the cabbage over.
    sail();
    expect(places()).toEqual([at("start"), at("goal"), at("goal")]);
  });

  test("the weather and the animals look as they did", async () => {
    const savedLooks = () => {
      const { scenery, coats } = useSavedGame.getState().saved?.game ?? {};

      return { scenery, coats };
    };
    openClassic();
    const before = savedLooks();
    expect(before.scenery).toBeDefined();

    await reload();
    // Saved again by the page that just opened.
    fireEvent.click(item("goat"));
    expect(savedLooks()).toEqual(before);
  });

  test.each([0, 1, 2, 3])(
    "budgie %i is the same in the scene, on its sign and in the help",
    async (marking) => {
      const level = LEVELS.findIndex(({ id }) => id === "first-budgie");
      useLevels.getState().setLevel("riverCrossing", level);
      renderGame();
      const { saved } = structuredClone(useSavedGame.getState());
      const budgie = LEVELS[level].items.indexOf("budgie");
      saved!.game.coats.items[budgie].marking = marking;
      cleanup();
      useSavedGame.setState({ saved });
      renderGame();

      const { wing } = budgieFeathersOf(marking);
      const sign = button(new RegExp(i18n.t("riverCrossing.help.budgie")));
      expect(item("budgie").innerHTML).toContain(wing);
      expect(sign.innerHTML).toContain(wing);

      fireEvent.click(sign);
      // Its picture, and both of its wings.
      expect(screen.getByRole("dialog").innerHTML).toContain(wing);
      fireEvent.click(sign);

      fireEvent.click(button(i18n.t("help.button")));
      expect(screen.getByRole("dialog").innerHTML).toContain(wing);
    },
  );

  test("a boat that was sailing is back before the trip", async () => {
    openClassic();
    fireEvent.click(item("goat"));
    fireEvent.click(button(i18n.t("riverCrossing.sail")));

    await reload();
    expect(places()).toEqual([at("start"), at("boat"), at("start")]);
    expect(tripsMade(0)).toBeInTheDocument();
  });

  test("a loss can't be undone", async () => {
    openClassic();
    fireEvent.click(item("goat"));
    sail();
    sail();
    fireEvent.click(item("cabbage"));
    sail();
    // The goat is left with the cabbage.
    sail();
    expect(screen.getByText(i18n.t("result.lost"))).toBeInTheDocument();

    await reload();
    expect(places()).toEqual([at("start"), at("start"), at("start")]);
    expect(tripsMade(0)).toBeInTheDocument();
  });
});
