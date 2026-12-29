import { levelNumberOf } from "@/features/game-shell/levels";
import { ItemPicture } from "@/features/river-crossing/components/ItemPicture";
import { LEVELS } from "@/features/river-crossing/engine/logic";
import { DebugPageHeader } from "./DebugPageHeader";

const HARDEST = Math.max(...LEVELS.map(({ score }) => score));

/*
 * /_debug/river-crossing/levels: every level in order with its difficulty, the
 * score of decision 0005. docs/river-crossing/levels.md has all the
 * measurements and the solutions. Developer-only, so plain English.
 */
export function RiverLevelsPage() {
  return (
    <div className="flex flex-col gap-6">
      <DebugPageHeader title="River Crossing levels" />
      <p className="text-sm text-subtle">
        {LEVELS.length} levels with their difficulty. The bar compares it with
        the hardest level.
      </p>
      <ol className="flex flex-col gap-2">
        {LEVELS.map(
          ({ id, items, seats, startAcross, minTrips, score }, level) => (
            <li
              key={id}
              className="grid grid-cols-[1.75rem_1fr_auto] items-center gap-x-3 gap-y-2 rounded-lg bg-card p-3"
            >
              <span className="text-end font-semibold text-subtle tabular-nums">
                {levelNumberOf(LEVELS, level)}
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
