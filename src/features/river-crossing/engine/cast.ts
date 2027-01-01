/*
 * Who there is, what each is like, and who can't be left with whom. The rules
 * (`logic.ts`) read it all from here and know nobody by name, so another theme
 * needs another cast, and levels for it.
 */

type Traits = {
  /* What it takes in the boat, and as places on a shore. The captain has their own. */
  seats: 1 | 2;
  /* Nobody's company, wanted or not: everyone else is an animal (0005). */
  isFood?: true;
  /* It never sails without an animal beside it (0005). */
  needsCompany?: true;
  /* It never sails with an animal beside it, only with food (0005). */
  shunsCompany?: true;
  /* It never sails without food beside it (0005). */
  needsFood?: true;
  /* It sleeps, and flies off when left with more than one other animal (0005). */
  fearsCrowds?: true;
  /* It flies from whoever scares it, where the others run (0002). */
  flies?: true;
  /* It scares off every other animal left with it (0005). */
  scaresOthers?: true;
  /* On the same shore it keeps whoever scares others calm (0005). */
  calmsScarer?: true;
  /* In the boat it rides on whoever carries it, and then takes no seat (0005). */
  isRider?: true;
  carriesRider?: true;
  /* Ashore it hides one small animal once the boat is gone (0005). */
  hidesSmall?: true;
  isSmall?: true;
  /* Left with whoever sends it, it flies to the other shore, and isn't lost (0005). */
  fliesAcross?: true;
  sendsAcross?: true;
};

const KINDS = {
  wolf: { seats: 1, sendsAcross: true },
  sheep: { seats: 1 },
  goat: { seats: 1 },
  corn: { seats: 1, isFood: true },
  cabbage: { seats: 1, isFood: true },
  fox: { seats: 1 },
  hen: { seats: 1, isSmall: true },
  dog: { seats: 1, sendsAcross: true },
  cat: { seats: 1, sendsAcross: true },
  mouse: { seats: 1, isSmall: true },
  cheese: { seats: 1, isFood: true },
  cow: { seats: 2, carriesRider: true },
  chick: { seats: 1, needsCompany: true, isSmall: true },
  skunk: { seats: 1, shunsCompany: true },
  goose: { seats: 1 },
  rooster: { seats: 1 },
  elephant: { seats: 2, calmsScarer: true, carriesRider: true },
  owl: { seats: 1, fearsCrowds: true, flies: true },
  lion: { seats: 1, scaresOthers: true },
  sparrow: { seats: 1, isRider: true, flies: true, isSmall: true },
  donkey: { seats: 1, needsFood: true },
  raccoon: { seats: 1 },
  kangaroo: { seats: 1, hidesSmall: true },
  budgie: { seats: 1, fliesAcross: true },
} satisfies Record<string, Traits>;

export type ItemKind = keyof typeof KINDS;

/* Those with this trait, so that the typecheck asks each for its texts and pictures. */
export type KindWith<Trait extends keyof Traits> = {
  [Kind in ItemKind]: (typeof KINDS)[Kind] extends Record<Trait, true>
    ? Kind
    : never;
}[ItemKind];

/* Those without a voice: only an animal needs one. */
export type Food = KindWith<"isFood">;

/* Those a rider can ride on. */
export type Carrier = KindWith<"carriesRider">;

export const CAST: Readonly<Record<ItemKind, Traits>> = KINDS;

export function isFood(kind: ItemKind): kind is Food {
  return CAST[kind].isFood === true;
}

export function isCompany(kind: ItemKind): boolean {
  return !isFood(kind);
}

export function needsCompany(kind: ItemKind): kind is KindWith<"needsCompany"> {
  return CAST[kind].needsCompany === true;
}

export function shunsCompany(kind: ItemKind): kind is KindWith<"shunsCompany"> {
  return CAST[kind].shunsCompany === true;
}

export function needsFood(kind: ItemKind): kind is KindWith<"needsFood"> {
  return CAST[kind].needsFood === true;
}

export function fearsCrowds(kind: ItemKind): kind is KindWith<"fearsCrowds"> {
  return CAST[kind].fearsCrowds === true;
}

export function canFly(kind: ItemKind): boolean {
  return CAST[kind].flies === true;
}

export function scaresOthers(kind: ItemKind): kind is KindWith<"scaresOthers"> {
  return CAST[kind].scaresOthers === true;
}

export function calmsScarer(kind: ItemKind): kind is KindWith<"calmsScarer"> {
  return CAST[kind].calmsScarer === true;
}

export function isRider(kind: ItemKind): kind is KindWith<"isRider"> {
  return CAST[kind].isRider === true;
}

