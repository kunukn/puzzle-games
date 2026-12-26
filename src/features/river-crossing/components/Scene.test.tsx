import { riverCrossingMachine } from "@/features/river-crossing/machine";
import { drawSceneryOf, type Look } from "@/features/river-crossing/scenery";
import "@/i18n";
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
