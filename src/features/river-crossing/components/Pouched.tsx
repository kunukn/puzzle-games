import type { ItemKind } from "@/features/river-crossing/engine/cast";
import { cn } from "@/utils/cn";
import { ItemPicture } from "./ItemPicture";

/*
 * On the picture of whoever is in the pouch: without its disc, and cut off along
 * the pouch's rim, as if the rest of it were behind (see pictures/kangaroo.tsx).
 */
export const IN_POUCH =
  "[clip-path:ellipse(65%_75%_at_50%_0%)] **:data-[part=disc]:hidden";

type Props = {
  hider: ItemKind;
  hidden: ItemKind;
  /* Its size: as wide as it is high. */
  className: string;
};

/*
 * Somebody in the pouch, for the rules. Larger than in the scene, as the pictures
 * are small.
 */
export function Pouched({ hider, hidden, className }: Props) {
  return (
    <span aria-hidden className={cn("relative block", className)}>
      <ItemPicture kind={hider} className="size-full" />
      <ItemPicture
        kind={hidden}
        className={cn("absolute top-[36%] left-[27%] size-[46%]", IN_POUCH)}
      />
    </span>
  );
}
