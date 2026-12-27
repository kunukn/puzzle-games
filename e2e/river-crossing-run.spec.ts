import { expect, test } from "@playwright/test";

/* Update this when new levels move it along: two mice and an elephant. */
const ELEPHANT_LEVEL = 12;

test.use({ contextOptions: { reducedMotion: "reduce" } });

test("the elephant faces the way it runs from the mouse", async ({ page }) => {
  await page.goto("/river-crossing");
  for (let level = 1; level < ELEPHANT_LEVEL; level++) {
    await page.getByRole("button", { name: "Next level" }).click();
  }

  const elephant = page.getByRole("button", { name: /^Elephant:/ });
  const readElephant = () =>
    elephant.evaluate((button) => ({
      x: button.getBoundingClientRect().x,
      // Below zero when the drawing, which looks to the right, is mirrored.
      isMirrored: button.querySelector("svg")!.getScreenCTM()!.a < 0,
    }));
  const ways = new Set<string>();

  // The line-up is random, so play until it has run both ways.
  for (let game = 0; game < 40 && ways.size < 2; game++) {
    const before = await readElephant();
    expect(before.isMirrored).toBe(false);

    await page
      .getByRole("button", { name: /^Mouse:/ })
      .first()
      .click();
    await page.getByRole("button", { name: "Sail", exact: true }).click();
    await expect(page.getByText("Oh no!")).toBeVisible();

    const after = await readElephant();
    const way = after.x < before.x ? "left" : "right";
    expect(after.isMirrored).toBe(way === "left");
    ways.add(way);

    await page.getByRole("button", { name: "Play again" }).click();
    await expect(page.getByText("Oh no!")).toBeHidden();
  }

  expect([...ways].toSorted()).toEqual(["left", "right"]);
});
