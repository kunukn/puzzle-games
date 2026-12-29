import { expect, test } from "@playwright/test";

// The narrowest phone we design for, with the browser's own bars showing.
test.use({
  viewport: { width: 360, height: 640 },
  isMobile: true,
  hasTouch: true,
  contextOptions: { reducedMotion: "reduce" },
});

/*
 * A second line of rule signs, or a taller page, pushes the buttons out. A long
 * level's dots would leave one or two on a second row.
 */
test("every level's buttons are in view, and its trip dots in one row", async ({
  page,
}) => {
  await page.goto("/river-crossing");

  const startOver = page.getByRole("button", { name: "Start over" });
  const nextLevel = page.getByRole("button", { name: "Next level" });
  const tripDots = page.getByRole("button", { name: /^0 steps/ });
  const cutOff: string[] = [];
  const wrapped: string[] = [];
  const picker = page.getByRole("button", { name: /^Level \d+:/ });
  let level = "";
  let levelCount = 0;

  for (; ; levelCount++) {
    // Not counted: numbers may skip places left open for levels to come.
    await expect(picker).not.toHaveAccessibleName(level);
    level = (await picker.getAttribute("aria-label")) ?? "";

    const bottom = await startOver.evaluate(
      (button) => button.getBoundingClientRect().bottom + window.scrollY,
    );
    if (bottom > 640) cutOff.push(level);

    const rowCount = await tripDots.evaluate(
      ({ children }) =>
        new Set([...children].map((dot) => dot.getBoundingClientRect().top))
          .size,
    );
    if (rowCount > 1) wrapped.push(level);
    if (await nextLevel.isDisabled()) break;

    await nextLevel.click();
  }

  expect(cutOff).toEqual([]);
  expect(wrapped).toEqual([]);
  // The levels really were all open.
  expect(levelCount).toBeGreaterThanOrEqual(190);
});
