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
