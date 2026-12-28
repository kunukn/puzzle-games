import css from "@/index.css?raw";

type ColorToken = {
  name: string;
  /* CSS colours, like `var(--slate-100)`. */
  light: string;
  dark: string;
  /* The comment above the token. */
  note?: string;
  /* The comment after it: Tailwind's names for the two, like "sky-600 / sky-400". */
  tailwindNames?: string;
};

const TOKEN =
  /(?:\/\* ([^*]+) \*\/\s+)?--([\w-]+): light-dark\(\s*([\w-]+\([^()]*\)),\s*([\w-]+\([^()]*\))\s*\);(?: \/\* ([^*]+) \*\/)?/g;

/*
 * Read from the stylesheet's text, so that a new token shows up by itself. The
 * page can't ask the browser for both themes at once either: the build settles
 * each token for the whole page, so a `color-scheme` on a part of it does nothing.
 */
export const COLOR_TOKENS: ColorToken[] = [...css.matchAll(TOKEN)].map(
  ([, note, name, light, dark, tailwindNames]) => ({
    name,
    light,
    dark,
    note,
    tailwindNames,
  }),
);
