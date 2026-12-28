/*
 * What can stand in a square: a shape in a colour. Colours are fixed, at 3:1
 * contrast or more on the screens' pale background.
 */
export const COLORS = {
  red: "#dc2626",
  blue: "#2563eb",
  green: "#15803d",
  orange: "#c2620a",
  purple: "#9333ea",
  slate: "#334155",
} as const;

export type Color = keyof typeof COLORS;
export type Shape =
  | "circle"
  | "square"
  | "triangle"
  | "star"
  | "heart"
  | "plus";

export type Figure = `${Color} ${Shape}`;

export function partsOf(figure: Figure): { color: Color; shape: Shape } {
  const [color, shape] = figure.split(" ") as [Color, Shape];

  return { color, shape };
}
