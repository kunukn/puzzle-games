import { FaceDisc, INK } from "@/features/game-shell/components/AnimalFace";
import type { Picture } from "./picture";

/*
 * All of it and from the side, so that it can sit on the cow's back (0002).
 * There it leaves its disc, so its colours have to show on the cow's as well,
 * and its legs are under it.
 * To fly it leaves it too: its legs are tucked in, it points up, and its wings
 * are `SparrowWing`, which count on the shoulder it turns around.
 */
export const sparrow: Picture = {
  looksTowards: "right",
  /* A level never has two (0005): the looks only make games differ. */
  markings: [
    <path
      key="grey"
      d="M32.5 19 C33.5 11.5 38.5 7.5 44.5 7.5 C51 7.5 56 11.5 57 18 C49 15.5 40 15.5 32.5 19 Z"
      fill="#a3b1c6"
    />,
    <g key="rosy">
      <path
        d="M32.5 19 C33.5 11.5 38.5 7.5 44.5 7.5 C51 7.5 56 11.5 57 18 C49 15.5 40 15.5 32.5 19 Z"
        fill="#a3b1c6"
      />
      <ellipse cx="42" cy="28" rx="3.6" ry="2.7" fill="#fda4af" />
    </g>,
    <path
      key="eyebrow"
      d="M34.2 21.6 C39.5 12.7 49.2 10.5 56 14.3 C56.5 15.3 56.9 16.4 57.1 17.6 C49.6 13.3 40.5 14.3 34.2 21.6 Z"
      fill="#8a4b24"
    />,
  ],
  draw: ({ marking, isRiding, lossRole }, svg) => {
    const isFlying = lossRole === "fliesOff";
    const isOnDisc = !isRiding && !isFlying;

    return (
      <FaceDisc backdrop={isOnDisc ? "#3730a3" : "none"} {...svg}>
        <g transform={isFlying ? "rotate(-22 32 36)" : undefined}>
          {isOnDisc && (
            <path
              d="M26 50 Q24.8 55 25.6 59.4 M37 50 Q35.8 55 36.6 59.4 M22.4 60.4 Q25.6 58.6 29.6 60.4 M33.4 60.4 Q36.6 58.6 40.6 60.4"
              fill="none"
              stroke="#c2410c"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          )}
          <path
            d="M20 32 L4.5 23 Q1.5 22 1.5 25.5 L3 32 Q8 41 20 43 Z"
            fill="#8a4b24"
          />
          <path
            d="M44.5 7.5 C52.5 7.5 57.5 13.5 57.5 21 C57.5 27 54.5 31 53.5 36 C51.5 47.5 43 54 32 54 C19 54 10.5 46 10.5 37 C10.5 30 16 27.5 22 26.5 C28 25.5 31.5 24 32 19.5 C32.8 12.5 37.5 7.5 44.5 7.5 Z"
            fill="var(--coat, #dda467)"
          />
          <path
            d="M57.4 22 C57 27.5 54.5 31 53.5 36 C51.5 47.5 43 54 32 54 C37 50 42.5 44 43 36 C43.4 30 50 25 57.4 22 Z"
            fill="#fbeed8"
          />
          <path
            d="M36 24 C36 19 41 16.8 46.5 17 C53 17.2 57.4 19 57.4 22.5 C57 27 52 32.5 45.5 32.5 C40 32.5 36 29 36 24 Z"
            fill="#fffbf5"
          />
          {marking}
          {/* Its bib. The outer edge is the body's own. */}
          <path
            d="M56.9 25.5 C56 29.2 54.2 32.4 53.5 36 C53.2 37.7 52.8 39.3 52.2 40.8 C48.5 39.5 46.5 35.5 47.5 31.8 C49.5 31 52.5 29 54 26 Z"
            fill="#8a4b24"
          />
          <path
            d="M55.5 18.5 L64 23 Q64.4 24 63 24.6 L54.5 27 Z"
            fill="#fbbf24"
          />
          {!isFlying && (
            <>
              <path
                d="M14 34 C21 29.5 32 30 37 35.5 C36.5 43 29 47.5 21 46.5 C16.5 45.5 13 40 14 34 Z"
                fill="#8a4b24"
              />
              <path
                d="M19 36.6 C24.5 32.6 31.5 33 35.6 38.6 C31 36 25.5 35.6 19 36.6 Z"
                fill="#fde8c8"
              />
            </>
          )}
          <g data-part="eyes">
            <circle cx="47.5" cy="21.5" r="3.2" fill={INK} />
          </g>
        </g>
      </FaceDisc>
    );
  },
};
