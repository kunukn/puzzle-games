import { expect, type Locator, test } from "@playwright/test";

/* Update this when new levels move it along: the wolf and the corn, and the sheep. */
const FIRST_TRADE_LEVEL = 22;

// Without it the sail button pulses, and Playwright waits for it to hold still.
test.use({ contextOptions: { reducedMotion: "reduce" } });

test("two sides trade places, and who goes down lands in the faded spot", async ({
  page,
}) => {
  await page.goto("/river-crossing");
  for (let level = 1; level < FIRST_TRADE_LEVEL; level++) {
    await page.getByRole("button", { name: "Next level" }).click();
  }
  const placeOf = (locator: Locator) =>
    locator.evaluate((element) => {
      const { x, y } = element.getBoundingClientRect();

      return `${Math.round(x)},${Math.round(y)}`;
    });
  // Only the sheep's: the wolf and the corn go up, as on other levels.
  const spot = page.getByTestId("home-spot");
  await expect(spot).toHaveCount(1);
  const spotPlace = await placeOf(spot);

  for (const name of ["Corn", "Sheep", "Wolf"]) {
    await page.getByRole("button", { name: new RegExp(`^${name}:`) }).click();
    await page.getByRole("button", { name: "Sail", exact: true }).click();
    await expect(
      page.getByRole("button", { name: new RegExp(`^${name}:.*, home$`) }),
    ).toBeVisible();
  }

  await expect(page.getByText("You won!")).toBeVisible();
  await expect(spot).toHaveCount(0);
  expect(await placeOf(page.getByRole("button", { name: /^Sheep:/ }))).toBe(
    spotPlace,
  );
});
