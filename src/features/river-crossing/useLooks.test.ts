import { act, renderHook } from "@testing-library/react";
import { LEVELS } from "./engine/levels";
import { drawCoats, drawSceneryOf } from "./scenery";
import { useLooks } from "./useLooks";

const [CLASSIC, CHAIN] = ["classic", "chain-cow"].map((id) =>
  LEVELS.findIndex((level) => level.id === id),
);

function openLevel(level: number, saved?: Parameters<typeof useLooks>[1]) {
  const { result, rerender } = renderHook(
    (props) => useLooks(props.level, saved),
    { initialProps: { level } },
  );

  return {
    looks: () => result.current.looks,
    changeWeather: () => act(() => result.current.changeWeather()),
    goTo: (next: number) => rerender({ level: next }),
  };
}

test("a restart keeps the looks, and another level gets a new one", () => {
  const { looks, goTo } = openLevel(CLASSIC);
  const first = looks();

  goTo(CLASSIC);
  expect(looks()).toBe(first);

  goTo(CHAIN);
  expect(looks().scenery.look).not.toBe(first.scenery.look);
  expect(looks().coats.items).toHaveLength(LEVELS[CHAIN].items.length);
});

test("another weather changes nobody's looks", () => {
  const { looks, changeWeather } = openLevel(CLASSIC);
  const first = looks();

  changeWeather();
  expect(looks().scenery.look).not.toBe(first.scenery.look);
  expect(looks().coats).toEqual(first.coats);
});

test("the first level opens sunny, but can be changed", () => {
  const { looks, changeWeather } = openLevel(0);
  expect(looks().scenery.look).toBe("sunny");

  changeWeather();
  expect(looks().scenery.look).not.toBe("sunny");
});

test("a saved game's looks are only for its own level", () => {
  const saved = {
    scenery: drawSceneryOf("storm", () => 0),
    coats: drawCoats(CLASSIC, () => 0),
  };
  const { looks, goTo } = openLevel(CLASSIC, saved);
  expect(looks()).toEqual(saved);

  goTo(CHAIN);
  goTo(CLASSIC);
  expect(looks().coats).not.toBe(saved.coats);
});
