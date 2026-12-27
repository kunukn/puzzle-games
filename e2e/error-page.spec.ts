import { expect, test } from "@playwright/test";

/* As when a new version is out and the old page's files are gone. */
test("a page that fails to load offers to try again", async ({ page }) => {
  const pageCode = "**/src/pages/river-crossing.tsx*";
  await page.route(pageCode, (route) => route.abort());
  await page.goto("/");
  await page.getByRole("link", { name: "River Crossing" }).click();

  await expect(page.getByRole("alert")).toHaveText("Oops, something broke");
  await expect(page.getByText("Unexpected Application Error")).toHaveCount(0);
  await page.getByRole("link", { name: "Home" }).click();
  await expect(page.getByRole("heading", { name: "Puslo" })).toBeVisible();

  await page.goto("/river-crossing");
  await page.unroute(pageCode);
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(
    page.getByRole("heading", { name: "River Crossing" }),
  ).toBeVisible();
});
