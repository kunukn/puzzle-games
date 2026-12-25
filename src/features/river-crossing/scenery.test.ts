import { seededRandomInt } from "@/features/game-shell/seededRandom";
import { drawScenery, LOOK_NAMES, type Scenery } from "./scenery";

/* The looks of many levels in a row, none of them the first. */
function playThrough(count: number) {
  const randomInt = seededRandomInt(1);
  let previous: Scenery | null = null;

  return Array.from({ length: count }, () => {
    previous = drawScenery(1, previous, randomInt);

    return previous.look;
  });
}

test("the next level never looks like the last one, and every look comes up", () => {
  const looks = playThrough(200);

  expect(looks.filter((look, index) => look === looks[index - 1])).toEqual([]);
  expect(new Set(looks)).toEqual(new Set(LOOK_NAMES));
});

test("the first level is sunny, whatever came before", () => {
  const randomInt = seededRandomInt(1);
  const looks = Array.from(
    { length: 50 },
    () => drawScenery(0, drawScenery(1, null, randomInt), randomInt).look,
  );

  expect(new Set(looks)).toEqual(new Set(["sunny"]));
});
