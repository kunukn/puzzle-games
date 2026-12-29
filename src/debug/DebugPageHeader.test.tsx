import { paths } from "@/app/paths";
import { routes } from "@/app/router";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";

const subpages = Object.values(paths).filter((path) =>
  path.startsWith(`${paths.debug}/`),
);

/* A new debug page is included by itself, so none can forget the header. */
test.each(subpages)(
  "%s links back to all debug pages",
  async (path) => {
    const router = createMemoryRouter(routes, { initialEntries: [path] });
    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole(
        "link",
        { name: "All debug pages" },
        { timeout: 10_000 },
      ),
    ).toHaveAttribute("href", paths.debug);
  },
  15_000,
);
