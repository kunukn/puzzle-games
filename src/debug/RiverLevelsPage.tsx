import { paths } from "@/app/paths";
import { Slider } from "@/components/ui/slider";
import { levelLinkOf, levelNumberOf } from "@/features/game-shell/levels";
import { ItemPicture } from "@/features/river-crossing/components/ItemPicture";
import { CAST, type ItemKind } from "@/features/river-crossing/engine/cast";
import {
  LEVELS,
  minAgeOf,
  type LevelConfig,
} from "@/features/river-crossing/engine/levels";
import { sortKinds } from "@/features/river-crossing/sortKinds";
import { Play } from "lucide-react";
import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { DebugPageHeader } from "./DebugPageHeader";

const HARDEST = Math.max(...LEVELS.map(({ score }) => score));

/* The ends of the slider, in whole numbers. */
const LOWEST = Math.floor(Math.min(...LEVELS.map(({ score }) => score)));
const HIGHEST = Math.ceil(HARDEST);

const KINDS = sortKinds(Object.keys(CAST) as ItemKind[]);

/* "5+ to 10+", or "12+" when both ends are for the same age (0005). */
function agesOf(from: number, to: number) {
  const ages = new Set([minAgeOf(from), minAgeOf(to)]);

  return [...ages].map((age) => `${age}+`).join(" to ");
}

/* Numbered before any filtering, so that a level keeps its own number. */
const NUMBERED_LEVELS = LEVELS.map((level, index) => ({
  ...level,
  number: levelNumberOf(LEVELS, index),
}));

/* Each number there is, such as of seats, with how many levels have it. */
function countLevelsBy(numberOf: (level: LevelConfig) => number) {
  const counts = new Map<number, number>();
  for (const level of LEVELS) {
    const number = numberOf(level);
    counts.set(number, (counts.get(number) ?? 0) + 1);
  }

  return [...counts].sort(([a], [b]) => a - b);
}

/* Two wolves, a sheep and corn are four. */
const CROSSING = countLevelsBy(({ items }) => items.length);
const SEATS = countLevelsBy(({ seats }) => seats);
const TRIPS = countLevelsBy(({ minTrips }) => minTrips);

/*
 * /_debug/river-crossing/levels: every level in order with its difficulty, the
 * score of decision 0005. docs/river-crossing/levels.md has all the
 * measurements and the solutions. A click plays the level. The filter is in the
 * address (?with=wolf&with=dog&match=any&crossing=4&seats=2&trips=7&trips=9&from=3&to=9),
 * so it is still there on the way back.
 * Developer-only, so plain English.
 */
