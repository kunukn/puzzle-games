/* Writes docs/river-crossing/levels.md; analysis.test.ts keeps it current. */
import { difficultyOf } from "@/features/game-shell/difficulty";
import { analyse, mazeOf, shapeOf, type Analysis } from "./analysis";
import {
  calmsScarer,
  carriesRider,
  fearsCrowds,
  fliesAcross,
  hidesSmall,
  isChase,
  isQuarrel,
  needsCompany,
  needsFood,
  isRider,
  isSmall,
  isTheft,
  scaresOthers,
  sendsAcross,
  shunsCompany,
} from "./cast";
import { LEVELS, type LevelConfig } from "./levels";
import { guardIn, pairsIn } from "./rules";

const HEADERS = [
  "#",
  "Level",
  "Items",
  "Seats",
  "Smallest boat",
  "Fewest trips",
  "Best solutions",
  "Brought back",
  "Empty trips",
  "Positions",
  "Losing trips",
  "Choice",
  "Forced",
  "Score",
  "Difficulty",
];

/* Padded as the formatter would, so the two never fight over the file. */
function table(rows: readonly string[][]): string {
  const widths = rows[0].map((_, column) =>
    Math.max(3, ...rows.map((row) => row[column].length)),
  );
  const lines = [
    rows[0],
    widths.map((width) => "-".repeat(width)),
    ...rows.slice(1),
  ].map(
    (row) =>
      `| ${row.map((cell, column) => cell.padEnd(widths[column])).join(" | ")} |`,
  );

  return lines.join("\n");
}

/* "2 wolf, sheep": how many of each, in the level's order. */
function listKinds(kinds: readonly string[]): string {
  return [...new Set(kinds)]
    .map((kind) => {
      const count = kinds.filter((other) => other === kind).length;

      return count === 1 ? kind : `${count} ${kind}`;
    })
    .join(", ");
}

/* The number players see. */
function numberOf(level: number): number {
  return LEVELS[level].number ?? level + 1;
}

function measure(level: LevelConfig): Analysis {
  const analysis = analyse(level);
  if (!analysis) throw new Error(`Level "${level.id}" can't be solved`);

  return analysis;
}

/* Other levels with the same key, as "3 (classic)". `keys` has one per level. */
function othersLike(level: number, keys: readonly string[]): string {
  const others = LEVELS.flatMap((config, other) =>
    other !== level && keys[other] === keys[level]
      ? [`${numberOf(other)} (${config.id})`]
      : [],
  );

  return others.join(", ") || "none";
}

function levelSection(
  level: number,
  { solution }: Analysis,
  mazes: readonly string[],
  shapes: readonly string[],
): string {
  const config = LEVELS[level];
  const pairs = pairsIn(LEVELS[level]).map((pair) => {
    if (isQuarrel(pair)) return `two ${pair.eater}s quarrel`;

    const guard = guardIn(LEVELS[level], pair);

    return `${pair.eater} ${isChase(pair) ? "chases" : "eats"} ${pair.prey}${guard ? ` (not when ${guard === pair.prey ? "another" : "a"} ${guard} is there)` : ""}${isTheft(pair) ? " (not when another animal is there)" : ""}`;
  });
  const lonely = config.items.filter(needsCompany);
  const hungry = config.items.filter(needsFood);
  const shunners = config.items.filter(shunsCompany);
  const riders = config.items.filter(isRider);
  const hiders = config.items.filter(hidesSmall);
  const flyers = config.items.filter(fliesAcross);
  const wakers = config.items.filter(fearsCrowds);
  const scarers = config.items.filter(scaresOthers);
  const calmers = config.items.filter(calmsScarer);
  const trips = solution.map((load, trip) => {
    const kinds = load.map((item) => config.items[item]);

    return `${trip + 1}. ${trip % 2 === 0 ? "Over" : "Back"}: ${listKinds(kinds) || "nobody"}`;
  });

  return `### ${numberOf(level)}. ${config.id}

- **Items:** ${listKinds(config.items)}
${config.startAcross ? `- **Starts across the river:** ${listKinds(config.items.filter((kind) => config.startAcross?.includes(kind)))}\n` : ""}${config.startHome ? `- **Home already:** ${listKinds(config.items.filter((kind) => config.startHome?.includes(kind)))}\n` : ""}- **Seats:** ${config.seats}
- **Pairs:** ${pairs.join(", ") || "none"}${lonely.length > 0 ? `\n- **Never without an animal beside it:** ${listKinds(lonely)}` : ""}${hungry.length > 0 ? `\n- **Never without food beside it:** ${listKinds(hungry)}` : ""}${shunners.length > 0 ? `\n- **Never with an animal beside it:** ${listKinds(shunners)}` : ""}${riders.length > 0 ? `\n- **Takes no seat beside ${config.items.find(carriesRider) === "elephant" ? "an elephant" : "a cow"}:** ${listKinds(riders)}` : ""}${hiders.length > 0 ? `\n- **Hides one small animal:** ${listKinds(hiders)} (${listKinds([...new Set(config.items.filter(isSmall))])})` : ""}${flyers.length > 0 ? `\n- **Flies to the other shore when left with ${listKinds([...new Set(config.items.filter(sendsAcross))])}:** ${listKinds(flyers)}` : ""}${wakers.length > 0 ? `\n- **Never left with two other animals:** ${listKinds(wakers)}` : ""}${scarers.length > 0 ? `\n- **Never left with another animal:** ${listKinds(scarers)}${calmers.length > 0 ? ` (unless ${listKinds(calmers)} is there)` : ""}` : ""}
- **Difficulty:** ${difficultyOf(config.score)} (${config.score.toFixed(1)})
- **Same puzzle as:** ${othersLike(level, mazes)}
- **Same shape as:** ${othersLike(level, shapes)}

A best solution:

${trips.join("\n")}`;
}

