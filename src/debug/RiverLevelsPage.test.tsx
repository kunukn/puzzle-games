import { paths } from "@/app/paths";
import { levelNumberOf, linkedLevel } from "@/features/game-shell/levels";
import type { ItemKind } from "@/features/river-crossing/engine/cast";
import { LEVELS } from "@/features/river-crossing/engine/logic";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, MemoryRouter, RouterProvider } from "react-router";
import { RiverLevelsPage } from "./RiverLevelsPage";

/* How the row of each level that fits starts: its own number, then its id. */
function rowStartsOf(fits: (items: readonly ItemKind[]) => boolean) {
  return LEVELS.flatMap(({ id, items }, level) =>
    fits(items) ? [`${levelNumberOf(LEVELS, level)}${id},`] : [],
  );
}

function shownRowStarts() {
  return screen
    .queryAllByRole("listitem")
    .map(({ textContent }) =>
      textContent.slice(0, textContent.indexOf(",") + 1),
    );
}

test("the filter shows the levels with all, or any, of those picked", async () => {
  const user = userEvent.setup();
  render(<RiverLevelsPage />, { wrapper: MemoryRouter });
  const match = screen.getByRole("combobox", { name: "With" });

  await user.click(screen.getByRole("checkbox", { name: "wolf" }));
  expect(shownRowStarts()).toEqual(
    rowStartsOf((items) => items.includes("wolf")),
  );

  await user.click(screen.getByRole("checkbox", { name: "dog" }));
  expect(shownRowStarts()).toEqual(
    rowStartsOf((items) => items.includes("wolf") && items.includes("dog")),
  );

  await user.selectOptions(match, "any of (or)");
  expect(shownRowStarts()).toEqual(
    rowStartsOf((items) => items.includes("wolf") || items.includes("dog")),
  );
});

test("each level is a link that opens it, and the filter is there on the way back", async () => {
  const user = userEvent.setup();
  const router = createMemoryRouter(
    [
      { path: paths.debugRiverLevels, element: <RiverLevelsPage /> },
      { path: paths.riverCrossing, element: null },
    ],
    { initialEntries: [paths.debugRiverLevels] },
  );
  render(<RouterProvider router={router} />);

  await user.click(screen.getByRole("checkbox", { name: "wolf" }));
  await user.click(screen.getByRole("checkbox", { name: "dog" }));
  const filtered = shownRowStarts();
  await user.click(screen.getAllByRole("link", { name: /seats/ })[0]);

  const { pathname, search } = router.state.location;
  expect(pathname).toBe(paths.riverCrossing);
  const level = linkedLevel(LEVELS, new URLSearchParams(search));
  expect(level).toBeDefined();
  expect(filtered[0]).toContain(LEVELS[level!].id);

  await act(() => router.navigate(-1));

  expect(shownRowStarts()).toEqual(filtered);
});

test("with nobody picked, every level shows, also for any of", async () => {
  const user = userEvent.setup();
  render(<RiverLevelsPage />, { wrapper: MemoryRouter });

  await user.selectOptions(
    screen.getByRole("combobox", { name: "With" }),
    "any of (or)",
  );

  expect(screen.getAllByRole("listitem")).toHaveLength(LEVELS.length);
});
