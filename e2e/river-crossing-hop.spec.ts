import { expect, test, type Page } from "@playwright/test";

/* Update this when new levels move it along: the wolf and the corn, and the sheep. */
const FIRST_TRADE_LEVEL = 22;

/* Counts the hops on this page since it was loaded. */
async function hopsOf(page: Page) {
  return page.evaluate(() =>
    Number(document.documentElement.dataset.hops ?? 0),
  );
}

test("an animal hops when it lands, not again after a reload", async ({
  page,
}) => {
  await page.addInitScript(() => {
    let hops = 0;
    document.addEventListener("animationstart", ({ animationName }) => {
      if (animationName === "hop") hops += 1;
      document.documentElement.dataset.hops = String(hops);
    });
  });
  await page.goto("/river-crossing");
  await page.getByRole("button", { name: "Next level" }).click();
  const sheep = page.getByRole("button", { name: /^Sheep:/ });
  // Not `click`, which waits for the pulsing button to hold still.
  const sail = page.getByRole("button", { name: "Sail" });

  await sheep.click();
  await sail.dispatchEvent("click");
  await expect(sheep).toHaveAccessibleName("Sheep: across the river");
  await expect.poll(() => hopsOf(page)).toBe(1);

  await page.reload();
  await expect(sheep).toHaveAccessibleName("Sheep: across the river");
  // The wolf can board once the boat is back: by then a hop would have started.
  await sail.dispatchEvent("click");
  await expect(page.getByRole("button", { name: /^Wolf:/ })).toBeEnabled();
  expect(await hopsOf(page)).toBe(0);
});

test("on a win the animals hop one after the other, from the left", async ({
  page,
}) => {
  await page.goto("/river-crossing");
  await page.getByRole("button", { name: "Next level" }).click();
  const sail = page.getByRole("button", { name: "Sail" });
  const sheep = page.getByRole("button", { name: /^Sheep:/ });
  const wolf = page.getByRole("button", { name: /^Wolf:/ });

  await sheep.click();
  await sail.dispatchEvent("click");
  await expect(sheep).toHaveAccessibleName("Sheep: across the river");
  await sail.dispatchEvent("click");
  await expect(wolf).toBeEnabled();
  await wolf.click();

  const hopsOnWin = page.evaluate(
    () =>
      new Promise<{ x: number; delay: number }[]>((resolve) => {
        const hops: { x: number; delay: number }[] = [];
        document.addEventListener("animationstart", (event) => {
          const animal = (event.target as Element).closest("button");
          if (event.animationName !== "cheer" || !animal) return;

          const [hop] = (event.target as Element)
            .getAnimations()
            .filter(
              (animation) =>
                (animation as CSSAnimation).animationName === "cheer",
            );
          hops.push({
            x: animal.getBoundingClientRect().x,
            delay: Number(hop.effect!.getTiming().delay),
          });
          if (hops.length === 2) resolve(hops);
        });
      }),
  );
  await sail.dispatchEvent("click");

  const [left, right] = (await hopsOnWin).toSorted((a, b) => a.x - b.x);
  expect(left.x).toBeLessThan(right.x);
  expect(left.delay).toBeLessThan(right.delay);
});

test("on a win, who came home on the trip before hops too", async ({
  page,
}) => {
  await page.goto(`/river-crossing?level=${FIRST_TRADE_LEVEL}`);
  const sail = page.getByRole("button", { name: "Sail", exact: true });

  for (const name of ["Corn", "Sheep", "Wolf"]) {
    const item = page.getByRole("button", { name: new RegExp(`^${name}:`) });
    await expect(item).toBeEnabled();
    await item.dispatchEvent("click");
    if (name === "Wolf") {
      // A player who thinks for longer than the whole dance takes: any sooner,
      // the sheep would join the end of it even if its hop never started anew.
      await page.waitForTimeout(3000);
      await page.evaluate(() => {
        const hoppers = new Set<string>();
        document.addEventListener("animationstart", (event) => {
          const label = (event.target as Element)
            .closest("button")
            ?.getAttribute("aria-label");
          if (!label || !["hop", "cheer"].includes(event.animationName)) return;

          hoppers.add(label.split(":")[0]);
          document.documentElement.dataset.hoppers = [...hoppers]
            .toSorted()
            .join();
        });
      });
    }
    await sail.dispatchEvent("click");
    await expect(item).toHaveAccessibleName(/, home$/);
  }

  await expect(page.getByText("You won!")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute(
    "data-hoppers",
    "Corn,Sheep,Wolf",
  );
});
