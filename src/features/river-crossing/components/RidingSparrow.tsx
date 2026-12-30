import type { Carrier } from "@/features/river-crossing/engine/cast";
import type { SVGProps } from "react";
import { ItemPicture } from "./ItemPicture";

/* The sparrow's top left, so that it sits on each one's back. */
const SPOTS: Record<Carrier, { x: number; y: number }> = {
  cow: { x: 25, y: -20.5 },
  elephant: { x: 25, y: -27 },
};

/*
 * The sparrow riding, for the rules. It is larger than in the boat, as the signs
 * are small, and its head reaches a little above the picture.
 */
export function RidingSparrow({
  carrier,
  ...props
}: SVGProps<SVGSVGElement> & { carrier: Carrier }) {
  return (
    <svg viewBox="0 0 128 64" overflow="visible" aria-hidden {...props}>
      <ItemPicture kind={carrier} width="128" height="64" />
      <ItemPicture
        kind="sparrow"
        sparrow="riding"
        {...SPOTS[carrier]}
        width="50"
        height="50"
      />
    </svg>
  );
}
