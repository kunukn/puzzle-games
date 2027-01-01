/*
 * Plays every River Crossing level with simulated players, to test the levels'
 * order (0005). It changes nothing in the app.
 *
 *   pnpm simulate-players              1000 plays per level and player
 *   pnpm simulate-players --plays 100  a quick look
 *
 * Writes its tables to .temp/simulation/. What they showed, and how far to
 * trust them, is in docs/river-crossing/simulation.md.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { runnerImport } from "vite";

type Logic = typeof import("../src/features/river-crossing/engine/logic");
type Levels = typeof import("../src/features/river-crossing/engine/levels");
type AnalysisModule =
  typeof import("../src/features/river-crossing/engine/analysis");

const ROOT = join(import.meta.dirname, "..");
const ENGINE = join(ROOT, "src/features/river-crossing/engine");
const OUT_DIR = join(ROOT, ".temp", "simulation");

/* A play that takes more trips than this counts as this many. */
const MAX_TRIPS = 2000;
/* How much closer to home the end feels than its last trip alone. */
const GOAL_BONUS = 3;
/* A player who lost to a rule misses it this much less often on the level. */
const LEARNED_FROM_LOSS = 0.5;
/* Enough for every level; more would only be the same few steps in new orders. */
const MAX_SOLUTIONS = 20_000;

type Option = {
  /* The kinds aboard, two of a kind counted: "fox+lion". */
  load: string;
  kinds: readonly string[];
  /* What goes wrong, if it does: the rule a player can miss. */
  danger: string | null;
  /* Where it leads; -1 when it loses. */
  target: number;
  /* Items at home once it lands. */
  home: number;
};

type Spot = {
  home: number;
  isGoal: boolean;
  options: Option[];
  /* Trips to the nearest goal. */
  distance: number;
};

/* A puzzle as the players see it: safe positions, and every trip from them. */
type Puzzle = { spots: Spot[] };

type Player = {
  name: string;
  /* Trips the player thinks further than the one at hand. */
  lookAhead: number;
  /* How much one more item at home is worth. */
  greed: number;
  /* How many of the last positions the player knows again. */
  memory: number;
  /* How much a position known again puts the player off. */
  dislikeOfReturning: number;
  /* How often the player doesn't see that a trip loses. */
  slip: number;
  /* Gives up after this many trips or losses, whichever comes first. */
  patience: { trips: number; losses: number };
};

/*
 * All guesses, but for two things people were seen to do in missionaries and
 * cannibals: how much they dislike going back (`measureDislike`), and that they
 * hardly think ahead. One who looks two trips ahead goes back far too seldom.
 */
const PLAYERS: readonly Omit<Player, "dislikeOfReturning">[] = [
  {
    name: "young child",
    lookAhead: 0,
    greed: 1,
    memory: 1,
    slip: 0.35,
    patience: { trips: 60, losses: 6 },
  },
  {
    name: "older child",
    lookAhead: 0,
    greed: 1,
    memory: 3,
    slip: 0.15,
    patience: { trips: 120, losses: 10 },
  },
  {
    name: "adult",
    lookAhead: 1,
    greed: 1,
    memory: 6,
    slip: 0.05,
    patience: { trips: 200, losses: 15 },
  },
];

function range(count: number): number[] {
  return Array.from({ length: count }, (_, index) => index);
}

