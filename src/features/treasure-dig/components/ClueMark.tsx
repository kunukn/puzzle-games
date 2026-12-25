import { DIRECTIONS, type Clue } from "@/features/treasure-dig/logic";
import { ArrowUp } from "lucide-react";
import { Chest } from "./Chest";

/*
 * Dot positions on a 3×3 grid, like dice faces: kids know these patterns, so
 * they see "four" without counting. Distances never exceed 6 (on 7×7).
 */
const DICE_DOTS: Record<number, readonly number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

/* What a dug square shows: the chest, an arrow or the distance as dice dots. */
export function ClueMark({ clue }: { clue: Clue }) {
  if (clue.kind === "found") {
    return (
      <Chest className="w-3/4 motion-safe:animate-in motion-safe:duration-300 motion-safe:zoom-in-50" />
    );
  }

  if (clue.kind === "arrow") {
    return (
      <ArrowUp
        aria-hidden
        strokeWidth={3}
        className="size-3/5 text-amber-50"
        style={{
          rotate: `${DIRECTIONS.indexOf(clue.direction) * 45}deg`,
        }}
      />
    );
  }

  const dots = DICE_DOTS[clue.distance] ?? [];

  return (
    <span aria-hidden className="grid size-3/4 grid-cols-3 grid-rows-3">
      {Array.from({ length: 9 }, (_, position) => (
        <span key={position} className="grid place-items-center">
          {dots.includes(position) && (
            <span className="size-[65%] rounded-full bg-amber-50" />
          )}
        </span>
      ))}
    </span>
  );
}
