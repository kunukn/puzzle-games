/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

/*
 * Set by vite.config.ts, so missing in Vitest. Must be `interface` to merge
 * with Vite's own ImportMetaEnv.
 */
interface ImportMetaEnv {
  /* When the app was built, in ISO format. */
  readonly VITE_BUILD_TIME?: string;
  /* Short, with "-dirty" for a build with changes; empty without git. */
  readonly VITE_COMMIT_HASH?: string;
}
