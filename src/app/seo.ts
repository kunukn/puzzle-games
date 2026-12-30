/*
 * What search engines and link previews read. English only, as they get one
 * file per address, whatever the player's language. Not part of the app: only
 * vite.config.ts, scripts/generate-social-preview.ts and a test import it, and
 * Node runs those without the `@/` alias.
 */
import { HTML_LANG } from "../i18n/languages.ts";
import { paths, type AppPath } from "./paths.ts";

export const SITE_ORIGIN = "https://www.puslo.app";

export const SOCIAL_IMAGE_SIZE = { width: 1280, height: 640 };

export type SeoPage = {
  path: AppPath;
  /* The one the app sets too (useDocumentTitle.ts), or search engines see two. */
  title: string;
  /* Search results cut it off after about 160 characters. */
  description: string;
  heading: string;
  /* What a shared link shows. In public/; `pnpm social-preview` draws it. */
  image: { file: string; alt: string };
  /* schema.org data, without the fields every page shares. */
  structuredData: Record<string, unknown>;
};

export const HOME_PAGE: SeoPage = {
  path: paths.home,
  title: "Puslo — Puzzle games",
  description:
    "Free puzzle games, playable without reading. No time limit, no sign-up, 14 languages.",
  heading: "Puslo",
  image: {
    file: "social-preview.png",
    alt: "River Crossing: a captain, a sheep and a hen in a boat, a wolf, a fox and corn waiting on the shore",
  },
  // The name search results show above the address.
  structuredData: { "@type": "WebSite", name: "Puslo" },
};

/*
 * One per listed game. Each also needs its rewrite in vercel.json and its
 * picture in scripts/generate-social-preview.ts.
 */
export const GAME_PAGES: readonly SeoPage[] = [
  {
    path: paths.riverCrossing,
    title: "River Crossing — Puslo",
    // Cabbage, though the game shows lettuce: it is the puzzle's name, so what people search for.
    description:
      "Take everyone across the river, and nobody gets eaten! Based on the classic wolf, goat and cabbage puzzle, with 196 levels from easy to very hard. Free.",
    heading: "River Crossing",
    image: {
      file: "social-preview-river-crossing.png",
      alt: "A captain and a goat in a boat, a wolf and lettuce waiting on the shore",
    },
    structuredData: {
      "@type": "WebApplication",
      name: "River Crossing",
      applicationCategory: "GameApplication",
      genre: ["Puzzle", "Logic"],
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
  },
];

function escapeHtml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
}

/* The page's tags for <head>. `imageVersion` makes sites fetch a new picture. */
export function headTags(page: SeoPage, imageVersion: string): string {
  const url = SITE_ORIGIN + page.path;
  const image = `${SITE_ORIGIN}/${page.image.file}?v=${imageVersion}`;
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const imageAlt = escapeHtml(page.image.alt);
  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    ...page.structuredData,
    url,
    description: page.description,
    inLanguage: Object.values(HTML_LANG),
  }).replaceAll("<", "\\u003c");

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Puslo" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:type" content="image/png" />`,
    `<meta property="og:image:width" content="${SOCIAL_IMAGE_SIZE.width}" />`,
    `<meta property="og:image:height" content="${SOCIAL_IMAGE_SIZE.height}" />`,
    `<meta property="og:image:alt" content="${imageAlt}" />`,
    // The rest of the card comes from the og: tags.
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${structuredData}</script>`,
  ].join("\n    ");
}

/* What the page says without JavaScript. */
export function noscriptText(page: SeoPage): string {
  return `<h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.description)} Turn on JavaScript to play.</p>`;
}

/* The addresses worth a search result: no debug pages or unlisted games. */
export function sitemapXml(): string {
  const urls = [HOME_PAGE, ...GAME_PAGES]
    .map((page) => `  <url><loc>${SITE_ORIGIN}${page.path}</loc></url>\n`)
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}</urlset>\n`;
}
