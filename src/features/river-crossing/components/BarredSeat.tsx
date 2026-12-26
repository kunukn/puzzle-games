import { cn } from "@/utils/cn";
import { Ban } from "lucide-react";

/*
 * Crosses out a passenger the skunk won't sail with, or food that takes the
 * seat a chick's company needs (0002). It fills its `relative` parent. The white
 * one behind makes the red show on every animal.
 */
export function BarredSeat({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("absolute inset-0", className)}>
      <Ban className="absolute inset-0 size-full stroke-4 text-white" />
      <Ban className="absolute inset-0 size-full stroke-2 text-red-600" />
    </span>
  );
}