export function RiverLevelsPage() {
  const [params, setParams] = useSearchParams();
  const picked = KINDS.filter((kind) => params.getAll("with").includes(kind));
  const match = params.get("match") === "any" ? "any" : "all";
  const crossingPicked = params.getAll("crossing").map(Number);
  const seatsPicked = params.getAll("seats").map(Number);
  const tripsPicked = params.getAll("trips").map(Number);
  /*
   * Its own state, as the list follows a drag but the address waits for its end:
   * Safari throws when an address changes too often.
   */
  const [[from, to], setRange] = useState<readonly number[]>([
    Number(params.get("from")) || LOWEST,
    Number(params.get("to")) || HIGHEST,
  ]);
  const shownLevels = NUMBERED_LEVELS.filter((level) => {
    const { items, seats, minTrips, score } = level;
    if (score < from || score > to) return false;

    if (crossingPicked.length > 0 && !crossingPicked.includes(items.length))
      return false;

    if (seatsPicked.length > 0 && !seatsPicked.includes(seats)) return false;

    if (tripsPicked.length > 0 && !tripsPicked.includes(minTrips)) return false;

    // Nobody picked is no filter, also for "any", where `some` would say no.
    if (picked.length === 0) return true;

    return match === "all"
      ? picked.every((kind) => items.includes(kind))
      : picked.some((kind) => items.includes(kind));
  });

  /* Replaced, so that going back leaves the page, not the last choice. */
  function changeAddress(change: (next: URLSearchParams) => void) {
    const next = new URLSearchParams(params);
    change(next);
    setParams(next, { replace: true });
  }

  function toggle(
    name: "with" | "crossing" | "seats" | "trips",
    value: string,
  ) {
    changeAddress((next) => {
      if (next.has(name, value)) next.delete(name, value);
      else next.append(name, value);
    });
  }

  function saveRange([newFrom, newTo]: number[]) {
    changeAddress((next) => {
      next.set("from", String(newFrom));
      next.set("to", String(newTo));
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <DebugPageHeader title="River Crossing levels" />
      <p className="text-sm text-subtle">
        {LEVELS.length} levels with their difficulty. The bar compares it with
        the hardest level. Click a level to play it.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2">
          With
          <select
            value={match}
            onChange={(event) =>
              changeAddress((next) => next.set("match", event.target.value))
            }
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
        <legend className="mb-3">{`${KINDS.length} characters`}</legend>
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
              onChange={() => toggle("with", kind)}
              aria-label={kind}
              className="sr-only"
            />
            <ItemPicture kind={kind} className="h-10" />
          </label>
        ))}
      </fieldset>
      <NumberFilter
        name="Characters crossing"
        counts={CROSSING}
        picked={crossingPicked}
        onToggle={(crossing) => toggle("crossing", String(crossing))}
      />
      <NumberFilter
        name="Seats"
        counts={SEATS}
        picked={seatsPicked}
        onToggle={(seats) => toggle("seats", String(seats))}
      />
      <NumberFilter
        name="Trips"
        counts={TRIPS}
        picked={tripsPicked}
        onToggle={(trips) => toggle("trips", String(trips))}
      />
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap justify-between gap-x-4">
          <span>{`Difficulty: ${from} to ${to}`}</span>
          <span>{`Age: ${agesOf(from, to)}`}</span>
        </div>
        <Slider
          min={LOWEST}
          max={HIGHEST}
          step={0.5}
          value={[from, to]}
          onValueChange={setRange}
          onValueCommit={saveRange}
        />
      </div>
      <ol className="flex flex-col gap-2">
        {shownLevels.map(
          ({
            id,
            items,
            seats,
            startAcross,
            startHome,
            minTrips,
            score,
            number,
          }) => (
            <li key={id}>
              <Link
                to={levelLinkOf(paths.riverCrossing, number)}
                className="grid grid-cols-[1.75rem_1fr_auto] items-center gap-x-3 gap-y-2 rounded-lg bg-card p-3 transition-colors hover:bg-secondary focus-visible:outline-3 focus-visible:outline-ring"
              >
                <span className="flex flex-col items-end gap-1 font-semibold text-subtle tabular-nums">
                  {number}
                  <Play aria-hidden className="size-4 fill-current" />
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
                    {startAcross &&
                      `, starts across: ${startAcross.join(", ")}`}
                    {startHome && `, home already: ${startHome.join(", ")}`}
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
              </Link>
            </li>
          ),
        )}
      </ol>
    </div>
  );
}

type NumberFilterProps = {
  name: string;
  counts: readonly (readonly [value: number, levels: number])[];
  picked: readonly number[];
  onToggle: (value: number) => void;
};

/* Any of the numbers picked fits, as a level has only one; none is no filter. */
function NumberFilter({ name, counts, picked, onToggle }: NumberFilterProps) {
  return (
    <fieldset className="flex flex-wrap gap-2">
      <legend className="mb-2">{name}</legend>
      {counts.map(([value, levels]) => (
        <label
          key={value}
          className="flex cursor-pointer items-center gap-2 rounded-md border border-input bg-card px-2 py-1"
        >
          <input
            type="checkbox"
            checked={picked.includes(value)}
            onChange={() => onToggle(value)}
            aria-label={String(value)}
          />
          {value}
          <span className="text-sm text-subtle">{`(${levels})`}</span>
        </label>
      ))}
    </fieldset>
  );
}
