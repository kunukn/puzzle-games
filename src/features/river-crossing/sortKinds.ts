import { isFood, type Food, type ItemKind } from "./engine/cast";

/* About what each weighs in kilos, only to put the small ones first. */
const WEIGHTS: Record<Exclude<ItemKind, Food>, number> = {
  mouse: 0.02,
  sparrow: 0.03,
  chick: 0.04,
  owl: 1,
  hen: 2.5,
  rooster: 3,
  skunk: 3.5,
  cat: 4.5,
  goose: 5,
  fox: 7,
  raccoon: 8,
  dog: 25,
  wolf: 45,
  goat: 60,
  kangaroo: 65,
  sheep: 80,
  lion: 190,
  donkey: 200,
  cow: 700,
  elephant: 5000,
};

function weightOf(kind: ItemKind): number {
  return isFood(kind) ? 0 : WEIGHTS[kind];
}

/* The food first, then the animals from the smallest to the biggest. */
export function sortKinds(kinds: readonly ItemKind[]): ItemKind[] {
  return kinds.toSorted((a, b) => weightOf(a) - weightOf(b));
}
