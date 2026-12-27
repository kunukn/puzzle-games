import { ErrorPage } from "@/components/layout/ErrorPage";
import { Layout } from "@/components/layout/Layout";
import { Component as Home } from "@/pages/index";
import type { ComponentType } from "react";
import {
  createBrowserRouter,
  createHashRouter,
  type RouteObject,
} from "react-router";

/*
 * File-based routes: a file in src/pages/ is a page at the same address, and
 * exports its page as `Component`.
 *
 *   treasure-dig.tsx       → /treasure-dig
 *   _debug/game-shell.tsx  → /_debug/game-shell
 *   [...path].tsx          → any address without a page
 *
 * Each page loads as its own chunk. The landing page (index.tsx) is left out
 * here and imported above, so it shows without waiting for a second download.
 */
const pages = import.meta.glob<{ Component: ComponentType }>([
  "../pages/**/*.tsx",
  "!../pages/index.tsx",
]);

function toRoutePath(file: string) {
  const name = file.replace("../pages/", "").replace(".tsx", "");

  return name === "[...path]" ? "*" : `/${name}`;
}

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    /* Catches every page, also one whose code fails to load. */
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      ...Object.entries(pages).map(([file, loadPage]): RouteObject => ({
        path: toRoutePath(file),
        /* On a direct visit, fills the gap while the page's code loads. */
        HydrateFallback: () => null,
        lazy: loadPage,
      })),
    ],
  },
];

/*
 * History routing (`/river-crossing`) by default: Vercel (vercel.json rewrite)
 * and the Vite dev server answer every path with index.html. GitHub Pages
 * can't, so a reload would be a 404; `pnpm build:pages` turns the flag off and
 * gets hash routing (`/#/river-crossing`).
 */
const isHistoryRouting = import.meta.env.VITE_USE_HISTORY_ROUTING !== "0";

export const router = isHistoryRouting
  ? createBrowserRouter(routes, { basename: import.meta.env.BASE_URL })
  : createHashRouter(routes);
