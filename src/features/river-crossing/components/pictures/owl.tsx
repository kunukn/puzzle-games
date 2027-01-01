import { FaceDisc, INK } from "@/features/game-shell/components/AnimalFace";
import type { Picture } from "./picture";

/*
 * One of the owl's eyes: a curve while it sleeps, big and round when open. Not
 * the part "eyes", which blinks: open for so short a time, it would seem shut.
 */
function OwlEye({ x, isOpen }: { x: number; isOpen: boolean }) {
  return isOpen ? (
    <g data-part="open-eye">
      <circle cx={x} cy="26" r="7.5" fill="#fff" />
      <circle cx={x} cy="26" r="4.2" fill={INK} />
    </g>
  ) : (
    <path
      d={`M${x - 6.5} 25.5 Q${x} 33 ${x + 6.5} 25.5`}
      fill="none"
      stroke={INK}
      strokeWidth="2.8"
      strokeLinecap="round"
    />
  );
}

/*
 * It sleeps until two others or a roar wake it (0002). The eyes and the marking are high
 * up, above the boat's side. A marking keeps the browns of `OwlWings`, and suits
 * open eyes too. It leaves its disc to fly; its wings are `OwlWings`.
 */
export const owl: Picture = {
  /* A level never has two (0005): the looks only make games differ. */
  markings: [
    null,
    <path
      key="peak"
      d="M23 10.4 Q25.4 11 27 11 H37 Q38.6 11 41 10.4 Q36 17 32 25.5 Q28 17 23 10.4 Z"
      fill="#6b4423"
    />,
    <path
      key="eyebrows"
      d="M31.4 22 Q27.5 10.8 12.6 12.3 Q24.5 16.4 31.4 22 Z M32.6 22 Q36.5 10.8 51.4 12.3 Q39.5 16.4 32.6 22 Z"
      fill="#fde8c8"
    />,
  ],
  draw: ({ marking, lossRole }, svg) => {
    const isFlying = lossRole === "fliesOff";
    // Through what others do it sleeps on, but for a roar.
    const isAwake = isFlying || lossRole === "warns" || lossRole === "startled";

    return (
      <FaceDisc backdrop={isFlying ? "none" : "#ede9fe"} {...svg}>
        {/* Small enough that the disc doesn't cut off the ear tufts. */}
        <g transform="translate(5.12 6.44) scale(0.84)">
          <path
            d="M8.5 34 Q12 27 32 27 Q52 27 55.5 34 C55.5 52 45 61 32 61 C19 61 8.5 52 8.5 34 Z"
            fill="var(--coat, #8b5e34)"
          />
          <path
            d="M9 36 C6 46 11 56 19 58 C20 50 16 41 9 36 Z M55 36 C58 46 53 56 45 58 C44 50 48 41 55 36 Z"
            fill="#6b4423"
          />
          {/* The same brown as the body, so that the neck only shows in a nod (`nod.ts`). */}
          <g
            data-part="sleepy-head"
            className="origin-bottom [transform-box:fill-box]"
          >
            <path
              d="M10.5 7.5 Q10.8 4.8 13.5 6 Q21 10.5 27 11 H37 Q43 10.5 50.5 6 Q53.2 4.8 53.5 7.5 Q55.5 18 55.5 33 Q46 43.5 32 43.5 Q18 43.5 8.5 33 Q8.5 18 10.5 7.5 Z"
              fill="var(--coat, #8b5e34)"
            />
            <circle cx="21" cy="26" r="11.5" fill="#fde8c8" />
            <circle cx="43" cy="26" r="11.5" fill="#fde8c8" />
            {marking}
            <OwlEye x={21} isOpen={isAwake} />
            <OwlEye x={43} isOpen={isAwake} />
            <path
              d="M32 29 Q36 30.5 36 33.5 Q35 38 32 41 Q29 38 28 33.5 Q28 30.5 32 29 Z"
              fill="#fbbf24"
            />
          </g>
          <path
            d="M25 46 L28 49 L31 46 M33 46 L36 49 L39 46 M29 52.5 L32 55.5 L35 52.5"
            fill="none"
            stroke="#fde8c8"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </FaceDisc>
    );
  },
};
