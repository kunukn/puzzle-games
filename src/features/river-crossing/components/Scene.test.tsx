import { type ItemKind } from "@/features/river-crossing/engine/cast";
import { LEVELS } from "@/features/river-crossing/engine/levels";
import {
  ALERT_DELAY_MS,
  riverCrossingMachine,
  SAIL_MS,
  STRIKE_DELAY_MS,
} from "@/features/river-crossing/engine/machine";
import {
  drawCoats,
  drawSceneryOf,
  type Look,
  type Looks,
} from "@/features/river-crossing/scenery";
import { i18n } from "@/i18n";
import { act, render, screen, within } from "@testing-library/react";
import { createActor } from "xstate";
import { budgieFeathersOf } from "./pictures/budgie";
import { Scene } from "./Scene";

function looksOf(level: number, look: Look = "sunny"): Looks {
  return {
    scenery: drawSceneryOf(look, () => 0),
    coats: drawCoats(level, () => 0),
  };
}

function renderLook(look: Look, level = 0) {
  renderLooks(looksOf(level, look), level);
}

function renderLooks(looks: Looks, level: number) {
  const { context } = createActor(riverCrossingMachine, {
    input: { level },
  }).getSnapshot();

  render(
    <Scene
      context={context}
      looks={looks}
      isPlaying
      isWon={false}
      isSailing={false}
      pointers={null}
      onToggle={() => {}}
      onSail={() => {}}
    />,
  );
}

test.each([
  { levels: "the sides trade places", isTrading: true, shown: 1 },
  { levels: "only the goal has a flag", isTrading: false, shown: 2 },
])(
  "plants at the right end of the start shore, where $levels: $shown of 2",
  ({ isTrading, shown }) => {
    const level = LEVELS.findIndex(
      ({ startAcross }) => (startAcross !== undefined) === isTrading,
    );
    const { scenery, coats } = looksOf(level);
    // At the left end, and where the flag would be.
    const decorations = [0.05, 0.95].map((x) => ({
      kind: "stone" as const,
      shore: "start" as const,
      x,
      depth: 1,
    }));

    renderLooks({ scenery: { ...scenery, decorations }, coats }, level);
    expect(screen.getAllByTestId("decoration")).toHaveLength(shown);
  },
);

// The roof is only a picture, without a role or a name to find it by.
test.each<Look>([
  "rain",
  "storm",
  "snow",
  "snowyMorning",
  "slowSnow",
  "slowSnowyMorning",
])("the boat has a roof in %s", (look) => {
  renderLook(look);
  expect(screen.getByTestId("boat-roof")).toBeInTheDocument();
});

test.each<Look>(["morning", "sunny", "afternoon", "cloudy"])(
  "the boat has no roof when it is %s",
  (look) => {
    renderLook(look);
    expect(screen.queryByTestId("boat-roof")).not.toBeInTheDocument();
  },
);

const DRY_LOOKS: Look[] = ["morning", "sunny", "afternoon", "cloudy"];
const WET_LOOKS: Look[] = ["rain", "storm"];
const SNOWY_LOOKS: Look[] = [
  "snow",
  "snowyMorning",
  "slowSnow",
  "slowSnowyMorning",
];

/* Who minds the weather, and in which. In any other it would look like a clue (0007). */
const WEATHER_LOOKS: { kind: ItemKind; testId: string; looks: Look[] }[] = [
  { kind: "elephant", testId: "winter-look", looks: SNOWY_LOOKS },
  { kind: "cow", testId: "winter-look", looks: SNOWY_LOOKS },
  { kind: "cow", testId: "rain-look", looks: WET_LOOKS },
  { kind: "cat", testId: "rain-look", looks: WET_LOOKS },
];

