/*
 * Typed path constants — avoid magic-string drift across navigate() call sites.
 * Each one has a page file in src/pages/ (router.test.ts checks).
 */
export const paths = {
  home: "/",
  treasureDig: "/treasure-dig",
  findMistakes: "/find-mistakes",
  riverCrossing: "/river-crossing",
  /*
   * Developer pages, linked only on localhost; /_debug lists the rest. A leading "/_" marks a
   * private page. Pages about one game are in its folder: /_debug/<game>/….
   */
  debug: "/_debug",
  debugColors: "/_debug/colors",
  debugIcons: "/_debug/icons",
  debugRiverAnimations: "/_debug/river-crossing/animations",
  debugRiverIcons: "/_debug/river-crossing/icons",
  debugRiverLevels: "/_debug/river-crossing/levels",
  debugRiverLosses: "/_debug/river-crossing/losses",
  debugRiverScenes: "/_debug/river-crossing/river-scenes",
  debugRiverScenery: "/_debug/river-crossing/scenery",
  debugRiverSounds: "/_debug/river-crossing/sounds",
} as const;

export type AppPath = (typeof paths)[keyof typeof paths];
