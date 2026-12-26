import { i18n, loadLanguage } from "@/i18n";
import { act, render, waitFor } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { routes } from "./router";
import { GAME_PAGES, HOME_PAGE } from "./seo";

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);

  return router;
}

/* On localhost, as here, the title starts with "(local) ". */
function readTitle() {
  return document.title.replace("(local) ", "");
}

afterEach(async () => {
  await act(() => i18n.changeLanguage("en"));
});

/* Search engines read both: seo.ts in the file, then what the app sets. */
test.each([HOME_PAGE, ...GAME_PAGES])(
  "$path has the title that search engines were given",
  async ({ path, title }) => {
    renderAt(path);

    await waitFor(() => expect(readTitle()).toBe(title));
  },
);

test("the title follows the page and the language", async () => {
  await loadLanguage("da");
  const router = renderAt("/");
  await waitFor(() => expect(readTitle()).toBe(HOME_PAGE.title));

  await act(() => i18n.changeLanguage("da"));
  expect(readTitle()).toBe("Puslo — Tænkespil for børn");

  await act(() => router.navigate("/river-crossing"));
  await waitFor(() => expect(readTitle()).toBe("Over floden — Puslo"));
});
