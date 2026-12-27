import { expect, test } from "@playwright/test";

// The narrowest phone we design for, with the browser's own bars showing.
test.use({
  viewport: { width: 360, height: 640 },
  isMobile: true,
  hasTouch: true,
});

/* A mistake behind the dock is one the player can't see to look for. */
test("the dock covers no part of the screens on any level", async ({
  page,
}) => {
  await page.goto("/find-mistakes");

  const lowerScreen = page.getByRole("region", { name: "Screen 2" });
  const giveUp = page.getByRole("button", { name: "Give up" });
  const levels = page.getByRole("radio");
  await expect(giveUp).toBeVisible();

  for (let level = 0; level < (await levels.count()); level++) {
    // The radio itself is visually hidden; the arrow keys move along the levels.
    if (level > 0) await levels.nth(level - 1).press("ArrowRight");
    await expect(levels.nth(level)).toBeChecked();

    const screen = (await lowerScreen.boundingBox())!;
    const button = (await giveUp.boundingBox())!;
    expect(screen.y + screen.height).toBeLessThanOrEqual(button.y);
  }
});
