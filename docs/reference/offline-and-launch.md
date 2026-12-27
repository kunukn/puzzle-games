# Offline play and launch

Setup that has worked with this stack. `@vercel/analytics` and `@vercel/speed-insights` are already installed.

## Offline (PWA)

Done: 0010 and `MEMORY.md`.

### Solid status bar on iOS 26+

An installed app gets a blurred strip at the top of the screen. WebKit paints it solid when a fixed, nearly full-width element with a background colour sits at the top centre. Put `<div id="status-bar-fill" aria-hidden="true"></div>` first in `index.html`'s body, so it's there on the first paint:

```css
#status-bar-fill {
  position: fixed;
  inset: 0 0 auto;
  z-index: 2147483647;
  /* Over 10px, or WebKit samples pixels instead of reading the colour. */
  height: 11px;
  pointer-events: none;
  background-color: var(--background);
  /* No text, so nothing is painted over the page; the colour still counts. */
  background-clip: text;
}
```

## Slow starts

The first render waits for the player's language. A spinner inside `#root` in `index.html` covers a slow connection; React replaces it. Delay it by 400ms so a normal start never shows it, and use no text, since the language isn't known yet.

## Dock shadow in Safari

`dock-surface` in `src/index.css` shows its shadow with a scroll-state query, which Safari lacks. The page's scroll timeline does the same there, as the dock is the last thing on the page:

```css
@supports (not (container-type: scroll-state)) and
  (animation-timeline: scroll()) {
  animation: dock-shadow-fade linear both;
  animation-timeline: scroll(root block);
  animation-range: calc(100% - 1.5rem) 100%;
}
```

`dock-shadow-fade` goes from the shadow to the same shadow in `transparent`. It only fits a page where nothing comes after the dock; our high scores do, so adjust the range.

## Smaller updates for returning players

Keep dependencies in their own chunks, so a deploy only changes the app's:

```ts
build: {
  rolldownOptions: {
    output: {
      codeSplitting: {
        groups: [
          {
            name: "react",
            test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
            priority: 20,
          },
          {
            name: "vendor",
            // Loaded lazily, so it stays out.
            test: /node_modules[\\/](?!.*workbox-window)/,
            priority: 10,
          },
        ],
      },
    },
  },
},
```

Check the result with `pnpm analyze`.

## `light-dark()` in dev and production

The build's Lightning CSS turns `light-dark()` into variables resolved where they are declared; dev keeps the native function. They differ once part of a page sets its own `color-scheme`. If we ever do that, set `css: { transformer: "lightningcss" }` so dev matches production.

## Link previews and search

Done: `src/app/seo.ts` and the `seo` plugin in `vite.config.ts`, described in `MEMORY.md`.

## Analytics

Load it on Vercel only, so other builds leave it out. In `vite.config.ts`, `define` `import.meta.env.VITE_IS_VERCEL_BUILD` as `JSON.stringify(process.env.VERCEL === "1")`. Then in `src/main.tsx`:

```ts
if (import.meta.env.VITE_IS_VERCEL_BUILD) {
  void import("@vercel/analytics").then(({ inject }) => inject());
  // 1 page view in 20: the free plan has a monthly limit.
  void import("@vercel/speed-insights").then(({ injectSpeedInsights }) =>
    injectSpeedInsights({ sampleRate: 0.05 }),
  );
}
```
