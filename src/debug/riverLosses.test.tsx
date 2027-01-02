import { Scene } from "@/features/river-crossing/components/Scene";
import {
  calmsScarer,
  EATING_PAIRS,
  isChase,
  isCompany,
  type ItemKind,
} from "@/features/river-crossing/engine/cast";
import { LEVELS } from "@/features/river-crossing/engine/levels";
import {
  ALERT_DELAY_MS,
  riverCrossingMachine,
  STRIKE_DELAY_MS,
} from "@/features/river-crossing/engine/machine";
import { drawCoats, drawSceneryOf } from "@/features/river-crossing/scenery";
import { i18n } from "@/i18n";
import { act, render, screen } from "@testing-library/react";
import { createActor } from "xstate";
import { findLossSetups, gameBefore, type LossSetup } from "./riverLosses";

test("the losses page shows every pair, the owl, and the lion with everyone it meets", () => {
  const metByLion = LEVELS.filter(({ items }) => items.includes("lion"))
    // All but the lion itself: of several, one scares the others.
    .flatMap(({ items }): ItemKind[] =>
      items.toSpliced(items.indexOf("lion"), 1),
    )
    .filter((kind) => isCompany(kind) && !calmsScarer(kind));
  const keys = findLossSetups().map(({ key }) => key);

  expect(keys.toSorted()).toEqual(
    [
      ...EATING_PAIRS.map(({ key }) => key),
      "owl",
      "lion",
      ...new Set(metByLion.map((kind) => `lion-${kind}`)),
    ].toSorted(),
  );
});

/* Who gets away: nobody who is eaten, nor who comes for them. */
function leaversOf({ level, loss }: LossSetup): ItemKind[] {
  const { items } = LEVELS[level];
  switch (loss.type) {
    case "pair":
      return isChase(loss.pair) ? [loss.pair.prey] : [];
    case "crowd":
      return [items[loss.culprit]];
    case "scare":
      return loss.scared.map((item) => items[item]);
  }
}

/* The same rules for everyone, so that no two of them meet in a way nobody saw (0002). */
describe("whoever leaves", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  const cases = findLossSetups()
    .map((setup) => ({ ...setup, leavers: leaversOf(setup) }))
    .filter(({ leavers }) => leavers.length > 0);

  test.each(cases)(
    "$key: is awake, and only the owl and the sparrow fly",
    (setup) => {
      const { level, leavers } = setup;
      const actor = createActor(riverCrossingMachine, {
        input: { level, game: gameBefore(setup, "start") },
      });
      actor.start();
      actor.send({ type: "SAIL" });
      render(
        <Scene
          context={actor.getSnapshot().context}
          looks={{
            scenery: drawSceneryOf("sunny", () => 0),
            coats: drawCoats(level, () => 0),
          }}
          isPlaying={false}
          isWon={false}
          isSailing={false}
          pointers={null}
          onToggle={() => {}}
          onSail={() => {}}
        />,
      );
      const place = i18n.t("riverCrossing.place.start");
      const pictures = leavers.flatMap((kind) =>
        screen.getAllByRole("button", {
          name: `${i18n.t(`riverCrossing.items.${kind}`)}: ${place}`,
        }),
      );
      const areAllAwake = () =>
        pictures.every((picture) =>
          // A shut eye is another drawing, without these parts.
          picture.querySelector('[data-part="eyes"], [data-part="open-eye"]'),
        );

      // Awake from the warning on, so that there is time to see it.
      act(() => vi.advanceTimersByTime(ALERT_DELAY_MS));
      expect(areAllAwake()).toBe(true);

      act(() => vi.advanceTimersByTime(STRIKE_DELAY_MS - ALERT_DELAY_MS));
      expect(areAllAwake()).toBe(true);
      const canFly = leavers.some(
        (kind) => kind === "owl" || kind === "sparrow",
      );
      expect(screen.queryAllByTestId("wings").length > 0).toBe(canFly);
    },
  );
});
