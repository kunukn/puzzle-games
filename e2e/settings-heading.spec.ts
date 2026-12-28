import { expect, test } from "@playwright/test";

/* The longest heading of all languages, in the narrowest window we design for. */
test("the close button doesn't cover the heading of the settings", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.addInitScript(() =>
    localStorage.setItem("puzzle:language", JSON.stringify("ru")),
  );
  await page.goto("/");
  await page.getByRole("button", { name: "Настройки приложения" }).click();

  const settings = page.getByRole("dialog");
  const closeButton = await settings
    .getByRole("button", { name: "Закрыть" })
    .elementHandle();
  // Both in one go, as the sheet is still sliding in.
  const gap = await settings
    .getByRole("heading", { name: "Настройки приложения" })
    .evaluate((heading, button) => {
      const text = document.createRange();
      text.selectNodeContents(heading);

      return (
        button!.getBoundingClientRect().left -
        text.getBoundingClientRect().right
      );
    }, closeButton);

  expect(gap).toBeGreaterThanOrEqual(0);
});
