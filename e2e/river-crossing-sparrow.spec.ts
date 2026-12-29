import { expect, test } from "@playwright/test";

/* Update this when new levels move it along: a cat, a cow and a sparrow. */
const FIRST_SPARROW_LEVEL = 19;

test.use({
  // The smallest scene, where the sail button is closest to the sparrow.
  viewport: { width: 360, height: 640 },
  contextOptions: { reducedMotion: "reduce" },
});

test("the sparrow rides on the cow, and a tap on it there gets it off", async ({
  page,
}) => {
  await page.goto("/river-crossing");
  for (let level = 1; level < FIRST_SPARROW_LEVEL; level++) {
    await page.getByRole("button", { name: "Next level" }).click();
  }
  const cat = page.getByRole("button", { name: /^Cat:/ });
  const cow = page.getByRole("button", { name: /^Cow:/ });
  const sparrow = page.getByRole("button", { name: /^Sparrow:/ });
  const sail = page.getByRole("button", { name: "Sail", exact: true });

  // It has a seat first, and makes room for the cow by itself.
  await sparrow.click();
  await cow.click();
  await expect(cow).toHaveAttribute("aria-pressed", "true");
  const cowBox = (await cow.boundingBox())!;
  const sparrowBox = (await sparrow.boundingBox())!;
  expect(sparrowBox.x).toBeGreaterThan(cowBox.x);
  expect(sparrowBox.x + sparrowBox.width).toBeLessThan(cowBox.x + cowBox.width);

  // On its head, close to the sail button.
  await sparrow.click({
    position: { x: sparrowBox.width / 2, y: sparrowBox.height / 4 },
  });
  await expect(sparrow).toHaveAttribute("aria-pressed", "false");

  await sparrow.click();
  await sail.click();
  await expect(cow).toHaveAccessibleName(/across the river/);
  await sail.click();
  await expect(cat).toHaveAttribute("aria-disabled", "false");
  await cat.click();
  await sail.click();
  await expect(page.getByText("You won!")).toBeVisible();
});
