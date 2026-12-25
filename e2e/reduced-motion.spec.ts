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
