import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { RiverIconsPage } from "./RiverIconsPage";

test("picking an animal scrolls to its first marking, also when picked again", async () => {
  const user = userEvent.setup();
  const scrolledTo: (string | null)[] = [];
  // jsdom has no scrollIntoView.
  Element.prototype.scrollIntoView = function (this: Element) {
    scrolledTo.push(this.textContent);
  };
  render(<RiverIconsPage />, { wrapper: MemoryRouter });
  const list = screen.getByRole("combobox", { name: "Go to" });

  await user.selectOptions(list, "kangaroo");
  await user.selectOptions(list, "kangaroo");

  expect(scrolledTo).toEqual(["kangaroo, 1", "kangaroo, 1"]);
});
