import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "jsdom",
    /*
     * vmThreads reuses each worker instead of building jsdom per file, and
     * still gives every file a fresh vm context, so stores, globals and
     * localStorage never cross files. Not `isolate: false`: that shares
     * modules across files.
     */
    pool: "vmThreads",
    // Above `asyncUtilTimeout` in the setup file, so that a miss says what is missing.
    testTimeout: 30_000,
    setupFiles: ["./src/vitest.setup.ts"],
    // Stylesheets are emptied, except where a test reads one as text.
    css: { include: [/\.css\?raw$/] },
    include: ["src/**/*.test.{ts,tsx}"],
  },
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "./src") },
  },
});
