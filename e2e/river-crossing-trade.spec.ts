import { expect, test } from "@playwright/test";

/* Update this when new levels move it along: the wolf and the corn, and the sheep. */
const FIRST_TRADE_LEVEL = 21;

// Without it the sail button pulses, and Playwright waits for it to hold still.
test.use({ contextOptions: { reducedMotion: "reduce" } });

test("two sides trade places, each into the spot across from it", async ({
  page,
}) => {
  await page.goto("/river-crossing");
  for (let level = 1; level < FIRST_TRADE_LEVEL; level++) {
    await page.getByRole("button", { name: "Next level" }).click();
  }
  const spots = page.getByTestId("home-spot");
  await expect(spots).toHaveCount(3);
  const spotPlaces = await spots.evaluateAll((elements) =>
    elements.map((element) => {
      const { x, y } = element.getBoundingClientRect();

      return `${Math.round(x)},${Math.round(y)}`;
    }),
  );

  for (const name of ["Corn", "Sheep", "Wolf"]) {
    await page.getByRole("button", { name: new RegExp(`^${name}:`) }).click();
    await page.getByRole("button", { name: "Sail", exact: true }).click();
    await expect(
      page.getByRole("button", { name: new RegExp(`^${name}:.*, home$`) }),
    ).toBeVisible();
  }

  await expect(page.getByText("You won!")).toBeVisible();
  await expect(spots).toHaveCount(0);
  const itemPlaces = await page
    .getByRole("button", { name: /, home$/ })
    .evaluateAll((elements) =>
      elements.map((element) => {
        const { x, y } = element.getBoundingClientRect();

        return `${Math.round(x)},${Math.round(y)}`;
      }),
    );
  expect(itemPlaces.toSorted()).toEqual(spotPlaces.toSorted());
});
