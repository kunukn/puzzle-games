import { expect, test } from "@playwright/test";

const PROGRESS_KEY = "puzzle:river-crossing";

// Without it the sail button pulses, and Playwright waits for it to hold still.
test.use({ contextOptions: { reducedMotion: "reduce" } });

/* A game that is open holds its progress in memory too, not only in storage. */
test("deleting progress locks an open game's levels again", async ({
  page,
}) => {
  await page.goto("/river-crossing");
  await page.getByRole("button", { name: "App settings" }).click();
  await page.getByRole("switch", { name: "Open all levels" }).click();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: /^Sheep:/ }).click();
  await page.getByRole("button", { name: "Sail" }).click();
  await page.getByRole("button", { name: "Next level" }).last().click();
  await expect(page.getByRole("button", { name: /^Level 2:/ })).toBeVisible();

  const openQuestion = async () => {
    await page.getByRole("button", { name: "App settings" }).click();
    await page.getByRole("button", { name: "Delete progress" }).click();
  };
  const savedProgress = () =>
    page.evaluate((key) => localStorage.getItem(key), PROGRESS_KEY);

  // The question starts on "Keep", so Enter deletes nothing.
  await openQuestion();
  await expect(page.getByRole("button", { name: "Keep" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("alertdialog")).toBeHidden();
  expect(await savedProgress()).toContain("first-trip");

  await page.getByRole("button", { name: "Delete progress" }).click();
  await page.getByRole("button", { name: "Delete", exact: true }).click();

  await expect(page.getByRole("button", { name: /^Level 1:/ })).toBeVisible();
  await expect(page.getByRole("button", { name: "Next level" })).toBeDisabled();
  expect(await savedProgress()).not.toContain("first-trip");
});

test("the landing page deletes every game's progress, but no settings", async ({
  page,
}) => {
  await page.goto("/river-crossing");
  await page.getByRole("button", { name: "App settings" }).click();
  await page.getByRole("switch", { name: "Open all levels" }).click();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: /^Sheep:/ }).click();
  await page.getByRole("button", { name: "Sail" }).click();
  await page.getByRole("button", { name: "Next level" }).last().click();

  await page.goto("/");
  await page.getByRole("button", { name: "App settings" }).click();
  await page.getByRole("button", { name: "Delete progress" }).click();
  await expect(
    page.getByRole("alertdialog", { name: "Delete all stars and best games?" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Delete", exact: true }).click();
  await expect(page.getByRole("alertdialog")).toBeHidden();

  // Level 1 again, and the levels still closed as chosen in the settings.
  await page.goto("/river-crossing");
  await expect(page.getByRole("button", { name: /^Level 1:/ })).toBeVisible();
  await expect(page.getByRole("button", { name: "Next level" })).toBeDisabled();
});
