/* Needs ImageMagick 7 (`magick`). */
import { execFileSync } from "node:child_process";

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
 * For the README's pictures. A palette of 256 colours makes the file a third of the size. ImageMagick's own
 * palette shifts the fills a little, also the white background, so they are
 * kept as they are and only the edges get blended colours.
 */
export function writeSmallPng(png: Buffer, output: string) {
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
