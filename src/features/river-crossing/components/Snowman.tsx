import type { Arms, Nose } from "@/features/river-crossing/scenery";
import { coatStyle, type Coat } from "./coats";

type BranchShape = { limb: string; forearm: string; twigs: string };

/*
 * Drawn as the right arm: bent at each knot and thinner after it. First those
 * with two tips, then as many with three (`BRANCHES_PER_KIND`). The body hides
 * what is left of 14, and right of 25 it could leave the scene.
 */
export const BRANCHES: readonly BranchShape[] = [
  {
    limb: "M11 -12 L18 -17",
    forearm: "M18 -17 L20 -24.5",
    twigs: "M18 -17 L24 -18.5",
  },
  {
    limb: "M11 -13 L17.5 -13",
    forearm: "M17.5 -13 L24.5 -17",
    twigs: "M20.5 -14.7 L20.5 -20.5",
  },
  {
    limb: "M11 -13 L16 -18.5",
    forearm: "M16 -18.5 L23.5 -21.5",
    twigs: "M16 -18.5 L16.5 -25",
  },
  {
    limb: "M11 -13 L17 -14.5 L19.5 -18.5",
    forearm: "M19.5 -18.5 L19 -24.5",
    twigs: "M17 -14.5 L22 -12.5 M19.5 -18.5 L23.5 -20.5",
  },
  {
    limb: "M11 -12 L16.5 -15.5 L18.5 -19.5",
    forearm: "M18.5 -19.5 L23 -23",
    twigs: "M16.5 -15.5 L22 -16 M18.5 -19.5 L17.5 -25",
  },
  {
    limb: "M11 -12 L17 -16.5",
    forearm: "M17 -16.5 L24.5 -23.5",
    twigs: "M17 -16.5 L16.5 -22.5 M20.5 -19.8 L24.5 -18",
  },
];

function Branch({ limb, forearm, twigs }: BranchShape) {
  return (
    <g
      fill="none"
      stroke="#78350f"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={limb} strokeWidth="2.6" />
      <path d={forearm} strokeWidth="1.8" />
      <path d={twigs} strokeWidth="1.4" />
    </g>
  );
}

/* Rolled by hand: nearly round. The lit side is a little smaller. */
const SNOWBALLS = {
  body: "M0 -24.8 C3 -24.9 7.1 -23.7 9.4 -21.8 C11.7 -19.9 13.1 -16.3 13.7 -13.3 C14.2 -10.3 14.2 -6.5 12.8 -3.9 C11.3 -1.3 8 1.4 5 2.4 C2.1 3.3 -1.9 3 -4.9 2 C-7.9 0.9 -11.2 -1.3 -12.8 -3.9 C-14.3 -6.5 -15 -10.6 -14.4 -13.4 C-13.7 -16.3 -11.2 -19.3 -8.8 -21.1 C-6.4 -23 -3 -24.7 0 -24.8 Z",
  head: "M0.2 -40.2 C2.7 -40.3 6.2 -39.5 7.9 -37.9 C9.6 -36.4 10.4 -33.1 10.3 -30.8 C10.2 -28.5 9 -25.9 7.3 -24.2 C5.7 -22.5 2.6 -20.8 0.2 -20.8 C-2.2 -20.8 -5.3 -22.5 -7 -24.1 C-8.8 -25.8 -10.2 -28.6 -10.2 -30.8 C-10.3 -33 -8.9 -36 -7.1 -37.6 C-5.4 -39.1 -2.3 -40.1 0.2 -40.2 Z",
  litBody:
    "M-1.6 -23.8 C1 -23.9 4.4 -22.8 6.3 -21.1 C8.1 -19.5 9.2 -16.5 9.7 -13.9 C10.2 -11.4 10.3 -8.2 9.1 -6 C7.9 -3.8 5 -1.8 2.5 -0.9 C0.1 -0.1 -3.2 -0.1 -5.7 -0.9 C-8.3 -1.7 -11.2 -3.6 -12.6 -5.8 C-14 -8 -14.5 -11.6 -13.9 -14.1 C-13.3 -16.6 -11.1 -19.1 -9.1 -20.7 C-7 -22.3 -4.2 -23.7 -1.6 -23.8 Z",
  litHead:
    "M-1.1 -39.5 C1.1 -39.5 4.2 -38.9 5.6 -37.5 C7 -36.2 7.6 -33.4 7.5 -31.4 C7.5 -29.4 6.6 -27.1 5.2 -25.7 C3.7 -24.3 1 -22.8 -1.1 -22.8 C-3.2 -22.9 -5.8 -24.3 -7.3 -25.8 C-8.8 -27.2 -10.2 -29.5 -10.2 -31.4 C-10.2 -33.3 -8.9 -35.8 -7.4 -37.1 C-5.9 -38.5 -3.3 -39.4 -1.1 -39.5 Z",
};