describe.each(WEATHER_LOOKS)(
  "the $kind's $testId",
  ({ kind, testId, looks }) => {
    // With only one of those who mind the weather, so that the look is its own.
    const level = LEVELS.findIndex(
      ({ items }) =>
        items
          .filter((item) => WEATHER_LOOKS.some((other) => other.kind === item))
          .join() === kind,
    );

    test.each([...DRY_LOOKS, ...WET_LOOKS, ...SNOWY_LOOKS])("in %s", (look) => {
      renderLook(look, level);
      expect(screen.queryAllByTestId(testId)).toHaveLength(
        looks.includes(look) ? 1 : 0,
      );
    });
  },
);

test.each([0, 1, 2, 3])(
  "budgie %i flies with wings of its own colour",
  (marking) => {
    const level = LEVELS.findIndex(({ id }) => id === "first-budgie");
    const { items } = LEVELS[level];
    const actor = createActor(riverCrossingMachine, {
      input: { level },
    }).start();
    actor.send({ type: "TOGGLE", item: items.indexOf("sheep") });
    actor.send({ type: "SAIL" });
    const looks = looksOf(level);
    looks.coats.items[items.indexOf("budgie")].marking = marking;

    render(
      <Scene
        context={actor.getSnapshot().context}
        looks={looks}
        isPlaying
        isWon={false}
        isSailing
        pointers={null}
        onToggle={() => {}}
        onSail={() => {}}
      />,
    );

    const { wing, farWing } = budgieFeathersOf(marking);
    const colours = screen
      .getAllByTestId("wings")
      .map((wings) => wings.querySelector("path")?.getAttribute("fill"));
    expect(colours).toEqual([farWing, wing]);
  },
);

test("two cows wear different beanies", () => {
  renderLook(
    "snow",
    LEVELS.findIndex(({ id }) => id === "lion-two-cows"),
  );
  const [first, second] = screen.getAllByTestId("winter-look");

  expect(first.innerHTML).not.toBe(second.innerHTML);
});

/* A shut eye is another drawing, without this part. */
function countOpenEyes() {
  const owl = screen.getByRole("button", {
    name: new RegExp(`^${i18n.t("riverCrossing.items.owl")}`),
  });

  return owl.querySelectorAll('[data-part="open-eye"]').length;
}

/* A level played by its machine; `show` draws where it has got to. */
function playLevel(id: string) {
  const level = LEVELS.findIndex((config) => config.id === id);
  const actor = createActor(riverCrossingMachine, { input: { level } });
  actor.start();
  const looks = looksOf(level);
  const scene = () => (
    <Scene
      context={actor.getSnapshot().context}
      looks={looks}
      isPlaying
      isWon={false}
      isSailing={false}
      pointers={null}
      onToggle={() => {}}
      onSail={() => {}}
    />
  );
  const { rerender } = render(scene());

  return { actor, show: () => rerender(scene()) };
}

test("a post guards the captain only while a dangerous animal is aboard", () => {
  const { actor, show } = playLevel("lion-and-wolves");
  const { items } = LEVELS[actor.getSnapshot().context.level];
  const tap = (kind: ItemKind) => {
    actor.send({ type: "TOGGLE", item: items.indexOf(kind) });
    show();
  };
  const countPosts = () => screen.queryAllByTestId("boat-barrier").length;
  // With the lion ashore.
  expect(countPosts()).toBe(0);

  tap("sheep");
  expect(countPosts()).toBe(0);

  tap("lion");
  expect(countPosts()).toBe(1);

  tap("lion");
  expect(countPosts()).toBe(0);
});

