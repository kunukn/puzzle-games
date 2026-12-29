import { expect, test } from "@playwright/test";

/* Without the animations a loss shows at once, as it ends. */
test.use({ contextOptions: { reducedMotion: "reduce" } });

/* Whoever is drawn from the side; the rest face the front. */
const LOOKS_TOWARDS = {
  Goose: "left",
  Rooster: "left",
  Elephant: "right",
  Sparrow: "right",
};

for (const side of ["start", "goal"]) {
  test(`nobody runs backwards on any loss on the ${side} shore`, async ({
    page,
  }) => {
    await page.goto("/_debug/river-crossing/losses");
    await page.getByLabel("Shore").selectOption(side);
    const scenes = page.getByRole("region", { name: "River" });
    const readAnimals = () =>
      scenes.evaluateAll((all) =>
        all.flatMap((scene, index) =>
          [...scene.querySelectorAll("button[aria-pressed]")].map((button) => {
            const { x, y, width, height } = button.getBoundingClientRect();

            return {
              scene: index,
              kind: button.getAttribute("aria-label")!.split(":")[0],
              // Its middle, as whoever is eaten shrinks on the spot.
              x: x + width / 2 + scrollX,
              y: y + height / 2 + scrollY,
              // Below zero when the drawing is mirrored.
              isMirrored: button.querySelector("svg")!.getScreenCTM()!.a < 0,
            };
          }),
        ),
      );
    const before = await readAnimals();
    const lossCount = await scenes.count();
    const titles = await page
      .getByRole("heading", { level: 3 })
      .allTextContents();

    await page.getByRole("button", { name: "Play all" }).click();
    // Someone moves on every loss: who runs, flies off or comes for its prey.
    await expect
      .poll(async () => {
        const moved = (await readAnimals()).filter(
          ({ x, y }, index) =>
            Math.hypot(x - before[index].x, y - before[index].y) > 1,
        );

        return new Set(moved.map(({ scene }) => scene)).size;
      })
      .toBe(lossCount);
    const after = await readAnimals();

    const backwards: string[] = [];
    const seen = new Set<string>();
    for (const [index, { scene, kind, x, isMirrored }] of after.entries()) {
      const looksTowards = LOOKS_TOWARDS[kind as keyof typeof LOOKS_TOWARDS];
      const distance = x - before[index].x;
      if (!looksTowards || Math.abs(distance) < 1) continue;

      const way = distance > 0 ? "right" : "left";
      seen.add(`${kind} ${way}`);
      if (isMirrored !== (way !== looksTowards)) {
        backwards.push(`${kind} in ${titles[scene]}`);
      }
    }

    expect(backwards).toEqual([]);
    // Each of them ran both ways.
    expect([...seen].toSorted()).toEqual(
      Object.keys(LOOKS_TOWARDS)
        .flatMap((kind) => [`${kind} left`, `${kind} right`])
        .toSorted(),
    );
  });
}
