/*
 * Regenerates the README's four screenshots of River Crossing, from the real
 * game: it starts Vite and plays to each moment in headless Chromium. Needs
 * ImageMagick 7 (`magick`).
 * Run it after a visible change to the game's page, or to the levels shown.
 *
 *   pnpm readme-screenshots
 */
import { chromium, type Page } from "@playwright/test";
import { createServer } from "vite";
import { board, openLevel } from "./river-crossing-page.ts";
import { writeSmallPng } from "./small-png.ts";

type Screenshot = {
  file: string;
  levelId: string;
  /* Draws the weather and the looks. Another number is another picture. */
  seed: number;
  play: (page: Page) => Promise<void>;
};

/* Keep each picture's `alt` in README.md true to it. */
const SCREENSHOTS: readonly Screenshot[] = [
  {
    file: "playing.png",
    levelId: "classic",
    // Sunny, and a goat that looks like the one in the rules.
    seed: 23,
    play: (page) => board(page, "Goat"),
  },
  {
    file: "lost.png",
    levelId: "classic",
    seed: 23,
    play: async (page) => {
      await board(page, "Cabbage");
      // Not `click()`, which waits for the button to stop pulsing.
      await page
        .getByRole("button", { name: "Sail", exact: true })
        .dispatchEvent("click");
      // On the wolf, only for the half second before it strikes.
      await page.getByTestId("alert-sign").waitFor();
    },
  },
  {
    file: "double.png",
    levelId: "double-classic",
    // Sunny, with other water than the classic.
    seed: 12,
    // Nobody aboard: who goes first would give the solution away.
    play: (page) =>
      page
        .getByRole("button", { name: /^Goat:/ })
        .first()
        .waitFor(),
  },
  {
    file: "snow.png",
    levelId: "roosters-and-owl",
    // Snowing, with a snowman, and everyone ashore in one row.
    seed: 4,
    play: (page) => board(page, "Cow"),
  },
];

/* Into the endless animations, such as the snow. */
const FROZEN_AT_MS = 2_000;

/* Stops everything at the same moment on every run, with all eyes open. */
async function freeze(page: Page) {
  await page.evaluate((frozenAt) => {
    for (const animation of document.getAnimations()) {
      if (
        animation instanceof CSSAnimation &&
        animation.animationName === "blink"
      )
        animation.cancel();
      else if (animation.effect?.getComputedTiming().endTime === Infinity) {
        animation.pause();
        animation.currentTime = frozenAt;
      } else animation.finish();
    }
  }, FROZEN_AT_MS);
}

const server = await createServer({
  logLevel: "error",
  server: { port: 5199, strictPort: false },
});
await server.listen();
const browser = await chromium.launch();

try {
  for (const { file, levelId, seed, play } of SCREENSHOTS) {
    const page = await openLevel(browser, server, {
      levelId,
      seed,
      hasWon: true,
      pageOptions: {
        viewport: { width: 385, height: 625 },
        deviceScaleFactor: 2,
        colorScheme: "light",
        isMobile: true,
        hasTouch: true,
      },
    });
    await play(page);
    await freeze(page);
    const output = `docs/river-crossing/images/${file}`;
    writeSmallPng(await page.screenshot(), output);
    await page.close();
    console.log(`Wrote ${output}`);
  }
} finally {
  await browser.close();
  await server.close();
}
