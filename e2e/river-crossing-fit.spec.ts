import { expect, test } from "@playwright/test";

// The narrowest phone we design for, with the browser's own bars showing.
test.use({
  viewport: { width: 360, height: 640 },
  isMobile: true,
  hasTouch: true,
  contextOptions: { reducedMotion: "reduce" },
});

/* A second line of rule signs, or a taller page, pushes the buttons out. */
test("every level's buttons are in view without scrolling", async ({
  page,
}) => {
  await page.goto("/river-crossing");
  await page.getByRole("button", { name: "App settings" }).click();
  await page.getByRole("switch", { name: "Open all levels" }).click();
  await page.keyboard.press("Escape");

  const startOver = page.getByRole("button", { name: "Start over" });
  const nextLevel = page.getByRole("button", { name: "Next level" });
  const cutOff: number[] = [];
  let level = 1;

  for (; ; level++) {
    await expect(
      page.getByRole("button", { name: `Level ${level}:` }),
    ).toBeVisible();

    const bottom = await startOver.evaluate(
      (button) => button.getBoundingClientRect().bottom + window.scrollY,
    );
    if (bottom > 640) cutOff.push(level);
    if (await nextLevel.isDisabled()) break;

    await nextLevel.click();
  }

  expect(cutOff).toEqual([]);
  // The levels really were all open.
  expect(level).toBeGreaterThanOrEqual(110);
});
