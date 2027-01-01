/*
 * Measures how hard a River Crossing puzzle is by searching every position it
 * can reach. Not part of the game: only tests and the generated level list
 * use it. The maths is explained in docs/river-crossing/theory.md.
 */
import {
  calmsScarer,
  carriesRider,
  EATING_PAIRS,
  fearsCrowds,
  fliesAcross,
  guardOf,
  hidesSmall,
  isCompany,
  CAST,
  needsCompany,
  needsFood,
  isRider,
  isSmall,
  isTheft,
  scaresOthers,
  sendsAcross,
  shunsCompany,
  type ItemKind,
} from "./cast";
import type { Puzzle } from "./logic";

/*
 * A group it can't be left with, unless one of the guards is there too. A group
 * can guard itself, like the geese, or be its own enemy, like the roosters:
 * either way it takes another one of them. From a raccoon every other animal
 * guards the food.
 */
type Enemy = { group: number; guards: number[] };

/*
 * Items that can swap places without changing the puzzle: same seats, same
 * enemies, same pairs to guard, the same wish for company, none or food, and both or
 * neither of them company for a chick, a skunk, an owl, a lion, a donkey or a raccoon. With a sheep but no dog,
 * chick, skunk, owl or lion, that goes for a wolf and a corn as well. In a boat with two seats and
 * no food it goes for a cow and a skunk: either way nobody else can come along,
 * unless there is a sparrow, who rides on the cow. A kangaroo and the small ones
 * it can hide are only like their own, where it meets one, and so are a budgie
 * and those who send it across.
 */
type Group = {
  /* Indexes in the puzzle's `items`. */
  items: number[];
  seats: number;
  enemies: Enemy[];
  needsCompany: boolean;
  needsFood: boolean;
  /* Never set where there is no food: it then simply sails alone. */
  shunsCompany: boolean;
  fearsCrowds: boolean;
  scaresOthers: boolean;
  /* Never set where there is no lion: an elephant is then only heavy. */
  calmsScarer: boolean;
  /* A sparrow, where there is a cow to ride on, and that cow. */
  rides: boolean;
  carries: boolean;
  /* A kangaroo, where there is a small animal to hide, and those small ones. */
  hides: boolean;
  isHidable: boolean;
  /* A budgie, where there is someone to send it to the other shore, and those. */
  flies: boolean;
  sends: boolean;
  /* Also set for everyone on a level where it matters to nobody. */
  isCompany: boolean;
  /* Also set for one that fills the boat; it then counts as one seat. */
  sailsAlone: boolean;
  /* It then belongs on the start shore. */
  startsAcross: boolean;
  /* Across the river from the start, and there it belongs. */
  startsHome: boolean;
};

function pairOf(one: ItemKind, other: ItemKind) {
  return EATING_PAIRS.find(
    ({ eater, prey }) =>
      (eater === one && prey === other) || (eater === other && prey === one),
  );
}

/* Which of these can't be left with `kind`, and which of them prevent it. */
function enemiesOf(kind: ItemKind, kinds: readonly ItemKind[]): Enemy[] {
  return kinds.flatMap((other, group) => {
    const pair = pairOf(kind, other);
    if (!pair) return [];

    const guards = [...kinds.keys()].filter(
      (index) =>
        kinds[index] === guardOf(pair) ||
        (isTheft(pair) &&
          kinds[index] !== pair.eater &&
          isCompany(kinds[index])),
    );

    return [{ group, guards }];
  });
}

/* Whether it guards a pair that is on this level. */
function isGuard(kind: ItemKind, kinds: readonly ItemKind[]): boolean {
  return EATING_PAIRS.some(
    (pair) =>
      guardOf(pair) === kind &&
      kinds.includes(pair.eater) &&
      kinds.includes(pair.prey),
  );
}