const SCARF: Coat = ["#7e22ce", "#991b1b"];

/* From up to down. Further up, it would cover an eye. */
const NOSE_ANGLES = [-8, 15] as const;
/* How far its tip is from a straight one's, up or down. */
const MAX_BEND = 1.8;

/* Round where it sits in the snow, with a blunt tip and a few wrinkles. */
function Carrot({ tilt, bend }: Nose) {
  const [up, down] = NOSE_ANGLES;
  const angle = up + tilt * (down - up);
  const tip = (2 * bend - 1) * MAX_BEND;
  // The middle goes a little the other way, or it would only look tilted.
  const middle = -tip / 3;

  return (
    <g transform={`translate(0.5 -29) rotate(${angle}) scale(0.72)`}>
      <path
        d={`M0 -1.8 Q4.5 ${middle - 2} 9.6 ${tip - 0.6} Q10.7 ${tip} 9.6 ${tip + 0.7} Q4.5 ${middle + 2.1} 0 1.8 A1.8 1.8 0 0 1 0 -1.8 Z`}
        fill="#ea580c"
      />
      <path
        d="M2.4 -1.3 q0.6 0.6 0.4 1.4 M5.6 1.1 q0.4 -0.5 0.2 -1.2"
        fill="none"
        stroke="#b93f06"
        strokeWidth="0.6"
        strokeLinecap="round"
      />
    </g>
  );
}

type Props = {
  arms?: Arms;
  nose?: Nose;
  isTurned?: boolean;
  shade?: number;
};

/*
 * The shaded side is what shows on the palest snow. The shadow and the snow
 * in front of it make it stand in the scene, not lie on top like a sticker.
 * A game saved before the arms, the nose or the scarf were drawn at random has
 * none.
 */
export function Snowman({
  arms: [left, right] = [4, 1],
  nose = { tilt: 0.5, bend: 0.5 },
  isTurned = false,
  shade,
}: Props) {
  return (
    <g transform="translate(0 20.5)">
      <ellipse
        cx="17"
        cy="-3.5"
        rx="19"
        ry="4.5"
        fill="#a9bfd4"
        opacity="0.55"
      />
      <g transform="scale(-1 1)">
        <Branch {...BRANCHES[left]} />
      </g>
      <Branch {...BRANCHES[right]} />
      <g fill="#a9bfd4">
        <path d={SNOWBALLS.body} />
        <path d={SNOWBALLS.head} />
      </g>
      <g fill="#ffffff">
        <path d={SNOWBALLS.litBody} />
        <path d={SNOWBALLS.litHead} />
      </g>
      {/* Dents, from the hands that packed the snow. */}
      <path
        d="M-9.5 -14.5 Q-7.5 -12.5 -5 -13.4 M-5.5 -8.8 Q-3.4 -7.5 -1.2 -8.6"
        fill="none"
        stroke="#d5e1ec"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* Only the scarf and the face turn: the light stays where it is. */}
      <g transform={isTurned ? "scale(-1 1)" : undefined}>
        <path
          d="M-9 -24 Q0 -20 9 -24 L9 -20 Q0 -16 -9 -20 Z M4 -21 L9 -10 L4 -9 L0 -19 Z"
          fill="var(--coat, #dc2626)"
          style={coatStyle(SCARF, shade)}
        />
        <g fill="#1f2937">
          <circle cx="-3.5" cy="-33" r="1.6" />
          <circle cx="3.5" cy="-33" r="1.6" />
        </g>
        <Carrot {...nose} />
      </g>
      <path
        d="M-24 2 Q-29 0 -23 -2 Q-18 -4 -13 -4.5 Q-7 -8.5 0 -5.5 Q7 -3.5 12 -6.5 Q18 -6 23 -2 Q29 1 23 2 Q0 5 -24 2 Z"
        fill="#ffffff"
      />
      <path
        d="M-13 -4.5 Q-7 -8.5 0 -5.5 Q7 -3.5 12 -6.5"
        fill="none"
        stroke="#a9bfd4"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </g>
  );
}
