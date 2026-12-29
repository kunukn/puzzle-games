import type { Arms } from "@/features/river-crossing/scenery";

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

type Props = { arms?: Arms; isTurned?: boolean };

/*
 * The shaded side is what shows on the palest snow. The shadow and the snow
 * in front of it make it stand in the scene, not lie on top like a sticker.
 * A game saved before the arms were drawn at random has none.
 */
export function Snowman({
  arms: [left, right] = [4, 1],
  isTurned = false,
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
        <circle cy="-11" r="14" />
        <circle cy="-31" r="10" />
      </g>
      <g fill="#ffffff">
        <circle cx="-1.6" cy="-12" r="12" />
        <circle cx="-1.2" cy="-31.6" r="8.6" />
      </g>
      {/* Only the scarf and the face turn: the light stays where it is. */}
      <g transform={isTurned ? "scale(-1 1)" : undefined}>
        <path
          d="M-9 -24 Q0 -20 9 -24 L9 -20 Q0 -16 -9 -20 Z M4 -21 L9 -10 L4 -9 L0 -19 Z"
          fill="#dc2626"
        />
        <g fill="#1f2937">
          <circle cx="-3.5" cy="-33" r="1.6" />
          <circle cx="3.5" cy="-33" r="1.6" />
        </g>
        <path d="M0 -31 L10 -29 L0 -27.5 Z" fill="#ea580c" />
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
