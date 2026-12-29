/*
 * Regenerates the cards that shared links show (og:image, src/app/seo.ts), one
 * for the landing page and one per game, from the real game: it starts Vite,
 * opens a River Crossing level in headless Chromium, puts someone in the boat
 * and lays a picture of the scene beside the name.
 * Run it after a visible change to the scene, the animals or the logo.
 *
 *   pnpm social-preview
 *
 * The build adds each picture's hash to its address, so sites that keep previews
 * for weeks fetch the new one.
 */
import { chromium, type Browser } from "@playwright/test";
import { readFileSync, writeFileSync } from "node:fs";
import { createServer, type ViteDevServer } from "vite";
import { paths } from "../src/app/paths.ts";
import {
  GAME_PAGES,
  HOME_PAGE,
  SOCIAL_IMAGE_SIZE,
  type SeoPage,
} from "../src/app/seo.ts";

type SceneSetup = {
  levelId: string;
  /* Who gets in the boat, by English name. A safe first trip, or it teaches a loss. */
  passengers: readonly string[];
  /* Draws a sunny day. Another number is another look and line-up. */
  seed: number;
};

/* By page. Keep the picture's `alt` in seo.ts true to it. */
const SCENES: Partial<Record<SeoPage["path"], SceneSetup>> = {
  [paths.home]: { levelId: "classic", passengers: ["Sheep"], seed: 12 },
  // More animals than on the landing page's card, to tell the two apart.
  [paths.riverCrossing]: {
    levelId: "farm",
    passengers: ["Sheep", "Hen"],
    seed: 12,
  },
};

async function captureScene(
  browser: Browser,
  server: ViteDevServer,
  { levelId, passengers, seed }: SceneSetup,
) {
  const url = server.resolvedUrls?.local[0];
  if (!url) throw new Error("Vite didn't report a URL");

  // Through Vite, which knows the `@/` alias.
  const { LEVELS } = await server.ssrLoadModule(
    "/src/features/river-crossing/engine/logic.ts",
  );
  const level = LEVELS.findIndex(({ id }: { id: string }) => id === levelId);
  if (level < 0) throw new Error(`No level "${levelId}"`);

  /*
   * Upright, for a scene that is about as wide as it is high. At 393px, Chromium
   * cuts a sliver off the round pictures; look at their edges after a change.
   */
  const page = await browser.newPage({
    viewport: { width: 400, height: 860 },
    deviceScaleFactor: 3,
    locale: "en-US",
    reducedMotion: "reduce",
  });
  await page.addInitScript(
    ({ level, seed }) => {
      localStorage.setItem(
        "puzzle:levels",
        JSON.stringify({
          state: { levels: { riverCrossing: level } },
          version: 1,
        }),
      );
      // The same draws every run, so the picture changes only with the game.
      let state = seed;
      crypto.getRandomValues = (array) => {
        for (let index = 0; index < array!.byteLength / 4; index++) {
          state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
          (array as unknown as Uint32Array)[index] = state >>> 8;
        }

        return array;
      };
    },
    { level, seed },
  );
  await page.goto(`${url}river-crossing`);
  for (const name of passengers) {
    await page.getByRole("button", { name: new RegExp(`^${name}:`) }).click();
    await page
      .getByRole("button", { name: new RegExp(`^${name}: in the boat`) })
      .waitFor();
  }

  return page
    .getByRole("region", { name: "River", exact: true })
    .screenshot({ animations: "disabled" });
}

/* The card's text is for link previews, so English only. */
function cardText(page: SeoPage) {
  const logo = readFileSync("public/favicon.svg", "utf8");

  if (page === HOME_PAGE)
    return `<div class="brand">${logo}<h1>${page.heading}</h1></div>
    <p>${page.title.split(" — ")[1]}</p>
    <p class="url">puslo.app</p>`;

  return `<div class="brand small">${logo}<span>${HOME_PAGE.heading}</span></div>
    <h1>${page.heading}</h1>
    <p class="url">puslo.app${page.path}</p>`;
}

function cardHtml(page: SeoPage, scene: Buffer) {
  const { width, height } = SOCIAL_IMAGE_SIZE;

  return `<!doctype html>
<html><head><style>
  * { box-sizing: border-box; margin: 0; }
  body {
    width: ${width}px; height: ${height}px; overflow: hidden;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 48px 0 80px;
    font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
    color: #020617; background: #f1f5f9;
  }
  .brand { display: flex; align-items: center; gap: 28px; }
  .brand svg { width: 112px; height: 112px; }
  .small { gap: 18px; margin-bottom: 36px; font-size: 48px; font-weight: 700; }
  .small svg { width: 72px; height: 72px; }
  h1 { font-size: 112px; font-weight: 800; letter-spacing: -0.03em; line-height: 1; }
  p { margin-top: 40px; font-size: 44px; font-weight: 700; }
  h1 + .url { margin-top: 36px; }
  .url { margin-top: 20px; font-size: 32px; font-weight: 600; color: #334155; }
  img { height: 544px; border-radius: 32px; }
</style></head><body>
  <div>
    ${cardText(page)}
  </div>
  <img src="data:image/png;base64,${scene.toString("base64")}">
</body></html>`;
}

const server = await createServer({
  logLevel: "error",
  server: { port: 5199, strictPort: false },
});
await server.listen();
const browser = await chromium.launch();

try {
  for (const page of [HOME_PAGE, ...GAME_PAGES]) {
    const setup = SCENES[page.path];
    if (!setup) throw new Error(`No scene for ${page.path}`);

    const scene = await captureScene(browser, server, setup);
    const card = await browser.newPage({ viewport: SOCIAL_IMAGE_SIZE });
    await card.setContent(cardHtml(page, scene));
    const output = `public/${page.image.file}`;
    writeFileSync(output, await card.screenshot());
    console.log(`Wrote ${output}`);
  }
} finally {
  await browser.close();
  await server.close();
}
