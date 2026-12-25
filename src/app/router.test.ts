import { paths } from "./paths";
import { routes } from "./router";

/* paths.ts is written by hand, so check it against the files in src/pages/. */
test("paths.ts and src/pages/ list the same addresses", () => {
  const pagePaths = routes[0]
    .children!.map((route) => (route.index ? "/" : route.path))
    .filter((path) => path !== "*");

  expect(pagePaths.toSorted()).toEqual(Object.values(paths).toSorted());
});
