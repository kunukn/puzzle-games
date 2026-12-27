import { cn } from "@/utils/cn";
import { PawPrint } from "lucide-react";

/* "Two other animals", whoever they are, as the skunk's crossed-out paw (0002). */
export function TwoPaws({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("relative", className)}>
      <PawPrint className="absolute top-0 left-0 size-3/5 -rotate-20 fill-current stroke-1" />
      <PawPrint className="absolute right-0 bottom-0 size-3/5 rotate-15 fill-current stroke-1" />
    </span>
  );
}
