import { HelpButton } from "@/features/game-shell/components/HelpButton";
import { LEVELS } from "@/features/treasure-dig/logic";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { TreasureDigHelp } from "./TreasureDigHelp";

async function openHelp(level: number) {
  render(
    <HelpButton title="Treasure Dig">
      <TreasureDigHelp level={level} />
    </HelpButton>,
  );
  await userEvent.click(screen.getByRole("button", { name: "How to play" }));
}

describe("TreasureDigHelp", () => {
  it("explains the arrow on the first level, without fading the chest", async () => {
    await openHelp(0);

    const figure = screen.getByRole("figure");
    expect(figure).toHaveTextContent("The arrow points to the chest");
    // The example's chest must be where the arrow points: not faded out.
    const chestSquare = figure.querySelector(
      "svg[viewBox='0 0 24 22']",
    )?.parentElement;
    expect(chestSquare).not.toHaveClass("opacity-30");
    expect(figure.querySelector(".bg-amber-800")).not.toHaveClass("opacity-30");
    expect(figure.querySelectorAll(".opacity-30").length).toBeGreaterThan(0);
  });

  it("explains the dots on the later levels, with the chest on the lit ring", async () => {
    await openHelp(2);

    const figure = screen.getByRole("figure");
    expect(figure).toHaveTextContent("Dots: steps to the chest");
    const chestSquare = figure.querySelector(
      "svg[viewBox='0 0 24 22']",
    )?.parentElement;
    expect(chestSquare).toHaveClass("ring-orange-500");
  });

  it("explains an old map with both kinds of clue, and its own star", async () => {
    await openHelp(LEVELS.findIndex(({ id }) => id === "old-arrow-and-dots"));

    const figure = screen.getByRole("figure");
    expect(figure).toHaveTextContent("The arrow points to the chest");
    expect(figure).toHaveTextContent("Dots: steps to the chest");
    // Where the clues cross: on a lit ring, and not faded by the arrow.
    const chestSquare = figure.querySelector(
      "svg[viewBox='0 0 24 22']",
    )?.parentElement;
    expect(chestSquare).toHaveClass("ring-orange-500");
    expect(chestSquare).not.toHaveClass("opacity-30");
    expect(screen.getByText(/first try/)).toBeInTheDocument();
  });

  it("explains the palms, with the chest beside one and on the lit ring", async () => {
    await openHelp(LEVELS.findIndex(({ palmCount }) => palmCount));

    const figure = screen.getByRole("figure");
    expect(figure).toHaveTextContent("The chest is beside a palm");
    // The palms: more than one, as any of them will do.
    const palms = figure.querySelectorAll("svg[viewBox='0 0 24 24']");
    expect(palms).toHaveLength(2);
    const chestSquare = figure.querySelector(
      "svg[viewBox='0 0 24 22']",
    )?.parentElement;
    expect(chestSquare).toHaveClass("ring-orange-500");
    expect(chestSquare).not.toHaveClass("opacity-30");
  });
});
