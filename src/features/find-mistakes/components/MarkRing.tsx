import { cn } from "@/utils/cn";

/*
 * found: a green ring that draws itself. revealed: a mistake shown after
 * giving up, dashed too, so it doesn't differ by colour alone. miss: a ripple
 * that fades out; with reduced motion it stays until the next wrong tap.
 */
export type MarkKind = "found" | "revealed" | "miss";

type Props = {
  kind: MarkKind;
  /* Wait before appearing, so revealed mistakes show up one by one. */
  delayMs?: number;
};

/* A mark centred on its square (a positioned parent), larger than small ones. */
export function MarkRing({ kind, delayMs = 0 }: Props) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden
      style={{ animationDelay: `${delayMs}ms` }}
      className={cn(
        "pointer-events-none absolute inset-1/2 size-[max(130%,2rem)] -translate-1/2 overflow-visible fill-none",
        kind === "found" && "stroke-emerald-600",
        kind === "revealed" &&
          "stroke-orange-600 motion-safe:animate-in motion-safe:duration-400 motion-safe:fill-mode-backwards motion-safe:fade-in motion-safe:zoom-in-200",
        kind === "miss" && "stroke-slate-500 motion-safe:animate-miss-ripple",
      )}
    >
      <circle
        cx="20"
        cy="20"
        r="17"
        strokeWidth={kind === "miss" ? 2.5 : 4}
        // The whole circle counts as 1 (found) or 8 dashes and gaps (revealed).
        pathLength={kind === "revealed" ? 16 : 1}
        strokeDasharray={kind === "revealed" ? "1.2 0.8" : undefined}
        className={cn(kind === "found" && "motion-safe:animate-draw-ring")}
      />
    </svg>
  );
}
