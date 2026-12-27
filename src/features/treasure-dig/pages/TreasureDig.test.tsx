import { i18n } from "@/i18n";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { TreasureDig } from "./TreasureDig";

afterEach(() => {
  vi.restoreAllMocks();
});

test("a game can be started over halfway", async () => {
  // Nothing filled in means 0: the treasure is in the first square.
  vi.spyOn(crypto, "getRandomValues").mockImplementation((array) => array);
  render(
    <MemoryRouter>
      <TreasureDig />
    </MemoryRouter>,
  );
  const name = i18n.t("treasureDig.square", { row: 2, column: 2 });

  await userEvent.click(screen.getByRole("button", { name }));
  expect(screen.queryByRole("button", { name })).not.toBeInTheDocument();

  await userEvent.click(
    screen.getByRole("button", { name: i18n.t("treasureDig.newGame") }),
  );
  expect(screen.getByRole("button", { name })).toBeEnabled();
});
