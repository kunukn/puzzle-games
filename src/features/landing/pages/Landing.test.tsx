import { routes } from "@/app/router";
import { GAMES } from "@/features/landing/games";
import { i18n } from "@/i18n";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";

const host = vi.hoisted(() => ({ isLocalhost: true }));
vi.mock("@/app/isLocalhost", () => ({
  get isLocalhost() {
    return host.isLocalhost;
  },
}));

beforeEach(() => {
  host.isLocalhost = true;
});

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);

  return router;
}

describe.each(GAMES)("landing card for $key on localhost", (game) => {
  const name = i18n.t(`games.${game.key}.name`);

  test("opens the game's page", async () => {
    const router = renderAt("/");

    // A stage tag, if any, is part of the link's name.
    await userEvent.click(screen.getByRole("link", { name: new RegExp(name) }));

    /*
     * A built game's page loads as its own chunk; the router commits the
     * new address only once it has loaded, so wait for the page first.
     */
    expect(await screen.findByRole("heading", { name })).toBeInTheDocument();
    expect(router.state.location.pathname).toBe(game.path);
  });
});

describe.each(GAMES.filter((game) => game.stage === "alpha"))(
  "alpha game $key on the published site",
  (game) => {
    const name = i18n.t(`games.${game.key}.name`);

    beforeEach(() => {
      host.isLocalhost = false;
    });

    test("has no card on the landing page", async () => {
      renderAt("/");

      await screen.findByRole("region", { name: i18n.t("home.gamesLabel") });
      expect(
        screen.queryByRole("link", { name: new RegExp(name) }),
      ).not.toBeInTheDocument();
    });

    test("still opens by its address", async () => {
      const router = renderAt(game.path);

      expect(await screen.findByRole("heading", { name })).toBeInTheDocument();
      expect(router.state.location.pathname).toBe(game.path);
    });
  },
);

test("the published landing page has a card for River Crossing", async () => {
  host.isLocalhost = false;
  renderAt("/");

  expect(
    await screen.findByRole("link", {
      name: new RegExp(i18n.t("games.riverCrossing.name")),
    }),
  ).toBeInTheDocument();
});

describe.each(GAMES.filter((game) => game.stage))("unfinished $key", (game) => {
  test("shows its stage beside its name", async () => {
    renderAt(game.path);

    await screen.findByRole("heading", {
      name: i18n.t(`games.${game.key}.name`),
    });
    expect(
      screen.getByText(i18n.t(`stage.${game.stage!}`)),
    ).toBeInTheDocument();
  });
});

describe.each(GAMES)("the page of $key", (game) => {
  test("has a way home, and no app title", async () => {
    const router = renderAt(game.path);

    await screen.findByRole("heading", {
      level: 1,
      name: i18n.t(`games.${game.key}.name`),
    });
    expect(screen.queryByText(i18n.t("app.title"))).not.toBeInTheDocument();

    await userEvent.click(
      screen.getByRole("link", { name: i18n.t("nav.home") }),
    );
    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: i18n.t("app.title"),
      }),
    ).toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/");
  });
});

test.each(["/", ...GAMES.map((game) => game.path)])(
  "%s has the settings",
  async (path) => {
    renderAt(path);

    expect(
      await screen.findByRole("button", { name: i18n.t("common.settings") }),
    ).toBeInTheDocument();
  },
);

test("an unknown address goes back to the landing page", async () => {
  const router = renderAt("/no-such-game");

  await screen.findByRole("region", { name: i18n.t("home.gamesLabel") });
  expect(router.state.location.pathname).toBe("/");
});
