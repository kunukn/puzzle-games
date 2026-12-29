import { defineConfig, devices } from "@playwright/test";
import { loadEnv } from "vite";

// The port `pnpm dev` uses, which differs per git worktree (.env).
const PORT = loadEnv("development", import.meta.dirname, "").DEV_PORT;
const isCI = !!process.env.CI;

/** See https://playwright.dev/docs/test-configuration. */
export default defineConfig({
  testDir: "./e2e",
  // Needs a built app: playwright.pages.config.ts.
  testIgnore: "pages/**",
  fullyParallel: true,
  forbidOnly: isCI,
  // A retry would hide a flaky test (testing.instructions.md).
  retries: 0,
  workers: isCI ? 1 : undefined,
  reporter: [
    ["list"],
    ["html", { outputFolder: "playwright-report", open: "never" }],
  ],
  use: {
    baseURL: `http://localhost:${PORT}`,
    // Specs assert English copy; pin it so the OS locale can't change the UI.
    locale: "en-US",
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  /* Starts Vite for the run, or reuses a `pnpm dev` already on the port. */
  webServer: {
    command: "pnpm dev",
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !isCI,
  },
});
