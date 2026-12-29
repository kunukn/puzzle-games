/*
 * Regenerates the README's picture of everyone in River Crossing, from the real
 * game: it starts Vite, opens the catalog in headless Chromium and takes a
 * picture of its grid. Needs ImageMagick 7 (`magick`).
 * Run it after a new animal, or a visible change to one.
 *
 *   pnpm everyone-picture
 */
import { chromium } from "@playwright/test";
import { createServer } from "vite";
import { writeSmallPng } from "./small-png.ts";

const OUTPUT = "docs/river-crossing/images/everyone.png";
/* The `width` of the picture in README.md. */
const WIDTH = 390;
/* Around the grid, for the ring on the chosen one. */
const MARGIN = 12;

const server = await createServer({
  logLevel: "error",
  server: { port: 5199, strictPort: false },
});
await server.listen();
const browser = await chromium.launch();

try {
  const url = server.resolvedUrls?.local[0];
  if (!url) throw new Error("Vite didn't report a URL");

  const page = await browser.newPage({
    viewport: { width: 400, height: 900 },
    deviceScaleFactor: 2,
    colorScheme: "light",
    locale: "en-US",
    reducedMotion: "reduce",
  });
  // The catalog shows once a level is won.
  await page.addInitScript(() =>
    localStorage.setItem(
      "puzzle:river-crossing",
      JSON.stringify({
        state: { bestWins: { "first-trip": { trips: 1, broughtBack: 0 } } },
        version: 1,
      }),
    ),
  );
  await page.goto(`${url}river-crossing`);
  await page.getByRole("button", { name: "Meet everyone" }).click();

  const catalog = page.getByRole("dialog");
  // It slides in, and the picture is cut from where the grid ends up.
  await catalog.evaluate((element) =>
    Promise.all(element.getAnimations().map(({ finished }) => finished)),
  );
  const grid = await catalog.getByRole("group").boundingBox();
  if (!grid) throw new Error("The catalog has no grid");

  const picture = await page.screenshot({
    animations: "disabled",
    clip: {
      x: grid.x - MARGIN,
      y: grid.y - MARGIN,
      width: WIDTH,
      height: grid.height + 2 * MARGIN,
    },
  });
  writeSmallPng(picture, OUTPUT);
  console.log(`Wrote ${OUTPUT}`);
} finally {
  await browser.close();
  await server.close();
}
