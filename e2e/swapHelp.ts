import type { Page } from "@playwright/test";

/* What the game saves once its help has opened by itself on a swap level. */
export const SEEN_SWAP_HELP = {
  key: "puzzle:river-crossing-help",
  value: '{"state":{"hasSeenSwapHelp":true},"version":1}',
};

/*
 * For tests that walk past the first swap level: on a slow machine the help
 * would open there and cover the arrow. river-crossing-trade.spec.ts checks that
 * this is what the game really saves.
 */
export async function skipSwapHelp(page: Page) {
  await page.addInitScript(
    ({ key, value }) => localStorage.setItem(key, value),
    SEEN_SWAP_HELP,
  );
}