function mean(values: readonly number[]): number {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

/* Fills in how far each spot is from the nearest goal. */
function measureDistances(spots: Spot[]) {
  const cameFrom = spots.map((): number[] => []);
  for (const [index, { options }] of spots.entries()) {
    for (const { target } of options) {
      if (target >= 0) cameFrom[target].push(index);
    }
  }

  let ring = range(spots.length).filter((index) => spots[index].isGoal);
  for (const index of ring) spots[index].distance = 0;
  while (ring.length > 0) {
    const next: number[] = [];
    for (const index of ring) {
      for (const source of cameFrom[index]) {
        if (spots[source].distance !== Infinity) continue;

        spots[source].distance = spots[index].distance + 1;
        next.push(source);
      }
    }
    ring = next;
  }
}

/*
 * A level by the game's own rules. Two of a kind are the same to a player, so
 * the first ones on a shore always go: "a sheep" is one choice, not two.
 */
function puzzleOf(logic: Logic, level: number): Puzzle {
  const { items, seats } = LEVELS[level];
  const all = range(items.length);
  const loads = range(2 ** items.length)
    .map((bits) => all.filter((item) => (bits >> item) & 1))
    .filter(
      (load) =>
        logic.seatsTaken(LEVELS[level], load) <= seats &&
        logic.whyStuck(LEVELS[level], load) === null,
    );
  const kindsKey = (group: readonly number[]) =>
    group
      .map((item) => items[item])
      .toSorted()
      .join("+");
  const countHome = (crossed: readonly number[]) =>
    all.filter((item) =>
      logic.isHomeShore(
        LEVELS[level],
        item,
        crossed.includes(item) ? "goal" : "start",
      ),
    ).length;
  const dangerOf = (shore: readonly number[]) => {
    const loss = logic.findLoss(LEVELS[level], shore);
    if (!loss) return null;

    return loss.type === "pair"
      ? `${loss.pair.eater}>${loss.pair.prey}`
      : loss.type;
  };

  const start = logic.itemsStartingAcross(LEVELS[level]);
  const places = [{ crossed: start, isAtStart: true }];
  const known = new Map([[`${kindsKey(start)}:true`, 0]]);
  const spots: Spot[] = [];

  for (const { crossed, isAtStart } of places) {
    const isGoal = logic.isEveryoneHome(LEVELS[level], crossed);
    const spot: Spot = {
      home: countHome(crossed),
      isGoal,
      options: [],
      distance: Infinity,
    };
    spots.push(spot);
    if (isGoal) continue;

    const here = all.filter((item) => crossed.includes(item) !== isAtStart);
    const seen = new Set<string>();
    for (const load of loads) {
      if (!load.every((item) => here.includes(item))) continue;

      const loadKey = kindsKey(load);
      if (seen.has(loadKey)) continue;

      seen.add(loadKey);
      const left = here.filter((item) => !load.includes(item));
      const moved = [...load, ...logic.flyersFrom(LEVELS[level], left)];
      const landed = isAtStart
        ? [...crossed, ...moved]
        : crossed.filter((item) => !moved.includes(item));
      const danger = dangerOf(left);
      const key = `${kindsKey(landed)}:${!isAtStart}`;
      if (!danger && !known.has(key)) {
        known.set(key, places.length);
        places.push({ crossed: landed, isAtStart: !isAtStart });
      }
      spot.options.push({
        load: loadKey,
        kinds: load.map((item) => items[item]),
        danger,
        target: danger ? -1 : known.get(key)!,
        home: countHome(landed),
      });
    }
  }
  measureDistances(spots);

  return { spots };
}

/* Three missionaries and three cannibals, two seats: what people were studied on. */
function missionariesAndCannibals(): Puzzle {
  type Place = { missionaries: number; cannibals: number; isAtStart: boolean };

  const places: Place[] = [{ missionaries: 0, cannibals: 0, isAtStart: true }];
  const keyOf = (place: Place) => Object.values(place).join();
  const known = new Map([[keyOf(places[0]), 0]]);
  const spots: Spot[] = [];
  const isSafe = (missionaries: number, cannibals: number) =>
    missionaries === 0 || missionaries >= cannibals;

  for (const { missionaries, cannibals, isAtStart } of places) {
    const isGoal = missionaries + cannibals === 6;
    const spot: Spot = {
      home: missionaries + cannibals,
      isGoal,
      options: [],
      distance: Infinity,
    };
    spots.push(spot);
    if (isGoal) continue;

    for (const [m, c] of [
      [1, 0],
      [0, 1],
      [2, 0],
      [0, 2],
      [1, 1],
    ]) {
      const sign = isAtStart ? 1 : -1;
      const place = {
        missionaries: missionaries + sign * m,
        cannibals: cannibals + sign * c,
        isAtStart: !isAtStart,
      };
      const isPossible = [place.missionaries, place.cannibals].every(
        (count) => count >= 0 && count <= 3,
      );
      if (!isPossible) continue;

      const danger =
        isSafe(place.missionaries, place.cannibals) &&
        isSafe(3 - place.missionaries, 3 - place.cannibals)
          ? null
          : "outnumbered";
      const key = keyOf(place);
      if (!danger && !known.has(key)) {
        known.set(key, places.length);
        places.push(place);
      }
      spot.options.push({
        load: `${m}m${c}c`,
        kinds: [
          ...Array<string>(m).fill("missionary"),
          ...Array<string>(c).fill("cannibal"),
        ],
        danger,
        target: danger ? -1 : known.get(key)!,
        home: place.missionaries + place.cannibals,
      });
    }
  }
  measureDistances(spots);

  return { spots };
}

/*
 * How good each trip looks to a player who thinks `lookAhead` trips further:
 * the most items at home by then, sailing straight back left out.
 */
function promisesOf({ spots }: Puzzle, lookAhead: number): number[][] {
  const known = new Map<string, number>();
  const promise = (index: number, from: number, depth: number): number => {
    const { home, isGoal, options } = spots[index];
    if (isGoal) return home + GOAL_BONUS;

    if (depth === 0) return home;

    const key = `${index},${from},${depth}`;
    const found = known.get(key);
    if (found !== undefined) return found;

    const ahead = options
      .filter(({ target }) => target >= 0 && target !== from)
      .map(({ target }) => promise(target, index, depth - 1));
    // Nowhere to go but back, which is as good as having lost one.
    const best = ahead.length > 0 ? Math.max(...ahead) : home - 1;
    known.set(key, best);

    return best;
  };

  return spots.map(({ options }, index) =>
    options.map(({ target, home }) =>
      // A trip that loses only tempts someone who doesn't see it: it looks as
      // good as its landing.
      target < 0 ? home : promise(target, index, lookAhead),
    ),
  );
}

/* Random numbers from 0 to 1 that can be repeated (mulberry32). */
function randomFrom(seed: number): () => number {
  let state = seed;

  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;

    return ((mixed ^ (mixed >>> 14)) >>> 0) / 2 ** 32;
  };
}

