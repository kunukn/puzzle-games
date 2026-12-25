import { cn } from "@/utils/cn";

export type TripDotState = "ahead" | "made" | "wasted";

/* One boat trip; a wasted one costs the third star (0003). */
export function TripDot({ state }: { state: TripDotState }) {
  return (
    <span
      aria-hidden
      className={cn(
        "block size-2.5 rounded-full border-2",
        state === "ahead" && "border-muted-foreground",
        state === "made" && "border-subtle bg-subtle",
        state === "wasted" && "border-warning bg-warning",
      )}
    />
  );
}
