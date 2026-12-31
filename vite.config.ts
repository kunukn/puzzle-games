import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "path";
import { defineConfig, loadEnv, type PluginOption } from "vite";
import { VitePWA } from "vite-plugin-pwa";
import {
  GAME_PAGES,
  headTags,
  HOME_PAGE,
  noscriptText,
  sitemapXml,
  type SeoPage,
} from "./src/app/seo.ts";

/*
 * Dev-only click-to-source (code-inspector-plugin). Opt in with
 * VITE_CODE_INSPECTOR=1 in .env.local, then hold Option+Shift (macOS) /
 * Alt+Shift and click an element to open its source in the editor.
 *
 * Imported lazily, after the gate: loading @code-inspector/core runs
 * `git rev-parse` and pulls in several MB at module scope. Its terminal bridge
 * (an unauthenticated shell) stays off because the pnpm override in
 * pnpm-workspace.yaml removes node-pty from the dependency graph.
 */
async function codeInspector(isEnabled: boolean): Promise<PluginOption> {
  if (!isEnabled) return null;

  const { codeInspectorPlugin } = await import("code-inspector-plugin");

  return codeInspectorPlugin({
    bundler: "vite",
    /*
     * The helper server listens on all interfaces with wildcard CORS. `relative`
     * turns on its repo-root check, so a request cannot open arbitrary files.
     */
    pathType: "relative",
  });
}

/* Fails the build rather than publish a page without its texts. */
function replaceOnce(html: string, search: string | RegExp, text: string) {
  if (html.split(search).length !== 2)
    throw new Error(`Expected once in index.html: ${search}`);

  return html.replace(search, () => text);
}

/* The page's tags, with its picture's hash, so sites fetch a redrawn one. */
function headTagsOf(page: SeoPage) {
  const image = readFileSync(`public/${page.image.file}`);
  const version = createHash("sha256").update(image).digest("hex").slice(0, 8);

  return headTags(page, version);
}

/*
 * Fills in index.html's texts for search engines and link previews (seo.ts).
 * Link crawlers don't run the app: they read the file served at the address. So
 * each game gets a file of its own, which vercel.json serves, and there is a
 * sitemap. Not for GitHub Pages: its hash addresses are all one page.
 */
function seo(isHistoryRouting: boolean): PluginOption {
  const homeHeadTags = headTagsOf(HOME_PAGE);

  return {
    name: "seo",
    enforce: "post",
    transformIndexHtml: {
      order: "post",
      handler: (html) =>
        replaceOnce(
          replaceOnce(html, /<!-- seo:head .*-->/, homeHeadTags),
          "<!-- seo:noscript -->",
          noscriptText(HOME_PAGE),
        ),
    },
    generateBundle(_options, bundle) {
      if (!isHistoryRouting) return;

      const home = bundle["index.html"];
      if (home?.type !== "asset" || typeof home.source !== "string")
        throw new Error("index.html is missing from the bundle");

      for (const page of GAME_PAGES) {
        this.emitFile({
          type: "asset",
          fileName: `${page.path.slice(1)}/index.html`,
          source: replaceOnce(
            replaceOnce(home.source, homeHeadTags, headTagsOf(page)),
            noscriptText(HOME_PAGE),
            noscriptText(page),
          ),
        });
      }
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: sitemapXml(),
      });
    },
  };
}

/*
 * Keeps the GitHub Pages mirror out of search results, where it would compete
 * with www.puslo.app. `pnpm build:pages` sets VITE_ROBOTS_NOINDEX=1.
 */
function robotsNoindex(isEnabled: boolean): PluginOption {
  if (!isEnabled) return null;

  return {
    name: "robots-noindex",
    transformIndexHtml: () => [
      {
        tag: "meta",
        attrs: { name: "robots", content: "noindex" },
        injectTo: "head-prepend",
      },
    ],
  };
}