type Play = { trips: number; losses: number; hasGivenUp: boolean };

/*
 * One player on one level until it is won, starting over after each loss.
 * `onStep` hears every choice, for the calibration.
 */
function play(
  { spots }: Puzzle,
  promises: readonly number[][],
  player: Player,
  random: () => number,
  onStep?: (from: number, target: number) => void,
): Play {
  const { greed, memory, dislikeOfReturning, slip, patience } = player;
  const lossesTo = new Map<string, number>();
  let trips = 0;
  let losses = 0;
  let index = 0;
  let recent: number[] = [];
  const weights: number[] = [];

  while (!spots[index].isGoal && trips < MAX_TRIPS) {
    const { options } = spots[index];
    const looks = promises[index];
    const missed = new Map<string, boolean>();
    // The best look counts as 0, so that no weight grows too large.
    const best = Math.max(...looks);
    let total = 0;

    for (const [choice, { danger, target }] of options.entries()) {
      let isConsidered = true;
      if (danger) {
        // A rule is missed or seen once per trip, for every way to break it.
        if (!missed.has(danger)) {
          const chance =
            slip * LEARNED_FROM_LOSS ** (lossesTo.get(danger) ?? 0);
          missed.set(danger, random() < chance);
        }
        isConsidered = missed.get(danger)!;
      }
      const visits = danger
        ? 0
        : recent.filter((visited) => visited === target).length;
      weights[choice] = isConsidered
        ? Math.exp(greed * (looks[choice] - best) - dislikeOfReturning * visits)
        : 0;
      total += weights[choice];
    }

    let left = random() * total;
    let choice = 0;
    while (choice < options.length - 1 && left >= weights[choice]) {
      left -= weights[choice];
      choice++;
    }
    const { danger, target } = options[choice];
    trips++;
    onStep?.(index, target);

    if (danger) {
      losses++;
      lossesTo.set(danger, (lossesTo.get(danger) ?? 0) + 1);
      index = 0;
      recent = [];
    } else {
      recent = [...recent, index].slice(-memory);
      index = target;
    }
  }

  return {
    trips,
    losses,
    hasGivenUp: trips > patience.trips || losses > patience.losses,
  };
}

/* How often people undo a trip where they should bring two back; see below. */
const UNDONE_BY_PEOPLE = 1 / 3;

/*
 * How much going back puts people off. In missionaries and cannibals two have
 * to come back once, on the sixth trip, and about a third of people undo the
 * fifth instead. Measured on a player who doesn't think ahead.
 */
