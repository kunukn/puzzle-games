import type { ItemKind } from "@/features/river-crossing/engine/logic";
import type { ItemCoat } from "@/features/river-crossing/scenery";
import { cn } from "@/utils/cn";
import type { CSSProperties } from "react";
import { ItemPicture } from "./ItemPicture";

type Props = {
  kind: ItemKind;
  /* The same looks as the one it waits for. */
  coat: ItemCoat;
  /* The shore's colour, so that no plant shows through the faded picture. */
  grass: string;
  /* Its place and size in the scene. */
  style: CSSProperties;
};

/*
 * An empty place on the start shore for someone who belongs there, on levels
 * where the two sides trade places.
 */
export function HomeSpot({ kind, coat, grass, style }: Props) {
  return (
    <span
      aria-hidden
      data-testid="home-spot"
      className="pointer-events-none absolute top-0 left-0"
      style={style}
    >
      <FadedPicture
        kind={kind}
        coat={coat}
        grass={grass}
        className="size-full border-3"
      />
    </span>
  );
}

type FadedPictureProps = Pick<Props, "kind" | "grass"> & {
  /* The usual looks without it. */
  coat?: ItemCoat;
  /* Its size, and how thick the ring is. */
  className: string;
};

/*
 * "Home" for someone who isn't there yet: a faded picture, as in a shape sorter
 * (0002). The dashed ring is the boat's empty seat.
 */
export function FadedPicture({
  kind,
  coat,
  grass,
  className,
}: FadedPictureProps) {
  return (
    <span
      className={cn(
        "block rounded-full border-dashed border-sky-950/75",
        className,
      )}
      style={{ backgroundColor: grass }}
    >
      <ItemPicture kind={kind} {...coat} className="size-full opacity-25" />
    </span>
  );
}