describe("home spots", () => {
  const nameOf = (kind: ItemKind) =>
    screen
      .getByRole("button", {
        name: new RegExp(`^${i18n.t(`riverCrossing.items.${kind}`)}`),
      })
      .getAttribute("aria-label");

  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  const countSpots = () => screen.queryAllByTestId("home-spot").length;

  test("wait on both shores for who belongs there, until they are there", () => {
    const { actor, show } = playLevel("trade-classic");
    const { items } = LEVELS[actor.getSnapshot().context.level];
    const home = i18n.t("riverCrossing.place.home");
    const ferry = (kind: ItemKind) => {
      actor.send({ type: "TOGGLE", item: items.indexOf(kind) });
      actor.send({ type: "SAIL" });
      act(() => vi.advanceTimersByTime(SAIL_MS));
      show();
    };
    // The sheep's, and those of the wolf and the corn.
    expect(countSpots()).toBe(3);
    expect(nameOf("corn")).not.toContain(home);

    ferry("corn");
    expect(countSpots()).toBe(2);
    expect(nameOf("corn")).toContain(home);
    // On the start shore, where the corn came from, but not where it belongs.
    expect(nameOf("wolf")).not.toContain(home);

    ferry("sheep");
    expect(countSpots()).toBe(1);
    expect(nameOf("sheep")).toContain(home);

    ferry("wolf");
    expect(countSpots()).toBe(0);
  });

  test("aren't there when everyone crosses the same way", () => {
    playLevel("classic");
    expect(screen.queryByTestId("home-spot")).not.toBeInTheDocument();
  });
});

describe("a loss", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

  test("the owl sleeps until the boat has left it with two others", () => {
    const { actor, show } = playLevel("two-cats-owl");
    const cat = 0;
    expect(countOpenEyes()).toBe(0);

    actor.send({ type: "TOGGLE", item: cat });
    show();
    expect(countOpenEyes()).toBe(0);

    actor.send({ type: "TOGGLE", item: cat });
    actor.send({ type: "SAIL" });
    show();
    expect(countOpenEyes()).toBe(0);

    // It wakes under the sign, and only then takes off.
    wait(ALERT_DELAY_MS);
    expect(countOpenEyes()).toBe(2);
    expect(screen.getByTestId("alert-sign")).toBeInTheDocument();
    expect(screen.queryByTestId("wings")).not.toBeInTheDocument();

    wait(STRIKE_DELAY_MS - ALERT_DELAY_MS);
    expect(screen.getByTestId("wings")).toBeInTheDocument();
    expect(screen.queryByTestId("alert-sign")).not.toBeInTheDocument();
  });

  test("the lion's roar wakes the owl, and then it takes off", () => {
    const { actor, show } = playLevel("lion-wolves-owl");

    actor.send({ type: "SAIL" });
    show();
    expect(countOpenEyes()).toBe(0);

    wait(ALERT_DELAY_MS);
    expect(countOpenEyes()).toBe(2);
    expect(screen.queryByTestId("wings")).not.toBeInTheDocument();

    wait(STRIKE_DELAY_MS - ALERT_DELAY_MS);
    expect(countOpenEyes()).toBe(2);
    expect(screen.getByTestId("wings")).toBeInTheDocument();
  });

  test("the owl sleeps through what others do", () => {
    // A hen eats the corn.
    const { actor, show } = playLevel("corn-hens-owl");

    actor.send({ type: "SAIL" });
    show();
    wait(ALERT_DELAY_MS);
    expect(screen.getByTestId("alert-sign")).toBeInTheDocument();
    expect(countOpenEyes()).toBe(0);

    wait(STRIKE_DELAY_MS - ALERT_DELAY_MS);
    expect(countOpenEyes()).toBe(0);
  });

  test("the sign is on the one who strikes, and gone on starting over", () => {
    const { actor, show } = playLevel("classic");
    const wolf = new RegExp(`^${i18n.t("riverCrossing.items.wolf")}`);

    actor.send({ type: "SAIL" });
    show();
    wait(ALERT_DELAY_MS);
    expect(
      within(screen.getByRole("button", { name: wolf })).getByTestId(
        "alert-sign",
      ),
    ).toBeInTheDocument();

    actor.send({ type: "START" });
    show();
    wait(STRIKE_DELAY_MS);
    expect(screen.queryByTestId("alert-sign")).not.toBeInTheDocument();
  });
});
