import { cn } from "@/utils/cn";
import { ItemPicture } from "./ItemPicture";

/* An empty seat that waits for corn, as the donkey does (0002). */
export function CornSeat({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid place-items-center rounded-full border-dashed bg-white",
        className,
      )}
    >
      <ItemPicture kind="corn" className="size-4/5 opacity-70" />
    </span>
  );
}