/* With `shouldMerge` off every item is a group of its own, as a maze needs. */
function groupItems(
  { items, seats, startAcross = [], startHome = [] }: Puzzle,
  { shouldMerge } = { shouldMerge: true },
): Group[] {
  const groups = new Map<string, number[]>();
  const hasFood = !items.every(isCompany);
  const isShunning = (kind: ItemKind) => shunsCompany(kind) && hasFood;
  const isRiding = (kind: ItemKind) =>
    isRider(kind) && items.some(carriesRider);
  const isCarrying = (kind: ItemKind) =>
    carriesRider(kind) && items.some(isRider);
  // With one seat everyone sails alone, so there it says nothing.
  const isAlone = (kind: ItemKind) =>
    (shunsCompany(kind) && !hasFood) ||
    (seats > 1 && CAST[kind].seats === seats && !isCarrying(kind));
  const seatsOf = (kind: ItemKind) => (isAlone(kind) ? 1 : CAST[kind].seats);
  const isCompanyHere = (kind: ItemKind) =>
    isCompany(kind) ||
    !items.some(
      (other) =>
        needsCompany(other) ||
        shunsCompany(other) ||
        needsFood(other) ||
        fearsCrowds(other) ||
        scaresOthers(other) ||
        EATING_PAIRS.some((pair) => isTheft(pair) && pair.eater === other),
    );
  const isCalming = (kind: ItemKind) =>
    calmsScarer(kind) && items.some(scaresOthers);

  const isHiding = (kind: ItemKind) => hidesSmall(kind) && items.some(isSmall);
  const isHidable = (kind: ItemKind) => isSmall(kind) && items.some(hidesSmall);
  const isFlying = (kind: ItemKind) =>
    fliesAcross(kind) && items.some(sendsAcross);
  const isSending = (kind: ItemKind) =>
    sendsAcross(kind) && items.some(fliesAcross);

  for (const [item, kind] of items.entries()) {
    const key = JSON.stringify([
      seatsOf(kind),
      needsCompany(kind),
      needsFood(kind),
      isShunning(kind),
      fearsCrowds(kind),
      scaresOthers(kind),
      isCalming(kind),
      isRiding(kind),
      isCarrying(kind),
      isHiding(kind),
      isHidable(kind),
      isFlying(kind),
      isSending(kind),
      isCompanyHere(kind),
      isAlone(kind),
      enemiesOf(kind, items),
      isGuard(kind, items) && kind,
      startAcross.includes(kind),
      startHome.includes(kind),
      shouldMerge || item,
    ]);
    groups.set(key, [...(groups.get(key) ?? []), item]);
  }

  const members = [...groups.values()];
  const kinds = members.map(([first]) => items[first]);

  return members.map((group, index) => ({
    items: group,
    seats: seatsOf(kinds[index]),
    enemies: enemiesOf(kinds[index], kinds),
    needsCompany: needsCompany(kinds[index]),
    needsFood: needsFood(kinds[index]),
    shunsCompany: isShunning(kinds[index]),
    fearsCrowds: fearsCrowds(kinds[index]),
    scaresOthers: scaresOthers(kinds[index]),
    calmsScarer: isCalming(kinds[index]),
    rides: isRiding(kinds[index]),
    carries: isCarrying(kinds[index]),
    hides: isHiding(kinds[index]),
    isHidable: isHidable(kinds[index]),
    flies: isFlying(kinds[index]),
    sends: isSending(kinds[index]),
    isCompany: isCompanyHere(kinds[index]),
    sailsAlone: isAlone(kinds[index]),
    startsAcross: startAcross.includes(kinds[index]),
    startsHome: startHome.includes(kinds[index]),
  }));
}

function permutations(values: readonly number[]): number[][] {
  if (values.length === 0) return [[]];

  return values.flatMap((value) =>
    permutations(values.filter((other) => other !== value)).map((rest) => [
      value,
      ...rest,
    ]),
  );
}

/* A group and what it is tied to, with every group named by its number. */
function describeGroup(
  groups: readonly Group[],
  group: number,
  numbers: readonly number[],
): string {
  const enemies = groups[group].enemies.map((enemy) => {
    const guards = enemy.guards.map((guard) => numbers[guard]);

    return [numbers[enemy.group], ...guards.toSorted()].join("!");
  });
  const guarded = groups.flatMap((other, index) =>
    other.enemies.some(({ guards }) => guards.includes(group))
      ? [numbers[index]]
      : [],
  );

  return `${numbers[group]}(${enemies.toSorted()};${guarded.toSorted()})`;
}

