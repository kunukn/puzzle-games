import { expect, test } from "@playwright/test";
import { SEEN_SWAP_HELP } from "./swapHelp";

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
  // The help opens by itself.
  await expect(
    page.getByText("Bring everyone to their faded picture"),
  ).toBeVisible();
  expect(
    await page.evaluate((key) => localStorage.getItem(key), SEEN_SWAP_HELP.key),
  ).toBe(SEEN_SWAP_HELP.value);
  await page.keyboard.press("Escape");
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
