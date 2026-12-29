import { defineConfig, devices } from "@playwright/test";

const PORT = 5191;
const BASE_PATH = "/puzzle-games/";
const isCI = !!process.env.CI;

/* Checks the GitHub Pages build in dist/. Run `pnpm build:pages` first. */
export default defineConfig({
  testDir: "./e2e/pages",
  forbidOnly: isCI,
  // A retry would hide a flaky test (testing.instructions.md).
  retries: 0,
  reporter: [
    ["list"],
    ["html", { outputFolder: "playwright-report", open: "never" }],
  ],
  use: {
    baseURL: `http://localhost:${PORT}${BASE_PATH}`,
    locale: "en-US",
    // Its cache could hide a file missing from the build. offline.spec.ts allows it.
    serviceWorkers: "block",
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `pnpm preview --port ${PORT} --strictPort`,
    env: { VITE_BASE_PATH: BASE_PATH },
    url: `http://localhost:${PORT}${BASE_PATH}`,
    // A leftover server could be serving an older build.
    reuseExistingServer: false,
  },
});