/* The place of each text in the alphabet; the same text, the same place. */
function ranksOf(texts: readonly string[]): number[] {
  const places = new Map(
    [...new Set(texts)].toSorted().map((text, place) => [text, place]),
  );

  return texts.map((text) => places.get(text) ?? -1);
}

/*
 * One text per conflict graph, whatever the animals are called. Groups are
 * ranked by what they are tied to, over and over, until the ranks tell apart
 * all that differ. Between equal ranks every order is tried, and the first
 * text in the alphabet wins.
 */
function describeGraph(
  puzzle: Puzzle,
  sizeOf: (group: Group) => number,
): string {
  const groups = groupItems(puzzle);
  const labels = groups.map(
    (group) =>
      `${sizeOf(group)}x${group.seats}${group.needsCompany ? "+" : ""}${group.needsFood ? "%" : ""}${group.shunsCompany ? "~" : ""}${group.fearsCrowds ? "?" : ""}${group.scaresOthers ? "!" : ""}${group.calmsScarer ? "z" : ""}${group.rides ? "^" : ""}${group.carries ? "_" : ""}${group.hides ? "u" : ""}${group.isHidable ? "s" : ""}${group.flies ? "b" : ""}${group.sends ? "w" : ""}${group.isCompany ? "" : "f"}${group.sailsAlone ? "-" : ""}${group.startsAcross ? "<" : ""}${group.startsHome ? "h" : ""}`,
  );

  let ranks = ranksOf(labels);
  for (let round = 0; round < groups.length; round++) {
    ranks = ranksOf(
      groups.map((_, group) => describeGroup(groups, group, ranks)),
    );
  }

  let orders: number[][] = [[]];
  for (let rank = 0; rank <= Math.max(...ranks); rank++) {
    const equals = [...groups.keys()].filter((group) => ranks[group] === rank);
    const ways = permutations(equals);
    orders = orders.flatMap((order) => ways.map((way) => [...order, ...way]));
  }

  const texts = orders.map((order) => {
    const numbers = groups.map((_, group) => order.indexOf(group));

    return order
      .map((group) => labels[group] + describeGroup(groups, group, numbers))
      .join(" ");
  });

  return `${texts.toSorted()[0]} | ${puzzle.seats}`;
}

/* Equal for two puzzles that play the same, with other animals at most. */
export function fingerprintOf(puzzle: Puzzle): string {
  return describeGraph(puzzle, ({ items }) => items.length);
}

/* Equal for puzzles that differ only in how many there are of each. */
export function shapeOf(puzzle: Puzzle): string {
  return describeGraph(puzzle, () => 1);
}

/* How many of each group. */
type Counts = readonly number[];

type Position = {
  crossed: Counts;
  isAtStart: boolean;
  trips: number;
  /* Shortest ways to get here. */
  solutions: number;
  /* Fewest items taken away from home on one of those ways, and its last trip. */
  broughtBack: number;
  /* Fewest items carried on such a way. */
  carried: number;
  /* Fewest empty trips past someone who wants to cross, on such a way that carries the fewest. */
  emptyTrips: number;
  cameFrom: { position: number; load: Counts } | null;
  /* Positions one safe trip away. */
  next: number[];
};

function sum(counts: Counts): number {
  return counts.reduce((total, count) => total + count, 0);
}

/* Seats a load takes: a level has one rider at most, who may need none. */
function seatsFor(groups: readonly Group[], load: Counts): number {
  const taken = sum(load.map((count, group) => count * groups[group].seats));
  const isRidden =
    load.some((count, group) => count > 0 && groups[group].rides) &&
    load.some((count, group) => count > 0 && groups[group].carries);

  return isRidden ? taken - 1 : taken;
}

