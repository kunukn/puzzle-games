/* The real River Crossing in a browser, for the scripts that take its picture. */
import type { Browser, BrowserContextOptions, Page } from "@playwright/test";
import type { ViteDevServer } from "vite";

type LevelSetup = {
  levelId: string;
  /* Decides the weather, the line-up and everyone's looks. */
  seed: number;
  /* The book and the weather button only show once any level is won. */
  hasWon?: boolean;
  pageOptions: BrowserContextOptions;
};

export async function openLevel(
  browser: Browser,
  server: ViteDevServer,
  { levelId, seed, hasWon = false, pageOptions }: LevelSetup,
): Promise<Page> {
  const url = server.resolvedUrls?.local[0];
  if (!url) throw new Error("Vite didn't report a URL");

  // Through Vite, which knows the `@/` alias.
  const { LEVELS } = await server.ssrLoadModule(
    "/src/features/river-crossing/engine/levels.ts",
  );
  const level = LEVELS.findIndex(({ id }: { id: string }) => id === levelId);
  if (level < 0) throw new Error(`No level "${levelId}"`);

  const page = await browser.newPage({ locale: "en-US", ...pageOptions });
  await page.addInitScript(
    ({ level, seed, hasWon }) => {
      localStorage.setItem(
        "puzzle:levels",
        JSON.stringify({
          state: { levels: { riverCrossing: level } },
          version: 1,
        }),
      );
      if (hasWon)
        localStorage.setItem(
          "puzzle:river-crossing",
          JSON.stringify({
            state: { bestWins: { "first-trip": { trips: 1, broughtBack: 0 } } },
            version: 1,
          }),
        );
      // The same draws every run, so the picture changes only with the game.
      let state = seed;
      crypto.getRandomValues = (array) => {
        for (let index = 0; index < array!.byteLength / 4; index++) {
          state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
          (array as unknown as Uint32Array)[index] = state >>> 8;
        }

        return array;
      };
    },
    { level, seed, hasWon },
  );
  await page.goto(`${url}river-crossing`);

  return page;
}

/* Puts someone in the boat, by English name. Of two of a kind, one more. */
export async function board(page: Page, name: string) {
  const aboard = page.getByRole("button", {
    name: new RegExp(`^${name}: in the boat`),
  });
  const ashore = page.getByRole("button", {
    name: new RegExp(`^${name}: (?!in the boat)`),
  });
  await ashore.first().waitFor();
  const count = await aboard.count();

  await ashore.first().click();
  await aboard.nth(count).waitFor();
}
