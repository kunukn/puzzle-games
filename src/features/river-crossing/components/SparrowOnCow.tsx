import type { SVGProps } from "react";
import { ItemPicture } from "./ItemPicture";

/*
 * The sparrow riding, for the rules. It is larger than in the boat, as the signs
 * are small, and its head reaches a little above the picture.
 */
export function SparrowOnCow(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 128 64" overflow="visible" aria-hidden {...props}>
      <ItemPicture kind="cow" width="128" height="64" />
      <ItemPicture
        kind="sparrow"
        sparrow="riding"
        x="25"
        y="-22"
        width="50"
        height="50"
      />
    </svg>
  );
}