function measureDislike(): number {
  const puzzle = missionariesAndCannibals();
  const promises = promisesOf(puzzle, 0);
  // The sixth of eleven trips starts six from the end.
  const hardSpot = puzzle.spots.findIndex(({ distance }) => distance === 6);
  const shareUndone = (dislikeOfReturning: number) => {
    const random = randomFrom(1);
    const player = { ...PLAYERS[2], lookAhead: 0, dislikeOfReturning };
    let visits = 0;
    let undone = 0;
    for (let game = 0; game < 4000; game++) {
      // Only the first visit: what follows depends on it.
      let isFirst = true;
      play(puzzle, promises, player, random, (from, target) => {
        if (from !== hardSpot || !isFirst || target < 0) return;

        isFirst = false;
        visits++;
        if (puzzle.spots[target].distance > 6) undone++;
      });
    }

    return undone / visits;
  };

  let low = 0;
  let high = 3;
  while (high - low > 0.02) {
    const middle = (low + high) / 2;
    if (shareUndone(middle) > UNDONE_BY_PEOPLE) low = middle;
    else high = middle;
  }

  return (low + high) / 2;
}

type Result = {
  /* The usual number of trips until the win, all tries together. */
  effort: number;
  losses: number;
  gaveUp: number;
};

function simulate(
  puzzle: Puzzle,
  player: Player,
  plays: number,
  seed: number,
): Result {
  const promises = promisesOf(puzzle, player.lookAhead);
  const random = randomFrom(seed);
  const all = range(plays).map(() => play(puzzle, promises, player, random));

  return {
    // The geometric mean: a few endless plays say little about the usual one.
    effort: Math.exp(mean(all.map(({ trips }) => Math.log(trips)))),
    losses: mean(all.map(({ losses }) => losses)),
    gaveUp: mean(all.map(({ hasGivenUp }) => (hasGivenUp ? 1 : 0))),
  };
}

type Turning = {
  solutions: number;
  /* Landings where someone gets off and someone else gets on, on average. */
  swaps: number;
  /* Kinds that are taken away from home, on average. */
  kindsBack: number;
  /* Whether a best solution reads the same backwards. */
  isMirrored: boolean;
};

/* Kinds in `one` and not in `other`, counting two of a kind. */
function without(one: readonly string[], other: readonly string[]): string[] {
  const rest = [...one];
  for (const kind of other) {
    const place = rest.indexOf(kind);
    if (place >= 0) rest.splice(place, 1);
  }

  return rest;
}

/*
 * How much the animals change places in the best solutions. Fetching them one
 * by one has no swaps: the lion takes one over and comes back alone.
 */
function measureTurning({ spots }: Puzzle): Turning {
  const solutions: { option: Option; from: Spot }[][] = [];
  const walk = (index: number, trail: { option: Option; from: Spot }[]) => {
    if (solutions.length >= MAX_SOLUTIONS) return;

    const from = spots[index];
    if (from.isGoal) {
      solutions.push(trail);

      return;
    }
    for (const option of from.options) {
      if (option.target < 0) continue;

      if (spots[option.target].distance !== from.distance - 1) continue;

      walk(option.target, [...trail, { option, from }]);
    }
  };
  walk(0, []);

  return {
    solutions: solutions.length,
    swaps: mean(
      solutions.map(
        (trail) =>
          trail
            .slice(1)
            .filter(
              ({ option }, trip) =>
                without(trail[trip].option.kinds, option.kinds).length > 0 &&
                without(option.kinds, trail[trip].option.kinds).length > 0,
            ).length,
      ),
    ),
    kindsBack: mean(
      solutions.map(
        (trail) =>
          new Set(
            trail
              .filter(({ option, from }) => option.home < from.home)
              .flatMap(({ option }) => option.kinds),
          ).size,
      ),
    ),
    isMirrored: solutions.some((trail) => {
      const loads = trail.map(({ option }) => option.load);

      return loads.join() === loads.toReversed().join();
    }),
  };
}

/* Places from 1, the lowest value first; equal values share the middle place. */
function placesOf(values: readonly number[]): number[] {
  const sorted = values.toSorted((one, other) => one - other);

  return values.map(
    (value) => (sorted.indexOf(value) + sorted.lastIndexOf(value)) / 2 + 1,
  );
}

function correlate(one: readonly number[], other: readonly number[]): number {
  const [a, b] = [mean(one), mean(other)];
  const spread = (values: readonly number[], middle: number) =>
    Math.sqrt(values.reduce((sum, value) => sum + (value - middle) ** 2, 0));

  return (
    one.reduce(
      (sum, value, index) => sum + (value - a) * (other[index] - b),
      0,
    ) /
    (spread(one, a) * spread(other, b))
  );
}

