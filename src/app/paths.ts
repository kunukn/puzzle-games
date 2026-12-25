/*
 * Typed path constants — avoid magic-string drift across navigate() call sites.
 * Each one has a page file in src/pages/ (router.test.ts checks).
 */
export const paths = {
  home: "/",
  treasureDig: "/treasure-dig",
  findMistakes: "/find-mistakes",
  riverCrossing: "/river-crossing",
  /* Unlinked developer pages. A leading "/_" marks a private page. */
  debugGameShell: "/_debug/game-shell",
} as const;

export type AppPath = (typeof paths)[keyof typeof paths];
