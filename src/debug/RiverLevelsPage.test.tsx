import { paths } from "@/app/paths";
import { levelNumberOf, linkedLevel } from "@/features/game-shell/levels";
import type { ItemKind } from "@/features/river-crossing/engine/cast";
import { LEVELS } from "@/features/river-crossing/engine/levels";
import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, MemoryRouter, RouterProvider } from "react-router";
import { RiverLevelsPage } from "./RiverLevelsPage";

/* How the row of each level that fits starts: its own number, then its id. */
function rowStartsOf(
  fits: (items: readonly ItemKind[], score: number) => boolean,
) {
  return LEVELS.flatMap(({ id, items, score }, level) =>
    fits(items, score) ? [`${levelNumberOf(LEVELS, level)}${id},`] : [],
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

test("the difficulty has a lowest and a highest, both included, beside who is picked", async () => {
  const user = userEvent.setup();
  const router = createMemoryRouter(
    [{ path: "/", element: <RiverLevelsPage /> }],
    // Two of its levels score exactly 3 and 9.
    { initialEntries: ["/?with=lion"] },
  );
  const { unmount } = render(<RouterProvider router={router} />);

  // Half a step each: from 1 to 3, and from 16 to 9.
  act(() => screen.getByRole("slider", { name: "Minimum" }).focus());
  await user.keyboard("{ArrowRight>4/}");
  act(() => screen.getByRole("slider", { name: "Maximum" }).focus());
  await user.keyboard("{ArrowLeft>14/}");

  expect(screen.getByText("Difficulty: 3 to 9")).toBeInTheDocument();
  const expected = rowStartsOf(
    (items, score) => items.includes("lion") && score >= 3 && score <= 9,
  );
  expect(shownRowStarts()).toEqual(expected);

  // Read from the address again, as on the way back from a level.
  unmount();
  render(<RouterProvider router={router} />);
  expect(shownRowStarts()).toEqual(expected);
});

test("seats and trips each show any of the numbers picked, and both must fit", async () => {
  const user = userEvent.setup();
  const router = createMemoryRouter([
    { path: "/", element: <RiverLevelsPage /> },
  ]);
  const { unmount } = render(<RouterProvider router={router} />);
  const seatsFilter = within(screen.getByRole("group", { name: "Seats" }));
  const tripsFilter = within(screen.getByRole("group", { name: "Trips" }));
  const rowStartsWith = (seats: number[], trips: number[]) =>
    LEVELS.flatMap((level, index) =>
      seats.includes(level.seats) && trips.includes(level.minTrips)
        ? [`${levelNumberOf(LEVELS, index)}${level.id},`]
        : [],
    );

  await user.click(seatsFilter.getByRole("checkbox", { name: "2" }));
  await user.click(tripsFilter.getByRole("checkbox", { name: "7" }));
  expect(shownRowStarts()).toEqual(rowStartsWith([2], [7]));

  await user.click(seatsFilter.getByRole("checkbox", { name: "3" }));
  await user.click(tripsFilter.getByRole("checkbox", { name: "9" }));
  const expected = rowStartsWith([2, 3], [7, 9]);
  expect(shownRowStarts()).toEqual(expected);

  // Read from the address again, as on the way back from a level.
  unmount();
  render(<RouterProvider router={router} />);
  expect(shownRowStarts()).toEqual(expected);
});

test.each([
  ["from=3&to=8.5", "Age: 5+ to 10+"],
  ["from=5&to=6.5", "Age: 8+"],
])("%s is for %s", (search, ages) => {
  render(
    <MemoryRouter initialEntries={[`/?${search}`]}>
      <RiverLevelsPage />
    </MemoryRouter>,
  );

  expect(screen.getByText(ages)).toBeInTheDocument();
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
