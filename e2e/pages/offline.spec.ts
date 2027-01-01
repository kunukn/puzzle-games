import { expect, test, type Response } from "@playwright/test";

// The other specs block the service worker; this one is about it.
test.use({
  serviceWorkers: "allow",
  // Without it the sail button pulses, and Playwright waits for it to hold still.
  contextOptions: { reducedMotion: "reduce" },
});

/* One visit online is enough to play everything offline (0010). */
test("after one visit, everything works without a connection", async ({
  page,
  context,
  baseURL,
}) => {
  await page.goto("./");
  // Active only once every file is in the cache.
  await page.evaluate(() => navigator.serviceWorker.ready);

  await context.setOffline(true);
  const fromNetwork: string[] = [];
  page.on("response", (response: Response) => {
    if (response.url().startsWith(baseURL!) && !response.fromServiceWorker()) {
      fromNetwork.push(response.url());
    }
  });
  const failed: string[] = [];
  page.on("requestfailed", (request) => failed.push(request.url()));

  await page.reload();
  // River Crossing's code and sounds weren't needed by the visit online.
  const sound = page.waitForResponse(/\/sounds\/win\.mp3$/);
  await page.getByRole("link", { name: "River Crossing" }).click();
  await expect(page.getByRole("button", { name: /^Sheep:/ })).toBeVisible();
  expect((await sound).headers()["content-type"]).toContain("audio/");

  // Nor was Find 5 Mistakes' code.
  await page.getByRole("link", { name: "Home" }).click();
  await page.getByRole("link", { name: "Find 5 Mistakes" }).click();
  await page.getByRole("button", { name: "Give up" }).click();
  await expect(page.getByText("Oh no!")).toBeVisible();

  // Nor any language but English.
  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByLabel("Language").selectOption("da");
  await expect(
    page.getByRole("heading", { name: "App-indstillinger" }),
  ).toBeVisible();

  expect(fromNetwork).toEqual([]);
  expect(failed).toEqual([]);
});
