/*
 * Which rules a puzzle has, to show and explain them. What they do is in
 * `logic.ts`. A UI draws each type its own way, with a `switch` that returns in
 * every case: a new type then fails the typecheck wherever it isn't shown yet.
 */
import {
  calmsScarer,
  carriesRider,
  EATING_PAIRS,
  fearsCrowds,
  fliesAcross,
  guardOf,
  hidesSmall,
  isRider,
  isSmall,
  needsCompany,
  needsFood,
  scaresOthers,
  sendsAcross,
  shunsCompany,
  type Carrier,
  type EatingPair,
  type Guard,
  type KindWith,
} from "./cast";
import type { Group, Loss } from "./logic";

export type Rule =
  /* With who keeps the two apart, if there. */
  | { type: "pair"; pair: EatingPair; guard: Guard | null }
  | { type: "needsCompany"; kind: KindWith<"needsCompany"> }
  | { type: "shunsCompany"; kind: KindWith<"shunsCompany"> }
  | { type: "needsFood"; kind: KindWith<"needsFood"> }
  | { type: "rides"; kind: KindWith<"isRider">; carrier: Carrier }
  /* With everyone there who fits in its pouch. */
  | {
      type: "hides";
      kind: KindWith<"hidesSmall">;
      small: KindWith<"isSmall">[];
    }
  /* With everyone there who sends it to the other shore. */
  | {
      type: "fliesAcross";
      kind: KindWith<"fliesAcross">;
      senders: KindWith<"sendsAcross">[];
    }
  | { type: "crowd"; kind: KindWith<"fearsCrowds"> }
  /* With who keeps it calm, if there. */
  | {
      type: "scare";
      kind: KindWith<"scaresOthers">;
      calmer: KindWith<"calmsScarer"> | null;
    };

/* The pairs that can meet here. */
export function pairsIn({ items: kinds }: Group): EatingPair[] {
  return EATING_PAIRS.filter(({ eater, prey }) => {
    const first = kinds.indexOf(eater);

    return (
      first >= 0 && kinds.some((kind, item) => item !== first && kind === prey)
    );
  });
}

/* Who is there to keep this pair apart, if anyone. */
export function guardIn({ items }: Group, pair: EatingPair): Guard | null {
  const guard = guardOf(pair);

  return guard && items.includes(guard) ? guard : null;
}

/* Every rule that matters here, in the order they are shown. */
export function rulesOf(group: Group): Rule[] {
  const kinds = [...new Set(group.items)];
  const calmer = kinds.find(calmsScarer) ?? null;
  const small = kinds.filter(isSmall);
  const senders = kinds.filter(sendsAcross);

  return [
    ...pairsIn(group).map((pair) => ({
      type: "pair" as const,
      pair,
      guard: guardIn(group, pair),
    })),
    ...kinds
      .filter(needsCompany)
      .map((kind) => ({ type: "needsCompany" as const, kind })),
    ...kinds
      .filter(shunsCompany)
      .map((kind) => ({ type: "shunsCompany" as const, kind })),
    ...kinds
      .filter(needsFood)
      .map((kind) => ({ type: "needsFood" as const, kind })),
    ...kinds.filter(isRider).flatMap((kind) =>
      kinds.filter(carriesRider).map((carrier) => ({
        type: "rides" as const,
        kind,
        carrier,
      })),
    ),
    ...(small.length > 0 ? kinds.filter(hidesSmall) : []).map((kind) => ({
      type: "hides" as const,
      kind,
      small,
    })),
    ...(senders.length > 0 ? kinds.filter(fliesAcross) : []).map((kind) => ({
      type: "fliesAcross" as const,
      kind,
      senders,
    })),
    ...kinds
      .filter(fearsCrowds)
      .map((kind) => ({ type: "crowd" as const, kind })),
    ...kinds
      .filter(scaresOthers)
      .map((kind) => ({ type: "scare" as const, kind, calmer })),
  ];
}

/* Tells the rules of one puzzle apart. */
export function ruleKeyOf(rule: Rule): string {
  switch (rule.type) {
    case "pair":
      return rule.pair.key;
    case "rides":
      return `${rule.kind}-${rule.carrier}`;
    default:
      return rule.kind;
  }
}

/* Whether this is the rule that the loss broke. */
export function isBrokenBy(rule: Rule, loss: Loss): boolean {
  return rule.type === "pair"
    ? loss.type === "pair" && loss.pair === rule.pair
    : loss.type === rule.type;
}

/* Whether it is about a shore the boat has left, and can lose the game. */
export function isAboutShore({ type }: Rule): boolean {
  return type === "pair" || type === "crowd" || type === "scare";
}
