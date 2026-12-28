/*
 * Regenerates the home-screen icons from the logo, public/favicon.svg. Needs
 * ImageMagick 7 (`magick`). Run it after changing the logo.
 *
 *   pnpm icons
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";

const logo = readFileSync("public/favicon.svg", "utf8");

/* Fails rather than write a wrong icon when the logo is drawn differently. */
function replaceOnce(svg: string, search: string, text: string) {
  if (svg.split(search).length !== 2)
    throw new Error(`Expected once in favicon.svg: ${search}`);

  return svg.replace(search, text);
}

/* iOS rounds the corners itself and fills transparency with black. */
const square = replaceOnce(logo, 'rx="8"', 'rx="0"');

/*
 * Android crops this one to any shape inside a centred circle of 80% of the
 * width. At the logo's own size, the ends of the boat reach just outside it.
 */
const maskable = replaceOnce(
  square,
  "translate(0 0) scale(1)",
  "translate(1.28 1.28) scale(0.92)",
);

function writePng(svg: string, size: number, output: string) {
  execFileSync(
    "magick",
    [
      "-background",
      "none",
      "-density",
      "1200",
      "svg:-",
      "-resize",
      `${size}x${size}`,
      "-depth",
      "8",
      "-strip",
      output,
    ],
    { input: svg },
  );
  console.log(`Wrote ${output}`);
}

mkdirSync("public/icons", { recursive: true });
writePng(square, 180, "public/apple-touch-icon.png");
writePng(logo, 192, "public/icons/pwa-192x192.png");
writePng(logo, 512, "public/icons/pwa-512x512.png");
writePng(maskable, 512, "public/icons/pwa-512x512-maskable.png");