export function carriesRider(kind: ItemKind): kind is Carrier {
  return CAST[kind].carriesRider === true;
}

export function hidesSmall(kind: ItemKind): kind is KindWith<"hidesSmall"> {
  return CAST[kind].hidesSmall === true;
}

export function isSmall(kind: ItemKind): kind is KindWith<"isSmall"> {
  return CAST[kind].isSmall === true;
}

export function fliesAcross(kind: ItemKind): kind is KindWith<"fliesAcross"> {
  return CAST[kind].fliesAcross === true;
}

export function sendsAcross(kind: ItemKind): kind is KindWith<"sendsAcross"> {
  return CAST[kind].sendsAcross === true;
}

export const CARRIERS = (Object.keys(KINDS) as ItemKind[]).filter(carriesRider);

/*
 * Who eats whom when the captain is away: the same on every level, so a pair
 * learned once stays true. `key` names the pair's sentence in the locale files.
 * A `guard` on the same shore keeps the pair apart (0005); a goose is guarded by
 * another goose. With `isTheft` any other animal does, as a thief only comes
 * when nobody sees it. With `isChase` the prey runs away and isn't eaten; the rules
 * are the same (0002). Two roosters quarrel: a pair of one kind takes two of it.
 */
export const EATING_PAIRS = [
  { key: "wolfSheep", eater: "wolf", prey: "sheep", guard: "dog" },
  { key: "wolfGoat", eater: "wolf", prey: "goat", guard: "dog" },
  { key: "foxHen", eater: "fox", prey: "hen" },
  { key: "foxGoose", eater: "fox", prey: "goose", guard: "goose" },
  { key: "sheepCorn", eater: "sheep", prey: "corn" },
  { key: "sheepCabbage", eater: "sheep", prey: "cabbage" },
  { key: "goatCorn", eater: "goat", prey: "corn" },
  { key: "goatCabbage", eater: "goat", prey: "cabbage" },
  { key: "henCorn", eater: "hen", prey: "corn" },
  { key: "gooseCorn", eater: "goose", prey: "corn" },
  { key: "roosterCorn", eater: "rooster", prey: "corn" },
  { key: "sparrowCorn", eater: "sparrow", prey: "corn" },
  { key: "budgieCorn", eater: "budgie", prey: "corn" },
  { key: "donkeyCorn", eater: "donkey", prey: "corn" },
  { key: "roosters", eater: "rooster", prey: "rooster", isChase: true },
  { key: "dogCat", eater: "dog", prey: "cat", isChase: true },
  { key: "catMouse", eater: "cat", prey: "mouse" },
  { key: "catChick", eater: "cat", prey: "chick" },
  { key: "catSparrow", eater: "cat", prey: "sparrow" },
  { key: "mouseElephant", eater: "mouse", prey: "elephant", isChase: true },
  { key: "mouseCheese", eater: "mouse", prey: "cheese" },
  { key: "raccoonCorn", eater: "raccoon", prey: "corn", isTheft: true },
  { key: "raccoonCheese", eater: "raccoon", prey: "cheese", isTheft: true },
] as const satisfies readonly {
  key: string;
  eater: ItemKind;
  prey: ItemKind;
  guard?: ItemKind;
  isTheft?: true;
  isChase?: true;
}[];

export type EatingPair = (typeof EATING_PAIRS)[number];

export type Guard = Extract<EatingPair, { guard: ItemKind }>["guard"];

export function guardOf(pair: EatingPair): Guard | null {
  return "guard" in pair ? pair.guard : null;
}

/* Not for a pair that guards itself: one goose alone is still prey. */
export function guardsAgainst(guard: ItemKind, eater: ItemKind): boolean {
  return EATING_PAIRS.some(
    (pair) =>
      pair.eater === eater && pair.prey !== guard && guardOf(pair) === guard,
  );
}

/* Whether it only happens while no other animal sees it (0005). */
export function isTheft(pair: EatingPair): boolean {
  return "isTheft" in pair;
}

export function isChase(pair: EatingPair): boolean {
  return "isChase" in pair;
}

/* Whether it is between two of a kind, so that neither is the eater (0002). */
export function isQuarrel(pair: EatingPair): boolean {
  return pair.eater === pair.prey;
}

/* The pairs it plays a part in, also as the guard; those it eats come first. */
export function pairsOf(kind: ItemKind): EatingPair[] {
  return [
    ...EATING_PAIRS.filter((pair) => pair.eater === kind),
    ...EATING_PAIRS.filter(
      (pair) =>
        pair.eater !== kind && (pair.prey === kind || guardOf(pair) === kind),
    ),
  ];
}