/* Every load that fits in the boat, an empty one included. */
function loadsThatFit(groups: readonly Group[], seats: number): number[][] {
  let loads: number[][] = [[]];

  // One more aboard never takes fewer seats, so one that is too big stays so.
  for (const group of groups) {
    loads = loads.flatMap((load) =>
      Array.from({ length: group.items.length + 1 }, (_, count) => [
        ...load,
        count,
      ]).filter((longer) => seatsFor(groups, longer) <= seats),
    );
  }

  return loads;
}

/* Whether these can be left without the captain, if nobody hides. */
function isSafeInSight(groups: readonly Group[], left: Counts): boolean {
  const animalsLeft = sum(left.filter((_, index) => groups[index].isCompany));
  const isCrowded = groups.some(
    (group, index) => group.fearsCrowds && left[index] > 0 && animalsLeft > 2,
  );
  const isScared =
    animalsLeft > 1 &&
    groups.some((group, index) => group.scaresOthers && left[index] > 0) &&
    !groups.some((group, index) => group.calmsScarer && left[index] > 0);
  const isPairSafe = groups.every(
    ({ enemies }, group) =>
      left[group] === 0 ||
      enemies.every(
        (enemy) =>
          left[enemy.group] <= (enemy.group === group ? 1 : 0) ||
          enemy.guards.some((guard) => {
            const isInPair = guard === group || guard === enemy.group;

            return left[guard] > (isInPair ? 1 : 0);
          }),
      ),
  );

  return !isCrowded && !isScared && isPairSafe;
}

/* The same, where a kangaroo may hide one small animal. */
function isSafe(groups: readonly Group[], left: Counts): boolean {
  if (isSafeInSight(groups, left)) return true;
  if (!groups.some(({ hides }, index) => hides && left[index] > 0))
    return false;

  return groups.some(
    ({ isHidable }, hidden) =>
      isHidable &&
      left[hidden] > 0 &&
      isSafeInSight(
        groups,
        left.map((count, index) => (index === hidden ? count - 1 : count)),
      ),
  );
}

/* How many of each fly to the other shore, when these are left on one. */
function flyersAmong(groups: readonly Group[], left: Counts): Counts {
  const isSent = groups.some(({ sends }, group) => sends && left[group] > 0);

  return left.map((count, group) =>
    isSent && groups[group].flies ? count : 0,
  );
}

/*
 * Breadth-first search over every safe position. Positions come out ordered
 * by trips, so each is complete by the time the search moves on from it.
 */
