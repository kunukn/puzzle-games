import { expect, test } from "@playwright/test";

/*
 * GitHub Pages serves the site from a subfolder and answers only addresses
 * that have a file, so a game must open and reload on a hash address, and
 * nothing may load from outside the subfolder.
 */
test("a game opens from the landing page and survives a reload", async ({
  page,
  baseURL,
}) => {
  const outsideRequests: string[] = [];
  page.on("request", (request) => {
    if (/^https?:/.test(request.url()) && !request.url().startsWith(baseURL!)) {
      outsideRequests.push(request.url());
    }
  });
  const pageErrors: Error[] = [];
  page.on("pageerror", (error) => pageErrors.push(error));

  await page.goto("./");
  // The preview server answers a missing file with index.html, so check the type.
  const sound = page.waitForResponse(/\/sounds\/win\.mp3$/);
  await page.getByRole("link", { name: "River Crossing" }).click();

  const sailButton = page.getByRole("button", { name: "Sail" });
  await expect(page).toHaveURL(`${baseURL}#/river-crossing`);
  await expect(sailButton).toBeVisible();
  expect((await sound).headers()["content-type"]).toContain("audio/");

  await page.reload();
  await expect(sailButton).toBeVisible();

  expect(outsideRequests).toEqual([]);
  expect(pageErrors).toEqual([]);
});

/* The mirror must not compete with www.puslo.app in search results. */
test("search engines are told not to index the mirror", async ({ request }) => {
  const html = await (await request.get("./")).text();

  expect(html).toMatch(/<meta name="robots" content="noindex"\s*\/?>/);
});
