import { expect, test, type Page } from "@playwright/test";

/* Two cats and an owl, with two seats. Update this when new levels move it along. */
const OWL_LEVEL = 10;

/* Taps someone, and tells whether the owl starts to nod. */
async function nodsAfterTap(page: Page, name: RegExp) {
  return page
    .getByRole("button", { name })
    .first()
    .evaluate((button: HTMLElement) => {
      const nods = () =>
        document.getAnimations().filter(({ id }) => id === "nod");
      const earlier = nods();
      button.click();

      return nods().some((animation) => !earlier.includes(animation));
    });
}

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test(`the sleeping owl nods only when it is moved, with motion "${reducedMotion}"`, async ({
    page,
  }) => {
    const isNodding = reducedMotion === "no-preference";
    await page.emulateMedia({ reducedMotion });
    await page.goto(`/river-crossing?level=${OWL_LEVEL}`);

    expect(await nodsAfterTap(page, /^Owl:/)).toBe(isNodding);
    expect(await nodsAfterTap(page, /^Owl:/)).toBe(isNodding);

    expect(await nodsAfterTap(page, /^Cat:/)).toBe(false);
    await page.getByRole("button", { name: "Sail" }).dispatchEvent("click");
    await expect(
      page.getByRole("button", { name: "Cat: across the river" }),
    ).toBeVisible();
    // The boat is on the other shore, so it can't get in.
    expect(await nodsAfterTap(page, /^Owl:/)).toBe(false);
  });
}
