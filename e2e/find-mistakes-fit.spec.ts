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
  const nextLevel = page.getByRole("button", { name: "Next level" });

  for (let number = 1; ; number++) {
    await expect(
      page.getByRole("button", { name: new RegExp(`^Level ${number}:`) }),
    ).toBeVisible();

    const isBottomInView = await lowerScreen.evaluate((screen) => {
      const { left, width, bottom } = screen.getBoundingClientRect();

      return screen.contains(
        document.elementFromPoint(left + width / 2, bottom - 1),
      );
    });
    expect(isBottomInView, `level ${number}`).toBe(true);

    if (await nextLevel.isDisabled()) break;
    await nextLevel.click();
  }
});
