import { LEVELS } from "@/features/river-crossing/logic";
import { riverCrossingMachine } from "@/features/river-crossing/machine";
import { drawSceneryOf, type Look } from "@/features/river-crossing/scenery";
import { i18n } from "@/i18n";
import { render, screen } from "@testing-library/react";
import { createActor } from "xstate";
import { Scene } from "./Scene";

function renderLook(look: Look) {
  const { context } = createActor(riverCrossingMachine, {
    input: { level: 0 },
  }).getSnapshot();

  render(
    <Scene
      context={{ ...context, scenery: drawSceneryOf(look, () => 0) }}
      isPlaying
      isWon={false}
      isSailing={false}
      pointers={null}
      onToggle={() => {}}
      onSail={() => {}}
    />,
  );
}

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

/* A shut eye is another drawing, without this part. */
function countOpenEyes() {
  const owl = screen.getByRole("button", {
    name: new RegExp(`^${i18n.t("riverCrossing.items.owl")}`),
  });

  return owl.querySelectorAll('[data-part="eyes"]').length;
}

test("the owl sleeps until the boat leaves it with two others", () => {
  const level = LEVELS.findIndex(({ id }) => id === "two-cats-owl");
  const actor = createActor(riverCrossingMachine, { input: { level } });
  actor.start();
  const scene = () => (
    <Scene
      context={actor.getSnapshot().context}
      isPlaying
      isWon={false}
      isSailing={false}
      pointers={null}
      onToggle={() => {}}
      onSail={() => {}}
    />
  );
  const [cat] = LEVELS[level].items.keys();

  const { rerender } = render(scene());
  expect(screen.queryByTestId("owl-wings")).not.toBeInTheDocument();
  expect(countOpenEyes()).toBe(0);

  actor.send({ type: "TOGGLE", item: cat });
  rerender(scene());
  expect(countOpenEyes()).toBe(0);

  actor.send({ type: "TOGGLE", item: cat });
  actor.send({ type: "SAIL" });
  rerender(scene());
  expect(countOpenEyes()).toBe(2);
  expect(screen.getByTestId("owl-wings")).toBeInTheDocument();
});
