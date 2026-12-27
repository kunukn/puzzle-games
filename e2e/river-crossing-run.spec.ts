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

test.describe("with motion", () => {
  test.use({ contextOptions: { reducedMotion: "no-preference" } });

  test("the elephant stays away when the window changes size", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 600, height: 1000 });
    await page.goto("/river-crossing");
    for (let level = 1; level < ELEPHANT_LEVEL; level++) {
      await page.getByRole("button", { name: "Next level" }).click();
    }
    const elephant = page.getByRole("button", { name: /^Elephant:/ });

    await page
      .getByRole("button", { name: /^Mouse:/ })
      .first()
      .click();
    // Not `click`, which waits for the pulsing button to hold still.
    await page
      .getByRole("button", { name: "Sail", exact: true })
      .dispatchEvent("click");
    await expect(page.getByText("Oh no!")).toBeVisible();
    await elephant.evaluate((button) =>
      Promise.all(button.getAnimations().map(({ finished }) => finished)),
    );

    // Whether any of it shows in the scene, in the frames after the change.
    const isSeen = elephant.evaluate(
      (button) =>
        new Promise<boolean>((resolve) => {
          const scene = button.closest("section")!;
          let framesLeft = 20;

          function look() {
            const { left, right } = button.getBoundingClientRect();
            const edges = scene.getBoundingClientRect();
            const isInside = right > edges.left + 1 && left < edges.right - 1;
            if (isInside && getComputedStyle(button).opacity !== "0") {
              resolve(true);
            } else if (framesLeft-- > 0) requestAnimationFrame(look);
            else resolve(false);
          }

          window.addEventListener("resize", look, { once: true });
        }),
    );
    await page.setViewportSize({ width: 1200, height: 800 });

    expect(await isSeen).toBe(false);
  });

  test("the elephant waits for the boat, and starting over doesn't wait", async ({
    page,
  }) => {
    await page.goto("/river-crossing");
    for (let level = 1; level < ELEPHANT_LEVEL; level++) {
      await page.getByRole("button", { name: "Next level" }).click();
    }
    const elephant = page.getByRole("button", { name: /^Elephant:/ });
    const passenger = page.getByRole("button", { name: /^Mouse:/ }).first();
    const readGlide = (item: typeof elephant) =>
      item.evaluate((button) => {
        const glide = button
          .getAnimations()
          .find(
            (animation) =>
              animation instanceof CSSTransition &&
              animation.transitionProperty === "translate",
          );
        const { delay, endTime } = glide!.effect!.getComputedTiming();

        return { start: Number(delay), end: Number(endTime) };
      });

    await passenger.click();
    await page
      .getByRole("button", { name: "Sail", exact: true })
      .dispatchEvent("click");
    await expect(page.getByText("Oh no!")).toBeVisible();
    const flight = await readGlide(elephant);
    const crossing = await readGlide(passenger);
    expect(flight.start).toBeGreaterThanOrEqual(crossing.end);

    // Long before the elephant is gone, or has even moved.
    await page.getByRole("button", { name: "Play again" }).click();
    await expect(page.getByText("Oh no!")).toBeHidden();
    await passenger.click();
    await expect(passenger).toHaveAttribute("aria-pressed", "true");
    // Nothing is left of the loss: it still stands on the shore later on.
    await page.waitForTimeout(flight.end);
    const isInScene = await elephant.evaluate((button) => {
      const { left, right } = button.getBoundingClientRect();
      const edges = button.closest("section")!.getBoundingClientRect();

      return left >= edges.left && right <= edges.right;
    });
    expect(isInScene).toBe(true);
    await expect(elephant).toHaveCSS("opacity", "1");
  });
});
