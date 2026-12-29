/*
 * Regenerates public/social-preview.png, the card that shared links show
 * (og:image, src/app/seo.ts), from the real game: it starts Vite, opens River
 * Crossing's classic level in headless Chromium, puts the sheep in the boat
 * and lays a picture of the scene beside the name.
 * Run it after a visible change to the scene, the animals or the logo.
 *
 *   pnpm social-preview
 *
 * The build adds the picture's hash to its address, so sites that keep previews
 * for weeks fetch the new one.
 */
import { chromium, type Browser } from "@playwright/test";
import { readFileSync, writeFileSync } from "node:fs";
import { createServer, type ViteDevServer } from "vite";
import { HOME_PAGE, SOCIAL_IMAGE } from "../src/app/seo.ts";

const OUTPUT = `public/${SOCIAL_IMAGE.file}`;
const LEVEL_ID = "classic";
/* Draws a sunny day. Another number is another look and line-up. */
const SEED = 12;

async function captureScene(browser: Browser, server: ViteDevServer) {
  const url = server.resolvedUrls?.local[0];
  if (!url) throw new Error("Vite didn't report a URL");

  // Through Vite, which knows the `@/` alias.
  const { LEVELS } = await server.ssrLoadModule(
    "/src/features/river-crossing/engine/logic.ts",
  );
  const level = LEVELS.findIndex(({ id }: { id: string }) => id === LEVEL_ID);
  if (level < 0) throw new Error(`No level "${LEVEL_ID}"`);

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
    { level, seed: SEED },
  );
  await page.goto(`${url}river-crossing`);
  await page.getByRole("button", { name: /^Sheep:/ }).click();
  await page.getByRole("button", { name: /^Sheep: in the boat/ }).waitFor();

  return page
    .getByRole("region", { name: "River", exact: true })
    .screenshot({ animations: "disabled" });
}

/* The card's text is for link previews, so English only. */
function cardHtml(scene: Buffer) {
  const logo = readFileSync("public/favicon.svg", "utf8");
  const tagline = HOME_PAGE.title.split(" — ")[1];

  return `<!doctype html>
<html><head><style>
  * { box-sizing: border-box; margin: 0; }
  body {
    width: ${SOCIAL_IMAGE.width}px; height: ${SOCIAL_IMAGE.height}px; overflow: hidden;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 48px 0 80px;
    font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
    color: #020617; background: #f1f5f9;
  }
  .brand { display: flex; align-items: center; gap: 28px; }
  .brand svg { width: 112px; height: 112px; }
  h1 { font-size: 112px; font-weight: 800; letter-spacing: -0.03em; line-height: 1; }
  p { margin-top: 40px; font-size: 44px; font-weight: 700; }
  .url { margin-top: 20px; font-size: 32px; font-weight: 600; color: #334155; }
  img { height: 544px; border-radius: 32px; }
</style></head><body>
  <div>
    <div class="brand">${logo}<h1>Puslo</h1></div>
    <p>${tagline}</p>
    <p class="url">puslo.app</p>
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
  const scene = await captureScene(browser, server);
  const { width, height } = SOCIAL_IMAGE;
  const card = await browser.newPage({ viewport: { width, height } });
  await card.setContent(cardHtml(scene));
  writeFileSync(OUTPUT, await card.screenshot());
  console.log(`Wrote ${OUTPUT}`);
} finally {
  await browser.close();
  await server.close();
}
