# Offline play and launch

Setup that has worked with this stack. `vite-plugin-pwa`, `workbox-window`, `@vercel/analytics` and `@vercel/speed-insights` are already installed.

## Offline (PWA)

In `vite.config.ts`:

```ts
VitePWA({
  registerType: "autoUpdate",
  includeAssets: ["favicon.svg", "apple-touch-icon.png"],
  manifest: {
    name: "Puzzle Games",
    short_name: "Puzzle Games",
    categories: ["games", "puzzle"],
    display: "standalone",
    start_url: "./",
    scope: "./",
    // Also theme_color, background_color, and icons: 192, 512 and 512 maskable.
  },
  workbox: {
    globPatterns: ["**/*.{js,css,html,svg,png,wav,mp3}"],
    // The link-preview picture is for crawlers.
    globIgnores: ["social-preview.png"],
  },
}),
```

In `src/main.tsx` (add `/// <reference types="vite-plugin-pwa/client" />` to `src/vite-env.d.ts`):

```ts
import { registerSW } from "virtual:pwa-register";

registerSW({
  immediate: true,
  onRegisteredSW(_swUrl, registration) {
    if (!registration) return;

    // An open tab only checks for a new version on navigation, so poll.
    setInterval(() => void registration.update(), 60 * 60 * 1000);

    /*
     * Coming back to an installed iOS app is not a navigation, and its timers
     * are frozen in the background. Check then too, at most once a minute.
     */
    let lastCheck = Date.now();
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "visible") return;

      if (Date.now() - lastCheck < 60 * 1000) return;

      lastCheck = Date.now();
      void registration.update();
    });
  },
});
```

- Updates are silent. A "new version" prompt is one more text to read (0001).
- A new file type in `public/` must match `globPatterns`, or it's missing offline.
- Languages are `.js` chunks, so they are cached too.
- `pnpm dev` has no service worker: test with `pnpm build && pnpm preview`.
- An auto-update reloads the page, so a game in progress needs saving first.

### Icons

Android crops maskable icons to any shape inside a centred circle of 80% of the width: keep the whole picture inside it, on a square background. iOS rounds corners itself and turns transparency black, so `apple-touch-icon.png` (180×180) is a full square. With ImageMagick 7:

```sh
magick -background none -density 1200 icon.svg -resize 192x192 -depth 8 -strip public/icons/pwa-192x192.png
```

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

- `og:` and `twitter:` tags in `index.html` need absolute addresses. Picture: 1280×640 PNG. Add `?v=<hash>` to its address when it changes, as sites cache it for long.
- Crawlers don't run the app: they read the file served at the address, so every page shows the same preview unless the build writes separate HTML files.
- `canonical` link, `description`, a `WebApplication` block (`application/ld+json`), `robots.txt`, and a sitemap from `paths.ts` that skips addresses starting with `/_`.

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
