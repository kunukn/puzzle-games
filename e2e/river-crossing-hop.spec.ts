import { expect, test, type Page } from "@playwright/test";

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

  // From here on, the only hops are the ones for the win.
  const hopsOnWin = page.evaluate(
    () =>
      new Promise<{ x: number; delay: number }[]>((resolve) => {
        const hops: { x: number; delay: number }[] = [];
        document.addEventListener("animationstart", (event) => {
          const animal = (event.target as Element).closest("button");
          if (event.animationName !== "hop" || !animal) return;

          const [hop] = (event.target as Element)
            .getAnimations()
            .filter(
              (animation) =>
                (animation as CSSAnimation).animationName === "hop",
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
