import { expect, test } from "@playwright/test";

/*
 * The build replaces light-dark(), which `pnpm dev` keeps, so a theme can work
 * there and not in what players get.
 */
test("a chosen theme works in the built app, but not on paper", async ({
  page,
}) => {
  const background = () =>
    page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("./");
  await expect(
    page.getByRole("link", { name: "River Crossing" }),
  ).toBeVisible();
  const dark = await background();
  await page.emulateMedia({ colorScheme: "light" });
  const light = await background();
  expect(light).not.toBe(dark);

  await page.getByRole("button", { name: "App settings" }).click();
  await page.getByRole("radio", { name: "Dark" }).check({ force: true });
  expect(await background()).toBe(dark);

  await page.emulateMedia({ media: "print" });
  expect(await background()).toBe(light);
});

/* The scene keeps its colours in the dark, and so must the sign on it. */
test("the warning sign on a loss looks the same in light and dark", async ({
  browser,
}) => {
  async function signColours(colorScheme: "light" | "dark") {
    const page = await browser.newPage({ colorScheme });
    await page.goto("./#/river-crossing");
    await page.getByRole("button", { name: "Next level" }).click();
    // Nobody aboard: the wolf is left with the sheep.
    await page
      .getByRole("button", { name: "Sail", exact: true })
      .dispatchEvent("click");
    const colours = await page.getByTestId("alert-sign").evaluate((sign) =>
      [sign, ...sign.querySelectorAll("*")].map((element) => {
        const { backgroundColor, fill } = getComputedStyle(element);

        return { backgroundColor, fill };
      }),
    );
    await page.close();

    return colours;
  }

  expect(await signColours("dark")).toEqual(await signColours("light"));
});
