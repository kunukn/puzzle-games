import { expect, test, type Page } from "@playwright/test";

type Scheme = "light" | "dark";

/* What a player sees: the page, a `dark:` class, and the browser's bars. */
async function coloursOf(page: Page) {
  return page.evaluate(() => ({
    page: getComputedStyle(document.body).backgroundColor,
    tag: getComputedStyle(
      [...document.querySelectorAll("span")].find(
        (element) => element.textContent === "Alpha",
      )!,
    ).backgroundColor,
    bars: [
      ...document.querySelectorAll<HTMLMetaElement>("meta[name=theme-color]"),
    ].find((meta) => matchMedia(meta.media).matches)?.content,
  }));
}

async function openLanding(page: Page, device: Scheme) {
  await page.emulateMedia({ colorScheme: device });
  await page.goto("/");
  await expect(page.getByText("Alpha").first()).toBeVisible();
}

async function choose(page: Page, name: "Device" | "Light" | "Dark") {
  await page.getByRole("button", { name: "App settings" }).click();
  await page.getByRole("radio", { name }).check({ force: true });
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
}

for (const [device, choice] of [
  ["light", "Dark"],
  ["dark", "Light"],
] as const) {
  test(`${choice} on a ${device} device looks like a device set to it`, async ({
    page,
  }) => {
    const chosen = choice === "Dark" ? "dark" : "light";
    await openLanding(page, chosen);
    const expected = await coloursOf(page);
    await openLanding(page, device);
    const before = await coloursOf(page);
    expect(before.page).not.toBe(expected.page);
    expect(before.tag).not.toBe(expected.tag);

    await choose(page, choice);
    expect(await coloursOf(page)).toEqual(expected);

    await page.reload();
    await expect(page.getByText("Alpha").first()).toBeVisible();
    expect(await coloursOf(page)).toEqual(expected);

    await choose(page, "Device");
    expect(await coloursOf(page)).toEqual(before);
  });
}

/* Without the app's code: only what index.html does by itself. */
test("a chosen theme is there before the app starts", async ({ page }) => {
  await openLanding(page, "light");
  await choose(page, "Dark");

  await page.route("**/src/main.tsx*", (route) => route.abort());
  await page.reload();

  expect(
    await page.evaluate(() => document.documentElement.dataset.theme),
  ).toBe("dark");
});