function search(groups: readonly Group[], seats: number) {
  const everyone = groups.map(({ items }) => items.length);
  const home = groups.map(({ startsAcross }, group) =>
    startsAcross ? 0 : everyone[group],
  );
  const loads = loadsThatFit(groups, seats);
  const positions: Position[] = [
    {
      crossed: everyone.map((count, group) =>
        groups[group].startsHome ? count : count - home[group],
      ),
      isAtStart: true,
      trips: 0,
      solutions: 1,
      broughtBack: 0,
      carried: 0,
      emptyTrips: 0,
      cameFrom: null,
      next: [],
    },
  ];
  const known = new Map([[`${positions[0].crossed.join()}:true`, 0]]);
  // Two where the sides trade places: the boat may end on either shore. The
  // one that takes the fewest trips comes first.
  const goals: number[] = [];
  let tripCount = 0;
  let losingTripCount = 0;

  for (const [index, position] of positions.entries()) {
    const { crossed, isAtStart } = position;
    if (crossed.every((count, group) => count === home[group])) {
      goals.push(index);
      continue;
    }

    const isSomeoneWaiting = groups.some(({ startsAcross }, group) =>
      isAtStart
        ? !startsAcross && crossed[group] < everyone[group]
        : startsAcross && crossed[group] > 0,
    );

    for (const load of loads) {
      const left = everyone.map(
        (count, group) =>
          (isAtStart ? count - crossed[group] : crossed[group]) - load[group],
      );
      if (left.some((count) => count < 0)) continue;

      // Not a trip at all, so it doesn't count as a losing one either.
      const isAlone = sum(load) === 1;
      const companyCount = sum(
        load.filter((_, index) => groups[index].isCompany),
      );
      const isStuck = groups.some(
        (group, index) =>
          load[index] > 0 &&
          ((group.needsCompany && companyCount === 1) ||
            (group.shunsCompany && companyCount > 1) ||
            (group.needsFood && companyCount === sum(load)) ||
            (group.sailsAlone && !isAlone)),
      );
      if (isStuck) continue;

      tripCount++;
      const flown = flyersAmong(groups, left);
      const staying = left.map((count, group) => count - flown[group]);
      if (!isSafe(groups, staying)) {
        losingTripCount++;
        continue;
      }

      const landed = crossed.map((count, group) =>
        isAtStart
          ? count + load[group] + flown[group]
          : count - load[group] - flown[group],
      );
      const key = `${landed.join()}:${!isAtStart}`;
      const target = known.get(key) ?? positions.length;
      if (target === positions.length) {
        known.set(key, target);
        positions.push({
          crossed: landed,
          isAtStart: !isAtStart,
          trips: position.trips + 1,
          solutions: 0,
          broughtBack: Infinity,
          carried: Infinity,
          emptyTrips: Infinity,
          cameFrom: null,
          next: [],
        });
      }
      position.next.push(target);

      const reached = positions[target];
      if (reached.trips !== position.trips + 1) continue;

      reached.solutions += position.solutions;
      const broughtBack =
        position.broughtBack +
        sum(
          load.filter((_, group) => groups[group].startsAcross === isAtStart),
        );
      const carried = position.carried + sum(load);
      const emptyTrips =
        position.emptyTrips + (isSomeoneWaiting && sum(load) === 0 ? 1 : 0);
      const difference =
        broughtBack - reached.broughtBack ||
        carried - reached.carried ||
        emptyTrips - reached.emptyTrips;
      if (difference < 0) {
        reached.broughtBack = broughtBack;
        reached.carried = carried;
        reached.emptyTrips = emptyTrips;
        reached.cameFrom = { position: index, load };
      }
    }
  }

  return { positions, goals, losingShare: losingTripCount / tripCount };
}

/*
 * How much there is to decide on the way to `goal`, averaged over the best
 * solutions. Options are the safe trips that don't just undo the last one. A
 * step with twice as many for each good one adds a point of choice, and a step
 * with only one is forced.
 */
function measureChoice(positions: readonly Position[], goal: number) {
  const { trips, solutions } = positions[goal];
  const isNearer = (index: number, target: number) =>
    positions[target].trips === positions[index].trips + 1;
  // Shortest ways from each position to the goal.
  const waysOn = positions.map((_, index) => (index === goal ? 1 : 0));
  for (let index = goal - 1; index >= 0; index--) {
    for (const target of positions[index].next) {
      if (isNearer(index, target)) waysOn[index] += waysOn[target];
    }
  }

  let choice = 0;
  let forcedTrips = 0;
  for (const [index, position] of positions.entries()) {
    if (index === goal || waysOn[index] === 0) continue;

    // All but the start have one way back, unless someone flew on the way here.
    const canGoBack =
      position.cameFrom !== null &&
      position.next.includes(position.cameFrom.position);
    const optionCount = position.next.length - (canGoBack ? 1 : 0);
    const goodCount = position.next.filter(
      (target) => isNearer(index, target) && waysOn[target] > 0,
    ).length;
    const share = (position.solutions * waysOn[index]) / solutions;
    choice += share * Math.log2(optionCount / goodCount);
    if (optionCount === 1) forcedTrips += share;
  }

  return { choice, forcedShare: forcedTrips / trips };
}

/*
 * One text per maze: the safe positions and the trips between them, whatever
 * the animals and the rules behind them. Unlike a fingerprint it sees a rule
 * that never decides anything, and a cow in three seats that is a hen in two.
 * Positions are ranked by where their trips lead and come from, over and over,
 * until no rank splits. The same maze always gets the same text; two different
 * ones could share a text, though no two puzzles tried do.
 */