/* Spearman: whether two lists agree on the order. */
function agreeOnOrder(one: readonly number[], other: readonly number[]) {
  return correlate(placesOf(one), placesOf(other));
}

/* The players again with one dial moved, to see which places hold. */
const VARIATIONS: readonly {
  name: string;
  change: (player: Player) => Partial<Player>;
}[] = [
  { name: "less greed", change: ({ greed }) => ({ greed: greed / 2 }) },
  { name: "more greed", change: ({ greed }) => ({ greed: greed * 2 }) },
  { name: "half the slips", change: ({ slip }) => ({ slip: slip / 2 }) },
  { name: "twice the slips", change: ({ slip }) => ({ slip: slip * 2 }) },
  {
    name: "shorter memory",
    change: ({ memory }) => ({ memory: Math.ceil(memory / 2) }),
  },
  { name: "longer memory", change: ({ memory }) => ({ memory: memory * 2 }) },
  {
    name: "one trip less ahead",
    change: ({ lookAhead }) => ({ lookAhead: Math.max(0, lookAhead - 1) }),
  },
  {
    name: "one trip more ahead",
    change: ({ lookAhead }) => ({ lookAhead: lookAhead + 1 }),
  },
  {
    name: "goes back sooner",
    change: ({ dislikeOfReturning }) => ({
      dislikeOfReturning: dislikeOfReturning / 2,
    }),
  },
  {
    name: "goes back later",
    change: ({ dislikeOfReturning }) => ({
      dislikeOfReturning: dislikeOfReturning * 2,
    }),
  },
];

/* A Markdown table. */
function table(head: readonly string[], rows: readonly (string | number)[][]) {
  return [head, head.map(() => "---"), ...rows]
    .map((row) => `| ${row.join(" | ")} |`)
    .join("\n");
}

const { values: options } = parseArgs({
  options: { plays: { type: "string", default: "1000" } },
});
const plays = Number(options.plays);

const load = async <Module>(file: string) => {
  const { module } = await runnerImport<Module>(join(ENGINE, file), {
    configFile: false,
    logLevel: "error",
    resolve: { alias: { "@": join(ROOT, "src") } },
  });

  return module;
};
const logic = await load<Logic>("logic.ts");
const { LEVELS } = await load<Levels>("levels.ts");
const { analyse } = await load<AnalysisModule>("analysis.ts");

const levels = range(LEVELS.length);
const puzzles = levels.map((level) => puzzleOf(logic, level));
for (const level of levels) {
  // The players must play the same puzzles as the solver.
  if (puzzles[level].spots[0].distance !== LEVELS[level].minTrips) {
    throw new Error(`Level ${level + 1} has other trips than minTrips`);
  }
}

const dislikeOfReturning = measureDislike();
const players = PLAYERS.map((player) => ({ ...player, dislikeOfReturning }));

/* The effort of all three together: how many times as many trips, on average. */
const combine = (results: readonly Result[]) =>
  Math.exp(mean(results.map(({ effort }) => Math.log(effort))));
const simulateAll = (group: readonly Player[], count: number) =>
  puzzles.map((puzzle, level) =>
    group.map((player, index) =>
      simulate(puzzle, player, count, level * 10 + index),
    ),
  );

const results = simulateAll(players, plays);
const efforts = results.map(combine);
const places = placesOf(efforts);
const scores = LEVELS.map(({ score }) => score);
const scorePlaces = placesOf(scores);

const variations = VARIATIONS.map(({ name, change }) => ({
  name,
  places: placesOf(
    simulateAll(
      players.map((player) => ({ ...player, ...change(player) })),
      Math.ceil(plays / 5),
    ).map(combine),
  ),
}));

const analyses = LEVELS.map((level) => analyse(level)!);
const turnings = puzzles.map(measureTurning);

const rows = levels.map((level) => {
  const all = [places[level], ...variations.map((one) => one.places[level])];

  return {
    number: level + 1,
    id: LEVELS[level].id,
    score: scores[level],
    scorePlace: scorePlaces[level],
    place: places[level],
    lowest: Math.min(...all),
    highest: Math.max(...all),
    effort: efforts[level],
    trips: analyses[level].minTrips,
    broughtBack: analyses[level].broughtBack,
    choice: analyses[level].choice,
    results: results[level],
    ...turnings[level],
  };
});

