import { Eyes, FaceDisc } from "@/features/game-shell/components/AnimalFace";
import type { Picture } from "./picture";

/* The top half of the chick's egg, with a zigzag edge. */
const EGGSHELL =
  "M11 26 C13 11 22 4 32 4 C42 4 51 11 53 26 L46 20 L39 27 L32 20 L25 27 L18 20 Z";

/*
 * Still wearing half its egg, so nobody takes it for a small hen. The shells
 * differ in how they broke: paint on them looks like an Easter egg (0002).
 */
export const chick: Picture = {
  markings: [
    <path key="whole" d={EGGSHELL} fill="#f8fafc" />,
    <g key="tuft">
      <path
        d="M10.6 26 C12.5 16 20 11.2 26 10.2 L27.5 14 L30.5 12.5 L33 16 L35.5 12.5 L37.5 14.2 L39.5 10.6 C46 12.4 51.8 17.5 53.4 26 L46 20.5 L39 27 L32 20.5 L25 27 L18 20.5 Z"
        fill="#f8fafc"
      />
      <path
        d="M28 15 C27.4 9.6 23.4 9.4 23.2 6.4 C23.2 4.2 26.4 3.8 28.4 6 C29.4 7 30 8 30.4 9 C30.4 6 32 2.6 35.4 2.4 C38.4 2.4 38.6 5 37 6.6 C35.8 7.8 35.4 8.6 35.2 9.6 C36.6 8.2 39.4 7.4 40.6 8.8 C41.6 10.4 38.6 11.8 37.2 14.6 L33 17 Z"
        fill="var(--coat, #fde047)"
      />
    </g>,
    <path
      key="tilted"
      d={EGGSHELL}
      fill="#f8fafc"
      transform="translate(35 17) rotate(20) scale(0.75) translate(-32 -18)"
    />,
  ],
  draw: ({ marking }, svg) => (
    <FaceDisc backdrop="#6d28d9" {...svg}>
      <g fill="#fbbf24">
        <ellipse cx="9" cy="43" rx="6" ry="9" transform="rotate(28 9 43)" />
        <ellipse cx="55" cy="43" rx="6" ry="9" transform="rotate(-28 55 43)" />
      </g>
      <circle cx="32" cy="36" r="23" fill="var(--coat, #fde047)" />
      {marking}
      <Eyes y={35} gap={20} />
      <path
        d="M32 39.2 C35.4 39.2 38.4 40.4 39.3 41.8 Q40.2 43.2 39 44.5 L33.9 49.8 Q32 51.5 30.1 49.8 L25 44.5 Q23.8 43.2 24.7 41.8 C25.6 40.4 28.6 39.2 32 39.2 Z"
        fill="#c2410c"
      />
    </FaceDisc>
  ),
};
