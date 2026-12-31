import { expect, test, type Page } from "@playwright/test";

/* Update this when new levels move it along. */
const FIRST_DONKEY_LEVEL = 24;

/* Taps a button, and tells whether it shakes. */
async function shakesAfterTap(page: Page, name: RegExp) {
  return page
    .getByRole("button", { name })
    .first()
    .evaluate((button: HTMLElement) => {
      // The last tap's shake may still be going on.
      const earlier = button.getAnimations();
      button.click();

      return button
        .getAnimations()
        .some(
          (animation) =>
            animation.id === "shake" && !earlier.includes(animation),
        );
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

  test(`the sail button shakes from the second tap while the boat can't leave, with motion "${reducedMotion}"`, async ({
    page,
  }) => {
    const isShaking = reducedMotion === "no-preference";
    await page.emulateMedia({ reducedMotion });
    await page.goto(`/river-crossing?level=${FIRST_DONKEY_LEVEL}`);

    // The donkey wants its corn aboard.
    expect(await shakesAfterTap(page, /^Donkey:/)).toBe(false);
    expect(await shakesAfterTap(page, /^Sail$/)).toBe(false);
    expect(await shakesAfterTap(page, /^Sail$/)).toBe(isShaking);
    expect(await shakesAfterTap(page, /^Sail$/)).toBe(isShaking);

    // With the corn it may leave, and never says no.
    expect(await shakesAfterTap(page, /^Corn:/)).toBe(false);
    expect(await shakesAfterTap(page, /^Sail$/)).toBe(false);
    await expect(
      page.getByRole("button", { name: "Corn: across the river" }),
    ).toBeVisible();
  });
}