export function levelsDoc(): string {
  const measured = LEVELS.map(measure);
  // Once per level: working these out for every pair of levels takes seconds.
  const mazes = LEVELS.map(mazeOf);
  const shapes = LEVELS.map(shapeOf);
  const scores = LEVELS.map(({ score }) => score.toFixed(1));
  const rows = LEVELS.map((config, level) => {
    const analysis = measured[level];

    return [
      `${numberOf(level)}`,
      config.id,
      `${config.items.length}`,
      `${config.seats}`,
      `${analysis.smallestBoat}`,
      `${analysis.minTrips}`,
      `${analysis.bestSolutions}`,
      `${analysis.broughtBack}`,
      `${analysis.emptyTrips}`,
      `${analysis.positions}`,
      `${Math.round(analysis.losingShare * 100)}%`,
      analysis.choice.toFixed(1),
      `${Math.round(analysis.forcedShare * 100)}%`,
      scores[level],
      difficultyOf(config.score),
    ];
  });

  return `<!-- Generated from LEVELS in src/features/river-crossing/engine/levels.ts. Don't edit; run: pnpm test:run analysis -u -->

# River Crossing levels

Every level, measured by a solver that visits every position it can reach. [theory.md](theory.md) explains the maths, and [decision 0005](../product/decisions/0005-river-crossing-levels.md) how levels are scored and chosen.

## Overview

${table([HEADERS, ...rows])}

- **Smallest boat:** the fewest seats that would still solve it. More seats than that make a level easier.
- **Best solutions:** the different ways to solve it in the fewest trips.
- **Brought back:** the fewest items a best solution takes away from the shore they belong on. That is the far shore, but for those who start there: on levels whose name starts with \`trade-\` the two sides swap. On those with \`home-\` some are home already, and have to come back to help.
- **Empty trips:** how often the boat must leave empty though someone there wants to cross. Only where some start across the river.
- **Positions:** the different safe positions that can be reached.
- **Losing trips:** the share of all possible trips, from all those positions, that lose the level.
- **Choice:** how many safe trips there are for each good one, added up over a best solution. Twice as many adds a point. Undoing the last trip doesn't count.
- **Forced:** the share of the trips in a best solution where only one is safe, but for undoing the last one.
- **Score:** half of choice + fewest trips + brought back. Under 5 is easy, under 7 medium, under 9 hard.

Items that can swap places without changing the puzzle count as the same.

## Score by level

\`\`\`mermaid
xychart-beta
  x-axis "Level" 1 --> ${LEVELS.length}
  y-axis "Score" 0 --> ${Math.ceil(Math.max(...measured.map(({ score }) => score)))}
  line [${scores.join(", ")}]
\`\`\`

## Levels

${measured.map((analysis, level) => levelSection(level, analysis, mazes, shapes)).join("\n\n")}
`;
}