/*
 * The commit being built, shown in Settings. Vercel builds have no .git folder,
 * so its variable comes first; GitHub Actions has one too. Files that aren't
 * committed add "-dirty". Empty without git.
 */
function commitHash(): string {
  const fromCi = process.env.VERCEL_GIT_COMMIT_SHA || process.env.GITHUB_SHA;
  if (fromCi) return fromCi.slice(0, 7);

  const git = (...args: string[]) =>
    execFileSync("git", args, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();

  try {
    const hash = git("rev-parse", "--short=7", "HEAD");

    return git("status", "--porcelain") === "" ? hash : `${hash}-dirty`;
  } catch {
    return "";
  }
}

export default defineConfig(async ({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const isCodeInspectorEnabled =
    command === "serve" &&
    ["1", "true"].includes(env.VITE_CODE_INSPECTOR?.toLowerCase());

  return {
    base: process.env.VITE_BASE_PATH ?? "/",
    cacheDir: "node_modules/.vite",
    define: {
      "import.meta.env.VITE_BUILD_TIME": JSON.stringify(
        new Date().toISOString(),
      ),
      "import.meta.env.VITE_COMMIT_HASH": JSON.stringify(commitHash()),
    },
    // Strict, or Vite takes the next port while Playwright tests this one.
    server: { port: Number(env.DEV_PORT), strictPort: true },
    build: {
      /*
       * Dependencies in chunks of their own, so that after a deploy the service
       * worker (0010) only downloads the app's code again.
       */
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
                // workbox-window is loaded on its own, after the page.
                test: /node_modules[\\/](?!.*workbox-window)/,
                priority: 10,
              },
            ],
          },
        },
      },
    },
    plugins: [
      await codeInspector(isCodeInspectorEnabled),
      tailwindcss(),
      react(),
      seo(env.VITE_USE_HISTORY_ROUTING !== "0"),
      robotsNoindex(env.VITE_ROBOTS_NOINDEX === "1"),
      /*
       * Offline play (0010): Workbox caches the whole build on the first visit.
       * The relative start_url and scope work under `/` and the GitHub Pages
       * subfolder. To ever remove this, ship `selfDestroying: true` first:
       * Vercel answers a missing sw.js with index.html, so players would be
       * stuck on their cached version.
       */
      VitePWA({
        registerType: "autoUpdate",
        manifest: {
          name: "Puslo",
          short_name: "Puslo",
          description: HOME_PAGE.description,
          categories: ["games", "puzzle", "kids"],
          theme_color: "#f1f5f9",
          background_color: "#f1f5f9",
          display: "standalone",
          start_url: "./",
          scope: "./",
          icons: [
            {
              src: "icons/pwa-192x192.png",
              sizes: "192x192",
              type: "image/png",
            },
            {
              src: "icons/pwa-512x512.png",
              sizes: "512x512",
              type: "image/png",
            },
            {
              src: "icons/pwa-512x512-maskable.png",
              sizes: "512x512",
              type: "image/png",
              purpose: "maskable",
            },
          ],
        },
        workbox: {
          // A new file type in public/ must be added, or it's missing offline.
          globPatterns: ["**/*.{js,css,html,svg,png,wav,mp3}"],
          // For link previews only.
          globIgnores: [HOME_PAGE, ...GAME_PAGES].map(
            ({ image }) => image.file,
          ),
          /*
           * A game's own page is cached under its address, as vercel.json
           * serves it. Every other address opens the main index.html, whose
           * title and link a phone would show when sharing the game.
           */
          manifestTransforms: [
            (entries) => ({
              manifest: entries.map((entry) => ({
                ...entry,
                url: entry.url.replace(/\/index\.html$/, ""),
              })),
            }),
          ],
          // Real files, which would otherwise open as the app.
          navigateFallbackDenylist: [/\/(?:sitemap\.xml|robots\.txt)$/],
        },
      }),
    ],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
    },
  };
});
