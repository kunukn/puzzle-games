import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";

const gameButtonVariants = cva(
  "grid shrink-0 place-items-center rounded-full transition [-webkit-tap-highlight-color:transparent] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring",
  {
    variants: {
      variant: {
        /* The one thing to do next: sail, next level, play again. */
        main: "size-16 bg-success text-card hover:brightness-110 active:scale-95 [&_svg:not([class*='size-'])]:size-8",
        /* Everything else in the dock: quit, give up, start over. */
        secondary:
          "size-12 bg-secondary text-foreground hover:bg-control active:scale-90 narrow:size-11 [&_svg:not([class*='size-'])]:size-6",
      },
    },
  },
);

type Props = Omit<ComponentProps<"button">, "type" | "title" | "aria-label"> & {
  variant: NonNullable<VariantProps<typeof gameButtonVariants>["variant"]>;
  /* The button shows only a picture, so its name is required. */
  label: string;
  /* Puts the look on the child instead, e.g. a router <Link>. */
  asChild?: boolean;
};

/*
 * A round picture button for a game's dock, sized for small fingers. For
 * settings and other grown-up controls, use the shadcn/ui Button instead.
 */
export function GameButton({
  variant,
  label,
  asChild = false,
  className,
  ...props
}: Props) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      type={asChild ? undefined : "button"}
      aria-label={label}
      title={label}
      className={cn(gameButtonVariants({ variant }), className)}
      {...props}
    />
  );
}
