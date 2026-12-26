import { expect, test } from "@playwright/test";

// Without it the sail button pulses, and Playwright waits for it to hold still.
test.use({ contextOptions: { reducedMotion: "reduce" } });

test("a reload in the middle of a level keeps the game", async ({ page }) => {
  await page.goto("/river-crossing");
  await page.getByRole("button", { name: "Next level" }).click();
  const sheep = page.getByRole("button", { name: /^Sheep:/ });
  const wolf = page.getByRole("button", { name: /^Wolf:/ });

  await sheep.click();
  await page.getByRole("button", { name: "Sail" }).click();
  await expect(sheep).toHaveAccessibleName("Sheep: across the river");
  const [sheepName, wolfName] = [
    await sheep.getAttribute("aria-label"),
    await wolf.getAttribute("aria-label"),
  ];

  await page.reload();
  await expect(page.getByRole("button", { name: /^Level 2:/ })).toBeVisible();
  await expect(sheep).toHaveAttribute("aria-label", sheepName ?? "");
  await expect(wolf).toHaveAttribute("aria-label", wolfName ?? "");
  await expect(page.getByRole("button", { name: /^1 step/ })).toBeVisible();
});
