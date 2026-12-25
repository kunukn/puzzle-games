import { cn } from "@/utils/cn";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<"button">, "type" | "title" | "aria-label"> & {
  /* The button shows only a picture, so its name is required. */
  label: string;
};

/*
 * A quiet picture button beside a game's name, for what isn't part of playing.
 * Wrap it in a Radix trigger with `asChild` to open something.
 */
export function TitleButton({ label, className, ...props }: Props) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-full text-subtle transition [-webkit-tap-highlight-color:transparent] hover:bg-control hover:text-foreground focus-visible:outline-3 focus-visible:outline-ring active:scale-90 [&_svg]:size-6",
        className,
      )}
      {...props}
    />
  );
}
