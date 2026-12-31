import { levelNumberOf } from "@/features/game-shell/levels";
import { ItemPicture } from "@/features/river-crossing/components/ItemPicture";
import { CAST, type ItemKind } from "@/features/river-crossing/engine/cast";
import { LEVELS } from "@/features/river-crossing/engine/logic";
import { useState } from "react";
import { DebugPageHeader } from "./DebugPageHeader";

const HARDEST = Math.max(...LEVELS.map(({ score }) => score));

const KINDS = Object.keys(CAST) as ItemKind[];

type Match = "all" | "any";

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
  const [picked, setPicked] = useState<readonly ItemKind[]>([]);
  const [match, setMatch] = useState<Match>("all");
  const shownLevels = NUMBERED_LEVELS.filter(({ items }) => {
    // Nobody picked is no filter, also for "any", where `some` would say no.
    if (picked.length === 0) return true;

    return match === "all"
      ? picked.every((kind) => items.includes(kind))
      : picked.some((kind) => items.includes(kind));
  });

  function toggle(kind: ItemKind) {
    setPicked(
      picked.includes(kind)
        ? picked.filter((other) => other !== kind)
        : [...picked, kind],
    );
  }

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
            value={match}
            onChange={(event) => setMatch(event.target.value as Match)}
            className="rounded-md border border-input bg-card p-1"
          >
            <option value="all">all of (and)</option>
            <option value="any">any of (or)</option>
          </select>
        </label>
        <output className="text-sm text-subtle">
          {`${shownLevels.length} shown`}
        </output>
      </div>
      <fieldset className="flex flex-wrap gap-3">
        <legend className="sr-only">Who is in the level</legend>
        {KINDS.map((kind) => (
          <label
            key={kind}
            title={kind}
            // relative: keeps the hidden checkbox here, so focus can't scroll.
            className="relative cursor-pointer rounded-full has-checked:ring-4 has-checked:ring-warning has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-ring"
          >
            <input
              type="checkbox"
              checked={picked.includes(kind)}
              onChange={() => toggle(kind)}
              aria-label={kind}
              className="sr-only"
            />
            <ItemPicture kind={kind} className="h-10" />
          </label>
        ))}
      </fieldset>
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
                  {items.map((kind, item) => (
                    <ItemPicture key={item} kind={kind} className="h-7" />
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
