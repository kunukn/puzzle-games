import { FaceDisc } from "@/features/game-shell/components/AnimalFace";
import type { Picture } from "./picture";

export const cheese: Picture = {
  markings: [
    <g key="usual" fill="#b45309">
      <circle cx="18" cy="43" r="5" />
      <circle cx="36" cy="46" r="3.5" />
      <circle cx="50" cy="41" r="4.5" />
      <ellipse cx="41" cy="25" rx="5" ry="3.2" />
    </g>,
    <g key="other" fill="#b45309">
      <circle cx="29" cy="42.5" r="5.5" />
      <circle cx="10.5" cy="46" r="3" />
      <circle cx="47" cy="46.5" r="3.5" />
      <ellipse cx="51" cy="27.5" rx="4" ry="2.8" />
      <ellipse cx="34" cy="28" rx="3.5" ry="2.2" />
    </g>,
    /*
     * Two on a level are neighbours here, the last and the first too. So this
     * one isn't beside the usual, nor the next beside "other": they look alike.
     */
    <g key="deep" fill="#b45309">
      <circle cx="20" cy="43" r="5.5" />
      <circle cx="43" cy="44.5" r="5" />
      <ellipse cx="44" cy="25" rx="5.4" ry="3.4" />
      <ellipse cx="29" cy="28.5" rx="2.6" ry="1.7" />
      <path
        d="M14.5 43 A5.5 5.5 0 0 1 25.5 43 A5.5 3.4 0 0 0 14.5 43 Z M38 44.5 A5 5 0 0 1 48 44.5 A5 3.1 0 0 0 38 44.5 Z"
        fill="#8a3d0a"
      />
    </g>,
    <g key="few" fill="#b45309">
      <circle cx="40" cy="43" r="5" />
      <circle cx="20" cy="45.5" r="3" />
      <ellipse cx="30" cy="28.5" rx="3" ry="1.9" />
      <ellipse cx="48" cy="22.5" rx="3.6" ry="2.5" />
    </g>,
  ],
  draw: ({ marking }, svg) => (
    <FaceDisc backdrop="#7c2d12" isLifeless {...svg}>
      <path d="M4 34 L44 12 Q58 18 60 34 Z" fill="#fde68a" />
      <path d="M4 34 H60 V52 H4 Z" fill="var(--coat, #fbbf24)" />
      {marking}
    </FaceDisc>
  ),
};
