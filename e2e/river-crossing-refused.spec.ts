import { expect, test, type Page } from "@playwright/test";

/* Taps an item, and tells whether it shakes. */
async function shakesAfterTap(page: Page, name: RegExp) {
  return page.getByRole("button", { name }).evaluate((button: HTMLElement) => {
    button.click();

    return button.getAnimations().some(({ id }) => id === "shake");
  });
}

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test(`someone who can't board shakes from the second tap, with motion "${reducedMotion}"`, async ({
    page,
  }) => {
    const isShaking = reducedMotion === "no-preference";
    await page.emulateMedia({ reducedMotion });
    await page.goto("/river-crossing");
    await page.getByRole("button", { name: "Next level" }).click();

    // The wolf takes the only seat, so the sheep doesn't fit.
    expect(await shakesAfterTap(page, /^Wolf:/)).toBe(false);
    expect(await shakesAfterTap(page, /^Sheep:/)).toBe(false);
    expect(await shakesAfterTap(page, /^Sheep:/)).toBe(isShaking);

    // Getting out and in again is allowed, however fast.
    expect(await shakesAfterTap(page, /^Wolf:/)).toBe(false);
    expect(await shakesAfterTap(page, /^Wolf:/)).toBe(false);

    // Now the boat is on the other shore.
    // Dispatched, as Playwright waits for a pulsing button to stand still.
    await page.getByRole("button", { name: "Sail" }).dispatchEvent("click");
    await expect(
      page.getByRole("button", { name: "Wolf: across the river" }),
    ).toBeVisible();
    expect(await shakesAfterTap(page, /^Sheep:/)).toBe(false);
    expect(await shakesAfterTap(page, /^Sheep:/)).toBe(isShaking);
  });
}
