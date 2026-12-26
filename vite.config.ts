import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "path";
import { defineConfig, loadEnv, type PluginOption } from "vite";
import {
  GAME_PAGES,
  headTags,
  HOME_PAGE,
  noscriptText,
  sitemapXml,
  SOCIAL_IMAGE,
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

/*
 * Fills in index.html's texts for search engines and link previews (seo.ts).
 * Link crawlers don't run the app: they read the file served at the address. So
 * each game gets a file of its own, which vercel.json serves, and there is a
 * sitemap. Not for GitHub Pages: its hash addresses are all one page.
 */
function seo(isHistoryRouting: boolean): PluginOption {
  const image = readFileSync(`public/${SOCIAL_IMAGE.file}`);
  const version = createHash("sha256").update(image).digest("hex").slice(0, 8);

  return {
    name: "seo",
    enforce: "post",
    transformIndexHtml: {
      order: "post",
      handler: (html) =>
        replaceOnce(
          replaceOnce(
            html,
            /<!-- seo:head .*-->/,
            headTags(HOME_PAGE, version),
          ),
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
            replaceOnce(
              home.source,
              headTags(HOME_PAGE, version),
              headTags(page, version),
            ),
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

export default defineConfig(async ({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const isCodeInspectorEnabled =
    command === "serve" &&
    ["1", "true"].includes(env.VITE_CODE_INSPECTOR?.toLowerCase());

  return {
    base: process.env.VITE_BASE_PATH ?? "/",
    cacheDir: "node_modules/.vite",
    plugins: [
      await codeInspector(isCodeInspectorEnabled),
      tailwindcss(),
      react(),
      seo(env.VITE_USE_HISTORY_ROUTING !== "0"),
      robotsNoindex(env.VITE_ROBOTS_NOINDEX === "1"),
    ],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
    },
  };
});
