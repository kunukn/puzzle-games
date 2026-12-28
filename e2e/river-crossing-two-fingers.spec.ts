import { expect, test, type Page } from "@playwright/test";

type Point = { x: number; y: number };
type Finger = Point & { id: number };

const THUMB: Finger = { id: 9, x: 4, y: 840 };

test.use({ viewport: { width: 393, height: 852 }, hasTouch: true });

/*
 * Real touches through the browser's own gesture handling, unlike events.
 * "End" lifts the given fingers, or all of them when there are none.
 */
async function touchscreenOf(page: Page) {
  const session = await page.context().newCDPSession(page);

  return async (type: "Start" | "Move" | "End", fingers: Finger[]) => {
    await session.send("Input.dispatchTouchEvent", {
      type: `touch${type}`,
      touchPoints: fingers,
    });
  };
}

/* Resolves once a move to or from the boat is over. */
async function waitUntilStill(button: Element) {
  const moves = button
    .getAnimations()
    .filter((animation) => animation instanceof CSSTransition);
  await Promise.all(moves.map(({ finished }) => finished));
}

async function middleOf(page: Page, name: RegExp): Promise<Point> {
  const box = await page.getByRole("button", { name }).boundingBox();

  return { x: box!.x + box!.width / 2, y: box!.y + box!.height / 2 };
}

/* The sheep and the dog, with two seats: both fit, in either order. */
async function openLevelWithSheepAndDog(page: Page) {
  await page.goto("/river-crossing");
  const dog = page.getByRole("button", { name: /^Dog:/ });
  await expect(page.getByRole("button", { name: /^Sheep:/ })).toBeVisible();
  while (!(await dog.isVisible())) {
    await page.getByRole("button", { name: "Next level" }).click();
  }

  return {
    touch: await touchscreenOf(page),
    sheep: { id: 0, ...(await middleOf(page, /^Sheep:/)) },
    dog: { id: 1, ...(await middleOf(page, /^Dog:/)) },
    sheepAboard: page.getByRole("button", { name: "Sheep: in the boat" }),
    dogAboard: page.getByRole("button", { name: "Dog: in the boat" }),
  };
}

test("two animals tapped at once both board, and both get off again", async ({
  page,
}) => {
  const { touch, sheep, dog, sheepAboard, dogAboard } =
    await openLevelWithSheepAndDog(page);

  await touch("Start", [sheep, dog]);
  await touch("End", []);
  await expect(sheepAboard).toBeVisible();
  await expect(dogAboard).toBeVisible();

  // One gets off first, so the other's seat moves under its finger.
  await sheepAboard.evaluate(waitUntilStill);
  await dogAboard.evaluate(waitUntilStill);
  const seats = [
    { id: 0, ...(await middleOf(page, /^Sheep:/)) },
    { id: 1, ...(await middleOf(page, /^Dog:/)) },
  ].toSorted((a, b) => a.x - b.x);
  await touch("Start", seats);
  await touch("End", [seats[0]]);
  await expect(page.getByRole("button", { name: /: in the boat/ })).toHaveCount(
    1,
  );
  await page
    .getByRole("button", { name: /: in the boat/ })
    .evaluate(waitUntilStill);
  await touch("End", []);
  await expect(sheepAboard).toBeHidden();
  await expect(dogAboard).toBeHidden();
});

test("two fingers that drift apart still tap, and don't zoom the page", async ({
  page,
}) => {
  const { touch, sheep, dog, sheepAboard, dogAboard } =
    await openLevelWithSheepAndDog(page);
  const outwards = Math.sign(dog.x - sheep.x);

  await touch("Start", [sheep, dog]);
  for (const drift of [5, 10, 15, 20, 25]) {
    await touch("Move", [
      { ...sheep, x: sheep.x - outwards * drift },
      { ...dog, x: dog.x + outwards * drift },
    ]);
  }
  await touch("End", []);

  await expect(sheepAboard).toBeVisible();
  await expect(dogAboard).toBeVisible();
  expect(await page.evaluate(() => window.visualViewport!.scale)).toBe(1);
});

test("a thumb resting beside the animals doesn't block a tap", async ({
  page,
}) => {
  const { touch, sheep, sheepAboard } = await openLevelWithSheepAndDog(page);

  await touch("Start", [THUMB]);
  await touch("Start", [THUMB, sheep]);
  await touch("End", [sheep]);

  await expect(sheepAboard).toBeVisible();
  await touch("End", []);
});

test("a finger that slides off its animal doesn't tap it", async ({ page }) => {
  const { touch, sheep, dog, sheepAboard, dogAboard } =
    await openLevelWithSheepAndDog(page);

  await touch("Start", [sheep, dog]);
  await touch("Move", [{ ...sheep, y: sheep.y + 90 }, dog]);
  await touch("End", []);

  await expect(dogAboard).toBeVisible();
  await expect(sheepAboard).toBeHidden();
});

test("a tap counts once: alone, and if the browser clicks after two fingers", async ({
  page,
}) => {
  const { touch, sheep, dog, sheepAboard, dogAboard } =
    await openLevelWithSheepAndDog(page);

  await touch("Start", [sheep]);
  await touch("End", []);
  await expect(sheepAboard).toBeVisible();

  await touch("Start", [dog, THUMB]);
  await touch("End", []);
  await expect(dogAboard).toBeVisible();
  // Chromium doesn't, but other browsers may.
  await dogAboard.dispatchEvent("click", { detail: 1 });
  await expect(dogAboard).toBeVisible();
});

test.describe("the help's tip about two fingers", () => {
  const openHelp = async (page: Page) => {
    await openLevelWithSheepAndDog(page);
    await page.getByRole("button", { name: "How to play" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();

    return page.getByText("Two fingers are faster");
  };

  test("shows on a touchscreen", async ({ page }) => {
    await expect(await openHelp(page)).toBeVisible();
  });

  test.describe("with only a mouse", () => {
    test.use({ hasTouch: false });

    test("is left out", async ({ page }) => {
      await expect(await openHelp(page)).toBeHidden();
    });
  });
});
