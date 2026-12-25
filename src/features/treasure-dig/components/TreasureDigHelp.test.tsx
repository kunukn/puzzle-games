import { HelpButton } from "@/features/game-shell/components/HelpButton";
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
  it("explains the arrow on the 1-star level, without fading the chest", async () => {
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

  it("explains the dots on the 2- and 3-star levels, with the chest on the lit ring", async () => {
    await openHelp(2);

    const figure = screen.getByRole("figure");
    expect(figure).toHaveTextContent("Dots: steps to the chest");
    const chestSquare = figure.querySelector(
      "svg[viewBox='0 0 24 22']",
    )?.parentElement;
    expect(chestSquare).toHaveClass("ring-orange-500");
  });
});
