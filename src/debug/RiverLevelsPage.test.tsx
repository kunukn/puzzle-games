import { levelNumberOf } from "@/features/game-shell/levels";
import { LEVELS } from "@/features/river-crossing/engine/logic";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { RiverLevelsPage } from "./RiverLevelsPage";

test("the filter shows only the levels with that animal, by their own numbers", async () => {
  const user = userEvent.setup();
  render(<RiverLevelsPage />, { wrapper: MemoryRouter });
  const filter = screen.getByRole("combobox", { name: "With" });

  await user.selectOptions(filter, "lion");

  const lionLevels = LEVELS.flatMap(({ id, items }, level) =>
    items.includes("lion") ? [`${levelNumberOf(LEVELS, level)}${id},`] : [],
  );
  const shown = screen.getAllByRole("listitem");
  expect(shown).toHaveLength(lionLevels.length);
  for (const [index, start] of lionLevels.entries()) {
    expect(shown[index].textContent.startsWith(start)).toBe(true);
  }

  await user.selectOptions(filter, "anyone");

  expect(screen.getAllByRole("listitem")).toHaveLength(LEVELS.length);
});
