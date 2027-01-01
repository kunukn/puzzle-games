import { GAMES } from "@/features/landing/games";
import { LEVELS } from "@/features/river-crossing/engine/levels";
import { LANGUAGES } from "@/i18n/languages";
import vercelConfig from "../../vercel.json";
import { GAME_PAGES, headTags, HOME_PAGE, noscriptText } from "./seo";

/* A game added to the landing page would otherwise be missing from search. */
test("every game has a search page once out of alpha, and no other does", () => {
  const published = GAMES.filter(({ stage }) => stage !== "alpha").map(
    ({ path }) => path,
  );

  expect(GAME_PAGES.map(({ path }) => path).toSorted()).toEqual(
    published.toSorted(),
  );
});

/* Without its rewrite, a game's address serves the landing page's texts. */
test.each(GAME_PAGES)("vercel.json serves $path its own file", ({ path }) => {
  const rewrite = vercelConfig.rewrites.find(({ source }) =>
    new RegExp(`^${source}$`).test(path),
  );

  expect(rewrite?.destination).toBe(`${path}/index.html`);
});

test("the texts are right about the number of levels and languages", () => {
  const riverCrossing = GAME_PAGES.find(
    ({ path }) => path === "/river-crossing",
  );

  /* A round number, so that new levels don't change the text. */
  const atLeast = riverCrossing?.description.match(/(\d+)\+ levels/)?.[1];

  expect(Number(atLeast)).toBeLessThanOrEqual(LEVELS.length);
  expect(HOME_PAGE.description).toContain(`${LANGUAGES.length} languages`);
});

test("every page has a link preview picture of its own", () => {
  const files = [HOME_PAGE, ...GAME_PAGES].map(({ image }) => image.file);

  expect(new Set(files).size).toBe(files.length);
  for (const page of [HOME_PAGE, ...GAME_PAGES]) {
    expect(headTags(page, "1")).toContain(`/${page.image.file}?v=1"`);
  }
});

/* Search results cut off a longer one. */
test.each([HOME_PAGE, ...GAME_PAGES])(
  "the description of $path fits in a search result",
  ({ description }) => {
    expect(description.length).toBeLessThanOrEqual(160);
  },
);

test("a quote or a tag in a text can't break out of the page's HTML", () => {
  const text = `Say "hi" </script><b>`;
  const page = { ...HOME_PAGE, title: text, description: text, heading: text };
  const html = new DOMParser().parseFromString(
    `<head>${headTags(page, "1")}</head><body>${noscriptText(page)}</body>`,
    "text/html",
  );
  const description = html.querySelector('meta[name="description"]');
  const data = html.querySelector('script[type="application/ld+json"]');

  expect(html.title).toBe(text);
  expect(description?.getAttribute("content")).toBe(text);
  expect(JSON.parse(data!.textContent!).description).toBe(text);
  expect(html.querySelector("h1")?.textContent).toBe(text);
  expect(html.querySelector("b")).toBeNull();
});
