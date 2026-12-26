import { expect, test, type Page } from "@playwright/test";

const LANDSCAPE = { width: 1180, height: 820 };
const PORTRAIT = { width: 820, height: 1180 };
/* The same phone with and without the browser's own bars. */
const SHORT_PHONE = { width: 393, height: 660 };
const TALL_PHONE = { width: 393, height: 852 };

test.use({
  viewport: LANDSCAPE,
  contextOptions: { reducedMotion: "reduce" },
});

/* Everyone waiting at the start: their names in Tab order, and their rows. */
async function readShore(page: Page) {
  const items = page.getByRole("button", { name: /: on this side/ });
  const tops = await items.evaluateAll((buttons) =>
    buttons.map((button) => Math.round(button.getBoundingClientRect().top)),
  );
  const names = await items.evaluateAll((buttons) =>
    buttons.map((button) => button.getAttribute("aria-label")),
  );

  return { names, rows: new Set(tops).size };
}

/* The first level too wide for a shore of five columns: it needs six. */
async function openLevel21(page: Page) {
  await page.goto("/river-crossing");
  await page.getByRole("button", { name: "App settings" }).click();
  await page.getByRole("switch", { name: "Open all levels" }).click();
  await page.keyboard.press("Escape");
  for (let level = 1; level < 21; level++) {
    await page.getByRole("button", { name: "Next level" }).click();
  }
  await expect(page.getByRole("button", { name: "Level 21:" })).toBeVisible();
}

test("a wide window puts everyone in one row, and turning it keeps their order", async ({
  page,
}) => {
  await openLevel21(page);

  const landscape = await readShore(page);
  expect(landscape.rows).toBe(1);

  await page.setViewportSize(PORTRAIT);
  await expect.poll(async () => (await readShore(page)).rows).toBe(2);

  await page.setViewportSize(LANDSCAPE);
  await expect.poll(() => readShore(page)).toEqual(landscape);
});

test("a short phone puts six in one row, still as wide as the page", async ({
  page,
}) => {
  await page.setViewportSize(TALL_PHONE);
  await openLevel21(page);
  expect((await readShore(page)).rows).toBe(2);

  const scene = page.getByRole("region", { name: "River", exact: true });
  const tallWidth = (await scene.boundingBox())?.width;

  await page.setViewportSize(SHORT_PHONE);
  await expect.poll(async () => (await readShore(page)).rows).toBe(1);
  // Shrinking to fit the height would leave empty space beside the scene.
  expect((await scene.boundingBox())?.width).toBe(tallWidth);
});
