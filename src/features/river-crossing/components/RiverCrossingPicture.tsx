import type { SVGProps } from "react";
import { Captain } from "./Captain";
import { ItemPicture } from "./ItemPicture";

/*
 * The game's picture on its landing card: the captain ferries the sheep while
 * the wolf waits on the shore. Fixed colours, not theme tokens: it is an
 * illustration and reads the same on a light or dark card.
 */
export function RiverCrossingPicture(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden {...props}>
      <rect
        x="4"
        y="4"
        width="112"
        height="112"
        rx="18"
        fill="#7dd3fc"
        stroke="#0284c7"
        strokeWidth="3"
      />
      <path
        d="M5.5 38 V22 Q5.5 5.5 22 5.5 H98 Q114.5 5.5 114.5 22 V38 Z"
        fill="#a3d977"
      />
      <path
        d="M5.5 84 V98 Q5.5 114.5 22 114.5 H98 Q114.5 114.5 114.5 98 V84 Z"
        fill="#a3d977"
      />
      <path
        d="M94 34 V13"
        stroke="#78350f"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M95 12 L109 18 L95 24 Z" fill="#dc2626" />
      <g fill="none" stroke="#e0f2fe" strokeWidth="3" strokeLinecap="round">
        <path d="M12 50 q5 -5 10 0 t10 0" />
        <path d="M90 76 q5 -5 10 0 t10 0" />
      </g>
      <Captain x="31" y="40" width="28" height="28" />
      <ItemPicture kind="sheep" x="61" y="40" width="28" height="28" />
      <path d="M22 60 H98 Q95 76 84 76 H36 Q25 76 22 60 Z" fill="#92400e" />
      <path d="M22 60 H98 L97 64 H23 Z" fill="#d97706" />
      <ItemPicture kind="wolf" x="18" y="86" width="25" height="25" />
      <ItemPicture kind="corn" x="76" y="86" width="25" height="25" />
    </svg>
  );
}
