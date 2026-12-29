/*
 * Regenerates the README's picture of everyone in River Crossing, from the real
 * game: it starts Vite, opens the catalog in headless Chromium and takes a
 * picture of its grid. Needs ImageMagick 7 (`magick`).
 * Run it after a new animal, or a visible change to one.
 *
 *   pnpm everyone-picture
 */
import { chromium } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { createServer } from "vite";

const OUTPUT = "docs/river-crossing/images/everyone.png";
/* The `width` of the picture in README.md. */
const WIDTH = 390;
/* Around the grid, for the ring on the chosen one. */
const MARGIN = 12;

/* Every fill is among these; the edges have thousands of other colours. */
const EXACT_COLOR_COUNT = 70;
const BLENDED_COLOR_COUNT = 186;

function runMagick(args: readonly string[], input: Buffer) {
  return execFileSync("magick", args, { input, maxBuffer: 64 * 1024 * 1024 });
}

/* As hex, the most used first. */
function colorsOf(png: Buffer): string[] {
  const pixels = runMagick(["png:-", "-depth", "8", "rgb:-"], png);
  const counts = new Map<string, number>();
  for (let index = 0; index < pixels.length; index += 3) {
    const color = pixels.toString("hex", index, index + 3);
    counts.set(color, (counts.get(color) ?? 0) + 1);
  }

  return [...counts].sort((a, b) => b[1] - a[1]).map(([color]) => color);
}

/*
 * A palette of 256 colours makes the file a third of the size. ImageMagick's own
 * palette shifts the fills a little, also the white background, so they are
 * kept as they are and only the edges get blended colours.
 */
function writeSmallPng(png: Buffer, output: string) {
  const blended = runMagick(
    ["png:-", "+dither", "-colors", String(BLENDED_COLOR_COUNT), "png:-"],
    png,
  );
  const palette = [
    ...new Set([
      ...colorsOf(png).slice(0, EXACT_COLOR_COUNT),
      ...colorsOf(blended),
    ]),
  ];
  // Parentheses, so that the palette is one row of pixels kept in memory.
  const keepPalette = "( -size 1x1 COLORS +append -write mpr:palette +delete )"
    .split(" ")
    .flatMap((arg) =>
      arg === "COLORS" ? palette.map((color) => `xc:#${color}`) : arg,
    );
  const usePalette = "png:- +dither -remap mpr:palette -strip".split(" ");
  runMagick([...keepPalette, ...usePalette, `PNG8:${output}`], png);
}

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