export function mazeOf(puzzle: Puzzle): string {
  const everyItem = groupItems(puzzle, { shouldMerge: false });
  const { positions, goals } = search(everyItem, puzzle.seats);
  const cameFrom = positions.map((): number[] => []);
  for (const [index, { next }] of positions.entries()) {
    for (const target of next) cameFrom[target].push(index);
  }

  const describe = (ranks: readonly number[]) =>
    positions.map(({ next }, index) => {
      const ahead = next.map((target) => ranks[target]).toSorted();
      const behind = cameFrom[index].map((source) => ranks[source]).toSorted();

      return `${ranks[index]}>${ahead}<${behind}`;
    });

  // Only the start and the goals are told apart to begin with.
  let ranks: number[] = positions.map((_, index) => {
    if (index === 0) return 0;

    return goals.includes(index) ? 1 : -1;
  });
  let rankCount = 0;
  while (new Set(ranks).size > rankCount) {
    rankCount = new Set(ranks).size;
    ranks = ranksOf(describe(ranks));
  }

  return describe(ranks).toSorted().join(" ");
}

/* The loads of the best solution, as indexes in the puzzle's `items`. */
function bestSolution(
  groups: readonly Group[],
  positions: readonly Position[],
  goal: number,
): number[][] {
  const loads: Counts[] = [];
  let step = positions[goal].cameFrom;
  while (step) {
    loads.unshift(step.load);
    step = positions[step.position].cameFrom;
  }

  const crossed = new Set(
    groups.flatMap(({ items, startsAcross, startsHome }) =>
      startsAcross || startsHome ? items : [],
    ),
  );

  return loads.map((load, trip) => {
    const isAtStart = trip % 2 === 0;
    const aboard = groups.flatMap(({ items }, group) =>
      items
        .filter((item) => crossed.has(item) !== isAtStart)
        .slice(0, load[group]),
    );
    for (const item of aboard) {
      if (isAtStart) crossed.add(item);
      else crossed.delete(item);
    }

    const left = groups.map(
      ({ items }) =>
        items.filter((item) => crossed.has(item) !== isAtStart).length,
    );
    const flown = flyersAmong(groups, left);
    for (const [group, { items }] of groups.entries()) {
      if (flown[group] === 0) continue;

      for (const item of items) {
        if (isAtStart) crossed.add(item);
        else crossed.delete(item);
      }
    }

    return aboard;
  });
}

export type Analysis = {
  minTrips: number;
  /* The fewest seats that would still solve it. */
  smallestBoat: number;
  /* Different safe positions, counting swappable items as the same. */
  positions: number;
  /* Different ways to solve it in the fewest trips, counted likewise. */
  bestSolutions: number;
  /* Fewest items taken away from home in one of those solutions. */
  broughtBack: number;
  /*
   * Trips on which the boat must leave empty though someone there wants to
   * cross, for three stars. Only where some start across: elsewhere it only sails back empty.
   */
  emptyTrips: number;
  /* Share of all possible trips, from every position, that lose. */
  losingShare: number;
  /* How many options there are for each good one, over a best solution. */
  choice: number;
  /* Share of the trips in a best solution with only one option. */
  forcedShare: number;
  /* See decision 0005. */
  score: number;
  /* One of the best solutions, worth three stars: the items aboard on each trip. */
  solution: number[][];
};

function canSolve(puzzle: Puzzle): boolean {
  return search(groupItems(puzzle), puzzle.seats).goals.length > 0;
}

/* Null when the puzzle can't be solved. */
export function analyse(puzzle: Puzzle): Analysis | null {
  const { seats } = puzzle;
  const groups = groupItems(puzzle);
  const { positions, goals, losingShare } = search(groups, seats);
  const [goal] = goals;
  if (goal === undefined) return null;

  let smallestBoat = seats;
  while (smallestBoat > 1 && canSolve({ ...puzzle, seats: smallestBoat - 1 })) {
    smallestBoat--;
  }

  const { trips, solutions, broughtBack, emptyTrips } = positions[goal];
  const { choice, forcedShare } = measureChoice(positions, goal);

  return {
    minTrips: trips,
    smallestBoat,
    positions: positions.length,
    bestSolutions: solutions,
    broughtBack,
    emptyTrips,
    losingShare,
    choice,
    forcedShare,
    score: (choice + trips + broughtBack) / 2,
    solution: bestSolution(groups, positions, goal),
  };
}
