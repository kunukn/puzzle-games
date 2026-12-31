import { levelNumberOf } from "@/features/game-shell/levels";
import { ItemPicture } from "@/features/river-crossing/components/ItemPicture";
import { CAST, type ItemKind } from "@/features/river-crossing/engine/cast";
import { LEVELS } from "@/features/river-crossing/engine/logic";
import { useState } from "react";
import { DebugPageHeader } from "./DebugPageHeader";

const HARDEST = Math.max(...LEVELS.map(({ score }) => score));

const KINDS = (Object.keys(CAST) as ItemKind[]).toSorted();

/* Numbered before any filtering, so that a level keeps its own number. */
const NUMBERED_LEVELS = LEVELS.map((level, index) => ({
  ...level,
  number: levelNumberOf(LEVELS, index),
}));

/*
 * /_debug/river-crossing/levels: every level in order with its difficulty, the
 * score of decision 0005. docs/river-crossing/levels.md has all the
 * measurements and the solutions. Developer-only, so plain English.
 */
export function RiverLevelsPage() {
  const [kind, setKind] = useState<ItemKind | "">("");
  const shownLevels = NUMBERED_LEVELS.filter(
    ({ items }) => kind === "" || items.includes(kind),
  );

  return (
    <div className="flex flex-col gap-6">
      <DebugPageHeader title="River Crossing levels" />
      <p className="text-sm text-subtle">
        {LEVELS.length} levels with their difficulty. The bar compares it with
        the hardest level.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2">
          With
          <select
            value={kind}
            onChange={(event) => setKind(event.target.value as ItemKind | "")}
            className="rounded-md border border-input bg-card p-1"
          >
            <option value="">anyone</option>
            {KINDS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <output className="text-sm text-subtle">
          {`${shownLevels.length} shown`}
        </output>
      </div>
      <ol className="flex flex-col gap-2">
        {shownLevels.map(
          ({ id, items, seats, startAcross, minTrips, score, number }) => (
            <li
              key={id}
              className="grid grid-cols-[1.75rem_1fr_auto] items-center gap-x-3 gap-y-2 rounded-lg bg-card p-3"
            >
              <span className="text-end font-semibold text-subtle tabular-nums">
                {number}
              </span>
              <div className="flex min-w-0 flex-col gap-1">
                <span className="flex flex-wrap gap-0.5">
                  {items.map((itemKind, item) => (
                    <ItemPicture key={item} kind={itemKind} className="h-7" />
                  ))}
                </span>
                <span className="text-sm text-subtle">
                  <span className="font-semibold text-heading">{id}</span>,
                  seats: {seats}, trips: {minTrips}
                  {startAcross && `, starts across: ${startAcross.join(", ")}`}
                </span>
              </div>
              <span className="text-2xl font-bold text-heading tabular-nums">
                {score.toFixed(1)}
              </span>
              <span
                aria-hidden
                className="col-span-full h-1.5 rounded-full bg-primary"
                style={{ width: `${(score / HARDEST) * 100}%` }}
              />
            </li>
          ),
        )}
      </ol>
    </div>
  );
}