const round = (value: number, digits = 1) => value.toFixed(digits);
const percent = (value: number) => `${Math.round(value * 100)}%`;
const levelRow = (row: (typeof rows)[number]) => [
  row.number,
  row.id,
  row.score,
  Math.round(row.scorePlace),
  Math.round(row.place),
  `${Math.round(row.lowest)}–${Math.round(row.highest)}`,
  ...row.results.map(({ gaveUp }) => percent(gaveUp)),
];
const LEVEL_HEAD = [
  "Level",
  "Id",
  "Score",
  "Place by score",
  "Simulated place",
  "With other dials",
  ...players.map(({ name }) => `${name} gives up`),
];
/* How far a level is off by whichever dials suit the score best. */
const sureGap = ({ scorePlace, lowest, highest }: (typeof rows)[number]) => {
  if (lowest > scorePlace) return lowest - scorePlace;

  return highest < scorePlace ? highest - scorePlace : 0;
};
const bySureGap = rows.toSorted((one, other) => sureGap(other) - sureGap(one));

const report = [
  `${plays} plays per level and player.`,
  "## Players",
  table(
    [
      "Player",
      "Looks ahead",
      "Greed",
      "Memory",
      "Dislike of returning",
      "Slips",
    ],
    players.map((player) => [
      player.name,
      player.lookAhead,
      player.greed,
      player.memory,
      round(player.dislikeOfReturning, 2),
      player.slip,
    ]),
  ),
  "## Agreement on the order (Spearman)",
  table(
    ["Simulated order against", "All", ...players.map(({ name }) => name)],
    (
      [
        ["score", scores],
        ["level number", levels],
        ["trips", rows.map(({ trips }) => trips)],
        ["brought back", rows.map(({ broughtBack }) => broughtBack)],
        ["choice", rows.map(({ choice }) => choice)],
        ["swaps", rows.map(({ swaps }) => swaps)],
      ] as const
    ).map(([name, values]) => [
      name,
      round(agreeOnOrder(efforts, values), 2),
      ...players.map((_, index) =>
        round(
          agreeOnOrder(
            results.map((result) => result[index].effort),
            values,
          ),
          2,
        ),
      ),
    ]),
  ),
  "## With other dials",
  table(
    ["Dial", "Agrees with the usual dials", "Agrees with the score"],
    variations.map(({ name, places: other }) => [
      name,
      round(correlate(places, other), 2),
      round(correlate(scorePlaces, other), 2),
    ]),
  ),
  "## Per chapter of ten",
  table(
    [
      "Levels",
      "Usual trips / fewest",
      ...players.map(({ name }) => `${name}: losses, gives up`),
    ],
    range(rows.length / 10).map((chapter) => {
      const ten = rows.slice(chapter * 10, chapter * 10 + 10);

      return [
        `${chapter * 10 + 1}–${chapter * 10 + 10}`,
        round(mean(ten.map(({ effort, trips }) => effort / trips))),
        ...players.map(
          (_, index) =>
            `${round(mean(ten.map((row) => row.results[index].losses)))}, ${percent(mean(ten.map((row) => row.results[index].gaveUp)))}`,
        ),
      ];
    }),
  ),
  "## Harder than their score, whatever the dials",
  table(LEVEL_HEAD, bySureGap.slice(0, 15).map(levelRow)),
  "## Easier than their score, whatever the dials",
  table(LEVEL_HEAD, bySureGap.slice(-15).toReversed().map(levelRow)),
  "## Most turning",
  table(
    [
      "Level",
      "Id",
      "Score",
      "Trips",
      "Brought back",
      "Swaps",
      "Kinds that come back",
      "Best solutions",
      "Reads the same backwards",
    ],
    rows
      .toSorted((one, other) => other.swaps - one.swaps)
      .slice(0, 30)
      .map((row) => [
        row.number,
        row.id,
        row.score,
        row.trips,
        row.broughtBack,
        round(row.swaps),
        round(row.kindsBack),
        row.solutions,
        row.isMirrored ? "yes" : "",
      ]),
  ),
].join("\n\n");

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "report.md"), `${report}\n`);
writeFileSync(
  join(OUT_DIR, "levels.json"),
  `${JSON.stringify(rows, null, 2)}\n`,
);
console.log(report);
