import { expect, test, type Page } from "@playwright/test";

const LANDSCAPE = { width: 1180, height: 820 };
const PORTRAIT = { width: 820, height: 1180 };
/* The same phone with and without the browser's own bars. */
const SHORT_PHONE = { width: 393, height: 660 };
const TALL_PHONE = { width: 393, height: 852 };
const PHONE_ON_ITS_SIDE = { width: 667, height: 375 };
const HUGE = { width: 3000, height: 1600 };

/* Update these when new levels move them along. */
const SIX_COLUMNS_LEVEL = 24;
const EIGHT_COLUMNS_LEVEL = 35;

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

async function readSceneWidth(page: Page) {
  const scene = page.getByRole("region", { name: "River", exact: true });

  return (await scene.boundingBox())!.width;
}

async function openLevel(page: Page, number: number) {
  await page.goto("/river-crossing");
  await page.getByRole("button", { name: "App settings" }).click();
  await page.getByRole("switch", { name: "Open all levels" }).click();
  await page.keyboard.press("Escape");
  for (let level = 1; level < number; level++) {
    await page.getByRole("button", { name: "Next level" }).click();
  }
  await expect(
    page.getByRole("button", { name: `Level ${number}:` }),
  ).toBeVisible();
}

test("a wide window puts everyone in one row, and turning it keeps their order", async ({
  page,
}) => {
  await openLevel(page, SIX_COLUMNS_LEVEL);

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
  await openLevel(page, SIX_COLUMNS_LEVEL);
  expect((await readShore(page)).rows).toBe(2);

  const tallWidth = await readSceneWidth(page);

  await page.setViewportSize(SHORT_PHONE);
  await expect.poll(async () => (await readShore(page)).rows).toBe(1);
  // Shrinking to fit the height would leave empty space beside the scene.
  expect(await readSceneWidth(page)).toBe(tallWidth);
});

test("a phone on its side puts eight in one row", async ({ page }) => {
  await page.setViewportSize(PHONE_ON_ITS_SIDE);
  await openLevel(page, EIGHT_COLUMNS_LEVEL);

  expect((await readShore(page)).rows).toBe(1);
});

test("few animals get as wide a scene as many, but not in a huge window", async ({
  page,
}) => {
  await page.setViewportSize(PHONE_ON_ITS_SIDE);
  await openLevel(page, 1);
  const fewOnPhone = await readSceneWidth(page);
  await page.setViewportSize(HUGE);
  const fewInHugeWindow = await readSceneWidth(page);

  // Eight in a row need more than the scene's usual width.
  for (let level = 1; level < EIGHT_COLUMNS_LEVEL; level++) {
    await page.getByRole("button", { name: "Next level" }).click();
  }
  expect(await readSceneWidth(page)).toBeGreaterThan(fewInHugeWindow);
  await page.setViewportSize(PHONE_ON_ITS_SIDE);
  expect(await readSceneWidth(page)).toBe(fewOnPhone);
});
