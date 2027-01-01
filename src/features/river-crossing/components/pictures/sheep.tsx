import {
  Eyes,
  FaceDisc,
  INK,
} from "@/features/game-shell/components/AnimalFace";
import type { Picture } from "./picture";

/* Circles of wool on the forehead, clear of the eyes: x, y and radius. */
const SHEEP_FRINGES = {
  curls: [
    [25, 21.5, 6.5],
    [39, 21.5, 6.5],
    [32, 18, 7],
  ],
  parted: [
    [21.5, 22.5, 6.8],
    [42.5, 22.5, 6.8],
    [28, 17, 6.2],
    [36, 17, 6.2],
  ],
  swept: [
    [23, 23, 7.2],
    [30.5, 19, 8],
    [38.5, 18.5, 6.8],
  ],
};

/* Below the nose, whose line goes down to 51. */
const SHEEP_MOUTHS = {
  small: null,
  smile: (
    <path
      d="M26.8 49.8 Q28.6 52.8 32 51 Q35.4 52.8 37.2 49.8"
      fill="none"
      stroke={INK}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  open: (
    <path
      d="M28.2 49.9 Q32 51.2 35.8 49.9 Q35.2 53.8 32 53.8 Q28.8 53.8 28.2 49.9 Z"
      fill={INK}
    />
  ),
};

/* What tells sheep apart: the fringe, the mouth, and rosy cheeks. */
function SheepMarking({
  fringe,
  mouth,
  isBrown = false,
  hasRosyCheeks = false,
}: {
  fringe: keyof typeof SHEEP_FRINGES;
  mouth: keyof typeof SHEEP_MOUTHS;
  isBrown?: boolean;
  hasRosyCheeks?: boolean;
}) {
  return (
    <>
      {hasRosyCheeks && (
        <g fill="#f0a28e">
          <circle cx="21.6" cy="42.5" r="3" />
          <circle cx="42.4" cy="42.5" r="3" />
        </g>
      )}
      <g fill={isBrown ? "#bc8760" : "var(--coat, #f8fafc)"}>
        {SHEEP_FRINGES[fringe].map(([x, y, radius]) => (
          <circle key={x} cx={x} cy={y} r={radius} />
        ))}
      </g>
      {SHEEP_MOUTHS[mouth]}
    </>
  );
}

/* Two sheep get neighbours in the list, which differ in fringe and mouth. */
export const sheep: Picture = {
  markings: [
    <SheepMarking key="1" fringe="curls" mouth="small" />,
    <SheepMarking key="2" fringe="parted" mouth="open" isBrown />,
    <SheepMarking key="3" fringe="curls" mouth="small" isBrown />,
    <SheepMarking key="4" fringe="swept" mouth="smile" hasRosyCheeks />,
  ],
  draw: ({ marking }, svg) => (
    <FaceDisc backdrop="#0f766e" {...svg}>
      <g fill="var(--coat, #f8fafc)">
        <circle cx="32" cy="16" r="12" />
        <circle cx="17" cy="21" r="11" />
        <circle cx="47" cy="21" r="11" />
        <circle cx="12" cy="36" r="10" />
        <circle cx="52" cy="36" r="10" />
        <circle cx="18" cy="49" r="10" />
        <circle cx="46" cy="49" r="10" />
        <circle cx="32" cy="52" r="10" />
      </g>
      <ellipse
        cx="12"
        cy="34"
        rx="8"
        ry="4.5"
        fill="#e0a98a"
        transform="rotate(18 12 34)"
      />
      <ellipse
        cx="52"
        cy="34"
        rx="8"
        ry="4.5"
        fill="#e0a98a"
        transform="rotate(-18 52 34)"
      />
      <ellipse cx="32" cy="38" rx="15" ry="18" fill="#f6cdb2" />
      {marking}
      <Eyes y={35} gap={15} />
      <path
        d="M28.5 45 L32 48 L35.5 45 M32 48 V51"
        fill="none"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </FaceDisc>
  ),
};
