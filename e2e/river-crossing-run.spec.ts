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
    // It turns invisible once it has left.
    await expect(elephant).toHaveCSS("opacity", "0");

    // Whether any of it shows in the scene, in the frames after the change.
    // Listening has to begin before the change, so it isn't one long call.
    await elephant.evaluate((button) => {
      const scene = button.closest("section")!;
      let framesLeft = 20;

      function look() {
        const { left, right } = button.getBoundingClientRect();
        const edges = scene.getBoundingClientRect();
        const isInside = right > edges.left + 1 && left < edges.right - 1;
        if (isInside && getComputedStyle(button).opacity !== "0") {
          document.documentElement.dataset.elephant = "seen";
        } else if (framesLeft-- > 0) requestAnimationFrame(look);
        else document.documentElement.dataset.elephant = "gone";
      }

      window.addEventListener("resize", look, { once: true });
    });
    await page.setViewportSize({ width: 1200, height: 800 });

    await expect(page.locator("html")).toHaveAttribute(
      "data-elephant",
      /seen|gone/,
    );
    await expect(page.locator("html")).toHaveAttribute("data-elephant", "gone");
  });

  test("a loss waits for the boat, then warns, then strikes", async ({
    page,
  }) => {
    await page.goto("/river-crossing");
    for (let level = 1; level < ELEPHANT_LEVEL; level++) {
      await page.getByRole("button", { name: "Next level" }).click();
    }
    const passenger = page.getByRole("button", { name: /^Mouse:/ }).first();
    await passenger.click();
    await expect(passenger).toHaveAttribute("aria-pressed", "true");

    // When each thing happened, in milliseconds after the boat left.
    const times = await page
      .getByRole("region", { name: "River" })
      .evaluate(async (scene) => {
        const find = (label: string) =>
          scene.querySelector<HTMLElement>(`button[aria-label^="${label}"]`)!;
        const mouse = scene.querySelector('button[aria-pressed="true"]')!;
        const elephant = find("Elephant");
        const placeOf = (item: Element) => {
          const { x, y } = item.getBoundingClientRect();

          return [Math.round(x), Math.round(y)].join();
        };
        const start = performance.now();
        const home = placeOf(elephant);
        let lastPlace = placeOf(mouse);
        let landed = 0;
        let warned = 0;

        find("Sail").click();
        for (;;) {
          await new Promise(requestAnimationFrame);
          const now = performance.now() - start;
          if (placeOf(mouse) !== lastPlace) landed = now;
          lastPlace = placeOf(mouse);
          if (!warned && scene.querySelector('[data-testid="alert-sign"]')) {
            warned = now;
          }
          if (placeOf(elephant) !== home || now > 5000) {
            return { landed, warned, fled: now };
          }
        }
      });

    expect(times.landed).toBeGreaterThan(0);
    expect(times.warned).toBeGreaterThan(times.landed);
    // Time enough to see the sign.
    expect(times.fled - times.warned).toBeGreaterThan(400);
    expect(times.fled).toBeLessThan(5000);
  });

  test("starting over doesn't wait for the loss to play out", async ({
    page,
  }) => {
    await page.goto("/river-crossing");
    for (let level = 1; level < ELEPHANT_LEVEL; level++) {
      await page.getByRole("button", { name: "Next level" }).click();
    }
    const elephant = page.getByRole("button", { name: /^Elephant:/ });
    const passenger = page.getByRole("button", { name: /^Mouse:/ }).first();
    const sign = page.getByTestId("alert-sign");

    await passenger.click();
    await page
      .getByRole("button", { name: "Sail", exact: true })
      .dispatchEvent("click");
    await expect(sign).toBeVisible();
    await page.getByRole("button", { name: "Play again" }).click();

    await expect(sign).toBeHidden();
    await passenger.click();
    await expect(passenger).toHaveAttribute("aria-pressed", "true");
    // Longer than the rest of the loss would have taken: nobody runs after all.
    await page.waitForTimeout(2500);
    const isInScene = await elephant.evaluate((button) => {
      const { left, right } = button.getBoundingClientRect();
      const edges = button.closest("section")!.getBoundingClientRect();

      return left >= edges.left && right <= edges.right;
    });
    expect(isInScene).toBe(true);
    await expect(elephant).toHaveCSS("opacity", "1");
  });
});
