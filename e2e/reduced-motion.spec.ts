import { expect, test, type Page } from "@playwright/test";

/* What glides right after a tap: transitions that move something. */
async function glidesAfter(page: Page, name: RegExp) {
  return page
    .getByRole("button", { name })
    .evaluate(async (button: HTMLElement) => {
      button.click();
      // Two frames: React has rendered, and the browser has started them.
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );

      return document
        .getAnimations()
        .filter(
          (animation) =>
            animation instanceof CSSTransition &&
            animation.transitionProperty === "translate",
        ).length;
    });
}

for (const reducedMotion of ["reduce", "no-preference"] as const) {
  test(`river crossing with motion "${reducedMotion}"`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/river-crossing");

    const glides = [
      await glidesAfter(page, /^Sheep:/),
      await glidesAfter(page, /^Sail/),
    ];

    expect(glides.map((count) => count > 0)).toEqual(
      reducedMotion === "reduce" ? [false, false] : [true, true],
    );
  });
}

/* No other page has the switch, so turned off it must not follow the player there. */
test("the animations switch stops River Crossing, and no other game", async ({
  page,
}) => {
  await page.goto("/river-crossing");
  await page.getByRole("button", { name: "App settings" }).click();
  await page.getByRole("switch", { name: "Animations" }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  expect(await glidesAfter(page, /^Sheep:/)).toBe(0);

  // By links, not a reload: the page left behind has to clean up.
  await page.getByRole("link", { name: "Home" }).click();
  await page.getByRole("link", { name: /Treasure Dig/ }).click();
  const board = page.getByRole("region", { name: "Treasure map" });
  await expect(board).toBeVisible();

  // Won or lost, the chest ends up on the board and moves as it appears.
  const isChestMoving = await board.evaluate(async (map: HTMLElement) => {
    for (;;) {
      const square = map.querySelector<HTMLButtonElement>("button:enabled");
      if (!square) break;

      square.click();
      await new Promise((resolve) => requestAnimationFrame(resolve));
    }

    return map
      .getAnimations({ subtree: true })
      .some((animation) => animation instanceof CSSAnimation);
  });
  expect(isChestMoving).toBe(true);
});
