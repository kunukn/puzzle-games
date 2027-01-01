import {
  Eyes,
  FaceDisc,
  INK,
} from "@/features/game-shell/components/AnimalFace";
import type { ItemKind } from "@/features/river-crossing/engine/cast";
import type { CSSProperties, ReactNode, SVGProps } from "react";
import { coatStyle, ITEM_COATS, type Coat } from "./coats";

/* A row of the corn's dots: where they are, and how large. */
type KernelRow = { y: number; xs: readonly number[]; radii: readonly number[] };

const KERNEL_COLUMNS = [25.5, 32, 38.5];

/* The middle column sits half a row higher, with one dot more at the bottom. */
function raiseMiddle(ys: readonly number[], radius: number): KernelRow[] {
  const [left, middle, right] = KERNEL_COLUMNS;
  const halfRow = (ys[1] - ys[0]) / 2;

  return [
    ...ys.map((y) => ({ y, xs: [left, right], radii: [radius, radius] })),
    ...[ys[0] - halfRow, ...ys.map((y) => y + halfRow)].map((y) => ({
      y,
      xs: [middle],
      radii: [radius],
    })),
  ];
}

const KERNEL_ROWS = {
  even: raiseMiddle([14, 22, 30, 38], 1.9),
  /* Every other one is larger. */
  mixed: [14, 22, 30, 38].map((y, row) => ({
    y,
    xs: KERNEL_COLUMNS,
    radii: row % 2 === 0 ? [2.4, 1.9, 2.4] : [1.9, 2.4, 1.9],
  })),
  /* Two, then three, like bricks. */
  staggered: [14, 22, 30, 38].map((y, row) => ({
    y,
    xs: row % 2 === 0 ? [28.5, 35.5] : KERNEL_COLUMNS,
    radii: [2.1, 2.1, 2.1],
  })),
  /* One row more, of smaller ones. */
  small: raiseMiddle([12.5, 19, 25.5, 32, 38.5], 1.6),
} satisfies Record<string, readonly KernelRow[]>;

/* What tells corn apart: the dots, and how dark the leaves over them are. */
function CornMarking({
  kernels,
  leftLeaf = "#4ade80",
  rightLeaf = "#22c55e",
}: {
  kernels: keyof typeof KERNEL_ROWS;
  leftLeaf?: string;
  rightLeaf?: string;
}) {
  return (
    <>
      <g fill="#ca8a04">
        {KERNEL_ROWS[kernels].flatMap(({ y, xs, radii }) =>
          xs.map((x, column) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={radii[column]} />
          )),
        )}
      </g>
      <path d="M32 62 C12 60 8 42 11 26 C22 34 28 46 32 62 Z" fill={leftLeaf} />
      <path
        d="M32 62 C52 60 56 42 53 26 C42 34 36 46 32 62 Z"
        fill={rightLeaf}
      />
    </>
  );
}

const CABBAGE_LEAF = "#22c55e";
const CABBAGE_FOLD = "#36d16f";
const CABBAGE_VEIN = "#f0fdf4";

/* What tells cabbages apart, high up, as the boat's side hides the rest. */
function CabbageMarking({
  hasFold = false,
  hasSideRibs = false,
}: {
  hasFold?: boolean;
  hasSideRibs?: boolean;
}) {
  return (
    <>
      {hasFold && (
        <path
          d="M35 6.2 C46 7.4 54.2 15 55 29.5 C45 27.5 36.5 19 35 6.2 Z"
          fill={CABBAGE_FOLD}
        />
      )}
      {hasSideRibs && (
        <path
          d="M4.9 29.6 C6.4 39.4 9.2 46 14.8 51.1 L13.2 52.9 C6.8 47.8 3.9 40.4 4.9 29.6 Z M59.1 29.6 C57.6 39.4 54.8 46 49.2 51.1 L50.8 52.9 C57.2 47.8 60.1 40.4 59.1 29.6 Z"
          fill="var(--coat, #86efac)"
        />
      )}
    </>
  );
}

/* The teeth sit in the dark of the mouth, as white hardly shows on the muzzle. */
const WOLF_MOUTHS = {
  open: (
    <>
      <path
        d="M26 48.5 Q32 51.5 38 48.5 Q37 55 32 55 Q27 55 26 48.5 Z"
        fill={INK}
      />
      <path
        d="M27.8 49.2 L30.4 49.8 Q30.2 52 29 51.8 Q27.9 51.6 27.8 49.2 Z M36.2 49.2 L33.6 49.8 Q33.8 52 35 51.8 Q36.1 51.6 36.2 49.2 Z"
        fill="#fff"
      />
    </>
  ),
  narrow: (
    <>
      <path
        d="M26 48.5 Q32 51.5 38 48.5 Q36.6 52.8 32 52.8 Q27.4 52.8 26 48.5 Z"
        fill={INK}
      />
      <path
        d="M28 49.3 L30.2 49.8 Q30 51.3 29.1 51.2 Q28.2 51 28 49.3 Z M36 49.3 L33.8 49.8 Q34 51.3 34.9 51.2 Q35.8 51 36 49.3 Z"
        fill="#fff"
      />
    </>
  ),
  closed: (
    <path
      d="M26 49.6 Q33 53.6 38.4 47.8"
      fill="none"
      stroke={INK}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  ),
};

/* How far the pupils are from the middle of the eyes. */
const WOLF_GLANCES = { ahead: 0, left: -1.4, right: 1.4 };

/* Short, so that the colour settles before most players tap sail. */
const WOLF_EYE_FADE =
  "transition-[fill] duration-300 motion-reduce:transition-none";

/* What tells wolves apart: the mouth, where they look, and a white blaze. */
function WolfMarking({
  mouth,
  glance,
  hasBlaze = false,
}: {
  mouth: keyof typeof WOLF_MOUTHS;
  glance: keyof typeof WOLF_GLANCES;
  hasBlaze?: boolean;
}) {
  return (
    <>
      {hasBlaze && (
        <path d="M32 25 Q34.8 32 38 39 H26 Q29.2 32 32 25 Z" fill="#e2e8f0" />
      )}
      {WOLF_MOUTHS[mouth]}
      <g data-part="eyes">
        <path
          d="M16.2 26.6 L27.8 29.2 Q27.6 35 22.4 35 Q16.6 34.8 16.2 26.6 Z"
          fill="var(--wolf-eyes, #fde68a)"
          className={WOLF_EYE_FADE}
        />
        <path
          d="M47.8 26.6 L36.2 29.2 Q36.4 35 41.6 35 Q47.4 34.8 47.8 26.6 Z"
          fill="var(--wolf-eyes, #fde68a)"
          className={WOLF_EYE_FADE}
        />
        <circle cx={22.4 + WOLF_GLANCES[glance]} cy="31" r="2.9" fill={INK} />
        <circle cx={41.6 + WOLF_GLANCES[glance]} cy="31" r="2.9" fill={INK} />
      </g>
    </>
  );
}

const FOX_MOUTHS = {
  smile: (
    <path
      d="M27.5 50.7 Q29.8 53.2 32 51 Q34.2 53.2 36.5 50.7 M32 48.5 V51"
      fill="none"
      stroke={INK}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  open: (
    <path
      d="M26.6 49.8 Q32 52 37.4 49.8 Q36.2 54.1 32 54.1 Q27.8 54.1 26.6 49.8 Z"
      fill={INK}
    />
  ),
  crooked: (
    <path
      d="M27.4 51.6 Q32.6 54.2 37 50"
      fill="none"
      stroke={INK}
      strokeWidth="2"
      strokeLinecap="round"
    />
  ),
};

/* What tells foxes apart: the mouth, and a white blaze above the nose. */
function FoxMarking({
  mouth,
  hasBlaze = false,
}: {
  mouth: keyof typeof FOX_MOUTHS;
  hasBlaze?: boolean;
}) {
  return (
    <>
      {hasBlaze && (
        <path
          d="M32 27 Q34.6 34 39.5 41.5 Q36.5 45.5 32 45.5 Q27.5 45.5 24.5 41.5 Q29.4 34 32 27 Z"
          fill="#fff7ed"
        />
      )}
      {FOX_MOUTHS[mouth]}
    </>
  );
}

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

const GOAT_CREAM = "#fdf6e9";
const GOAT_DARK = "#6b3a1e";

/* On the forehead, above the boat's side, so that it tells goats apart there. */
const GOAT_FOREHEADS = {
  blaze: (
    <path
      d="M29 12.3 Q32 11.8 35 12.3 C34.6 22 35 32 37.4 42 H26.6 C29 32 29.4 22 29 12.3 Z"
      fill={GOAT_CREAM}
    />
  ),
  tuft: (
    <>
      <path
        d="M32 23 Q33.6 32 37.4 42 H26.6 Q30.4 32 32 23 Z"
        fill={GOAT_CREAM}
      />
      <path
        d="M23.6 14.4 Q32 8.6 40.4 14.4 Q39.6 20.6 36 19 Q34.8 24.6 31.4 20.4 Q27.6 23.4 27.4 18.8 Q24 19.4 23.6 14.4 Z"
        fill={GOAT_DARK}
      />
    </>
  ),
  patch: (
    <path
      d="M25.6 17.6 Q29 14.6 33.4 16 Q38.6 16 38.8 20.4 Q38.4 24.6 34.2 25.4 Q31.6 28.6 28.8 25.4 Q24 22.6 25.6 17.6 Z"
      fill={GOAT_CREAM}
    />
  ),
};

/* From the nose down. */
const GOAT_MOUTHS = {
  smile: (
    <path d="M32 46 V49.2 M27 49.2 Q29.4 52.6 32 49.6 Q34.6 52.6 37 49.2" />
  ),
  open: (
    <>
      <path d="M32 46 V49" />
      <path
        d="M27 48.6 Q32 50.4 37 48.6 Q36.4 54.4 32 54.4 Q27.6 54.4 27 48.6 Z"
        fill={INK}
        stroke="none"
      />
      <path
        d="M29.4 53.4 Q30 51.8 32 51.8 Q34 51.8 34.6 53.4 Q33.6 54.4 32 54.4 Q30.4 54.4 29.4 53.4 Z"
        fill="#fb7185"
        stroke="none"
      />
    </>
  ),
  crooked: <path d="M32 46 V49.6 M27.4 50.6 Q33 52.6 37.4 47.8" />,
};

/* What tells goats apart: the forehead and the mouth. */
function GoatMarking({
  forehead,
  mouth,
}: {
  forehead: keyof typeof GOAT_FOREHEADS;
  mouth: keyof typeof GOAT_MOUTHS;
}) {
  return (
    <>
      {GOAT_FOREHEADS[forehead]}
      <g
        fill="none"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {GOAT_MOUTHS[mouth]}
      </g>
    </>
  );
}

const GOAT_HORN = (
  <path
    d="M21.6 18 C20.4 12 18.6 7.6 15 3.4 Q14.4 1.4 16.6 1.6 C23.6 2.8 28.6 8 29.6 16 Z"
    fill="#57534e"
  />
);

const GOAT_EAR = (
  <>
    <path
      d="M21.6 18.6 C14 17.6 7.6 22.6 5.4 31 C4 37 4.6 43.4 7.4 47.4 Q8.8 48.8 10.4 47.6 C15.6 43 18.6 34 21.4 25.6 Z"
      fill="#7c3f1d"
    />
    <path
      d="M15.6 24.6 C11.4 27.6 8.8 33 8.8 40.6 C12.4 36.6 14.8 31 15.6 24.6 Z"
      fill="#f0b9a4"
    />
  </>
);

const DOG_MOUTHS = {
  smile: (
    <path
      d="M27 42 Q32 46.5 37 42"
      fill="none"
      stroke={INK}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  ),
  open: (
    <>
      <path
        d="M25.8 41.6 Q32 44.4 38.2 41.6 Q37.4 49 32 49 Q26.6 49 25.8 41.6 Z"
        fill={INK}
      />
      <path
        d="M28.6 47 Q29.4 44.9 32 44.9 Q34.6 44.9 35.4 47 Q34.2 49 32 49 Q29.8 49 28.6 47 Z"
        fill="#fb7185"
      />
    </>
  ),
  crooked: (
    <path
      d="M26.6 43.6 Q33 46.8 38.2 41"
      fill="none"
      stroke={INK}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  ),
};

/*
 * The top of the white, from the left of the muzzle to its right. A leaning one
 * keeps clear of the eyes: touching their white, it makes them bulge.
 */
const DOG_BLAZES = {
  straight: "Q29 21 29 6 H35 Q35 21 40 29",
  left: "Q30.5 21 24.5 7 L30.5 6 Q34 20 40 29",
  right: "Q30 20 33.5 6 L39.5 7 Q33.5 21 40 29",
  short: "Q29.5 24 32 15.5 Q34.5 24 40 29",
};

/* How far the pupils are from the middle of the eyes: white shows all around. */
const DOG_GLANCES = { ahead: 0, left: -0.6, right: 0.6 };

/* What tells dogs apart: the mouth, the blaze, where they look, and tan spots. */
function DogMarking({
  mouth,
  blaze,
  glance,
  tan,
}: {
  mouth: keyof typeof DOG_MOUTHS;
  blaze: keyof typeof DOG_BLAZES;
  glance: keyof typeof DOG_GLANCES;
  tan?: "brows" | "cheeks";
}) {
  return (
    <>
      {tan === "cheeks" && (
        <path
          d="M24 31.5 Q14.5 31.5 13 39 Q17 42 22 43 Z M40 31.5 Q49.5 31.5 51 39 Q47 42 42 43 Z"
          fill="#d08a45"
        />
      )}
      <path
        d={`M24 29 ${DOG_BLAZES[blaze]} Q46 36 43 43 Q39 51 32 51 Q25 51 21 43 Q18 36 24 29 Z`}
        fill="#f8fafc"
      />
      {tan === "brows" && (
        <g fill="#d08a45">
          <ellipse
            cx="20.5"
            cy="16"
            rx="4"
            ry="2.4"
            transform="rotate(-18 20.5 16)"
          />
          <ellipse
            cx="43.5"
            cy="16"
            rx="4"
            ry="2.4"
            transform="rotate(18 43.5 16)"
          />
        </g>
      )}
      <g data-part="eyes">
        <circle cx="21.1" cy="24" r="4.8" fill="#fff" />
        <circle cx="42.9" cy="24" r="4.8" fill="#fff" />
        <circle cx={21.1 + DOG_GLANCES[glance]} cy="24" r="3.2" fill={INK} />
        <circle cx={42.9 + DOG_GLANCES[glance]} cy="24" r="3.2" fill={INK} />
      </g>
      {DOG_MOUTHS[mouth]}
    </>
  );
}

function HenCheeks({ fill }: { fill: string }) {
  return (
    <g fill={fill}>
      <circle cx="16.8" cy="37" r="3.8" />
      <circle cx="47.2" cy="37" r="3.8" />
    </g>
  );
}

const SKUNK_STRIPES = {
  long: "M22.5 22.3 Q27 21.7 31.5 22.3 Q31 34 30 44 H24 Q23 34 22.5 22.3 Z",
  short: "M27 28 Q29.6 36 30 44 H24 Q24.4 36 27 28 Z",
};

const SKUNK_MOUTHS = {
  smile: (
    <path
      d="M22 53 Q27 57 32 53"
      fill="none"
      stroke="#f8fafc"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  ),
  open: (
    <>
      <path
        d="M21.6 52.4 Q27 55 32.4 52.4 Q31.6 58 27 58 Q22.4 58 21.6 52.4 Z"
        fill="#f8fafc"
      />
      <path
        d="M24 56.2 Q27 53.8 30 56.2 Q29 58 27 58 Q25 58 24 56.2 Z"
        fill="#f472b6"
      />
    </>
  ),
  crooked: (
    <path
      d="M21.8 54.6 Q28 57.4 32.6 51.8"
      fill="none"
      stroke="#f8fafc"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  ),
};

/* What makes skunks look different: the stripe, the mouth and a glance aside. */
function SkunkMarking({
  stripe,
  mouth,
  isLookingAside = false,
}: {
  stripe: keyof typeof SKUNK_STRIPES;
  mouth: keyof typeof SKUNK_MOUTHS;
  isLookingAside?: boolean;
}) {
  const glance = isLookingAside ? 0.6 : 0;

  return (
    <>
      <path d={SKUNK_STRIPES[stripe]} fill="#f8fafc" />
      <g data-part="eyes">
        <circle cx="16.5" cy="40" r="4.8" fill="#fff" />
        <circle cx="37.5" cy="40" r="4.8" fill="#fff" />
        <circle cx={16.5 + glance} cy="40" r="3.2" fill={INK} />
        <circle cx={37.5 + glance} cy="40" r="3.2" fill={INK} />
      </g>
      {SKUNK_MOUTHS[mouth]}
    </>
  );
}

const GOOSE_NAPE = (
  <path
    d="M33 5.6 C39.5 7 42.4 12.4 41.5 19 C40.6 25.6 36.6 29.8 35.9 35 C32 31 31.8 24 33.4 18.5 C34.6 14 34.6 9.5 33 5.6 Z"
    fill="#c4ae97"
  />
);

/* Brings the beak and the body too, as the beak is behind the head. */
function GooseMarking({
  isHonking = false,
  children,
}: {
  isHonking?: boolean;
  children?: ReactNode;
}) {
  return (
    <>
      {isHonking ? (
        <>
          <path d="M20 20 L11 24.5 L20 27 Z" fill="#7f1d1d" />
          <path
            d="M19.5 14 C13 13.6 6 15.6 3.8 18.6 C3 21.4 7 22.4 12 21.8 C16 21.4 20 21.6 23 21 Z"
            fill="#fb923c"
          />
          <path
            d="M22 24 C17 24 12 25.6 8.4 27.4 C7 29.6 10 31 14 30.4 C18 29.8 22 28.4 24 25.6 Z"
            fill="#ea7317"
          />
        </>
      ) : (
        <path
          d="M19.5 16.5 C13 17 6 20 4.2 23.6 C3.2 26.6 7 28 12 27.6 C17 27.2 21.5 26 23 23 Z"
          fill="#fb923c"
        />
      )}
      <path
        d="M29.5 5 C38 5 42.5 11 41.5 19 C40.5 26.5 35.5 31 35.8 38 C36 42 39 43.5 43 43 C50 42 56.5 38 61.5 31.5 Q64 30 64 33 C64 51 53 62 35 62 C20 62 10.5 58 11.5 52 C12.2 48.5 16.5 47 18.5 43 C21.5 36.5 17 28 17 18 C17 10.5 22 5 29.5 5 Z"
        fill="var(--coat, #f8fafc)"
      />
      {children}
    </>
  );
}

/* The same feathers in two sizes. The large one ends just above the wing. */
const ROOSTER_NECKS = {
  small:
    "M17 31 Q26 34 35 29 C36.2 32.6 38 35.4 40.5 37.6 L35.5 38 L33 41.5 L28.5 39 L24.5 42 L21 38.8 L16 40 C17 37 17.6 34 17 31 Z",
  large:
    "M17 30.5 Q26 34 35 28.5 C36.6 33.3 39 36.7 42.2 39.3 L36.8 39.8 L34.5 43.8 L29.5 41 L25.2 44.5 L21.5 40.6 L16.2 42 C17.2 38.5 17.8 34.5 17 30.5 Z",
};

function RoosterNeck({
  size,
  fill,
}: {
  size: keyof typeof ROOSTER_NECKS;
  fill: string;
}) {
  return <path d={ROOSTER_NECKS[size]} fill={fill} />;
}

const DONKEY_CREAM = "#f7efe4";
const DONKEY_MANE = "#3f3a3a";
const DONKEY_NOSTRIL = "#8a6555";
const DONKEY_BLAZE = "#cdb9a7";

/* The tuft between the ears, above the boat's side, so that it tells donkeys apart there. */
const DONKEY_TUFTS = {
  short: (
    <path
      d="M24.4 13.4 Q28 6.4 33 8 Q39.4 8.6 39.6 14.6 Q38.4 19.6 35.6 18.4 Q34.6 24.6 31.6 20.2 Q28.4 22.6 28 17.6 Q24.8 18 24.4 13.4 Z"
      fill={DONKEY_MANE}
    />
  ),
  swept: (
    <path
      d="M23.6 14.6 Q26 6.6 33.4 7.6 Q40.4 8.4 40.4 15.4 Q40 20.6 36 23.6 Q36 19.6 32.6 18.4 Q27.2 18.4 23.6 14.6 Z"
      fill={DONKEY_MANE}
    />
  ),
  /* With a beige blaze below it. */
  tiny: (
    <>
      <path
        d="M25 13 Q28.4 7 33 8.2 Q38.8 8.8 39 13.8 Q36.6 16.4 34.4 14.6 Q32 17.6 29.8 14.8 Q27 16.6 25 13 Z"
        fill={DONKEY_MANE}
      />
      <path
        d="M32 19.6 Q34.6 23.8 33.4 33.4 Q32 35.4 30.6 33.4 Q29.4 23.8 32 19.6 Z"
        fill={DONKEY_BLAZE}
      />
    </>
  ),
};

/* Small and low, away from the nostrils: closer or wider, the muzzle is a smiley (0002). */
const DONKEY_MOUTHS = {
  smile: <path d="M27.4 55.6 Q32 58.8 36.6 55.6" />,
  /* Its large front teeth. */
  open: (
    <>
      <path
        d="M26 54 Q32 55.8 38 54 Q37.6 60.6 32 60.6 Q26.4 60.6 26 54 Z"
        fill={INK}
        stroke="none"
      />
      <path
        d="M28.6 54.7 Q32 55.4 35.4 54.7 V56.6 Q32 57.6 28.6 56.6 Z"
        fill="#fff"
        stroke="none"
      />
    </>
  ),
  crooked: <path d="M27.4 57 Q33 58.2 37 54.6" />,
};

/* What tells donkeys apart. It brings the mouth, so it lies on the muzzle. */
function DonkeyMarking({
  tuft,
  mouth,
}: {
  tuft: keyof typeof DONKEY_TUFTS;
  mouth: keyof typeof DONKEY_MOUTHS;
}) {
  return (
    <>
      {DONKEY_TUFTS[tuft]}
      <g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round">
        {DONKEY_MOUTHS[mouth]}
      </g>
    </>
  );
}

/* Short, so that a face settles before most players tap sail. */
const EAR_MOVE =
  "transition-transform duration-300 motion-reduce:transition-none";

/* It turns around its root, a little back while the donkey is with corn. */
const DONKEY_EAR = (
  <g
    className={EAR_MOVE}
    style={{
      transform: "rotate(calc(var(--sly, 0) * -6deg))",
      transformOrigin: "25px 19px",
    }}
  >
    <path
      d="M29 20 C22.6 21 17.4 17.4 15.4 11 C14.4 7.6 15 4 16.6 2.2 Q18 0.8 19.6 2.2 C25 6.6 29.6 12 30.6 18.6 Z"
      fill="var(--coat, #776a62)"
    />
    <path
      d="M26 17.4 C21.8 16.8 18.8 13.4 18 9.4 Q17.6 6.8 18.4 5 C22.4 8.4 25.6 12.6 26 17.4 Z"
      fill="#e9c6b4"
    />
  </g>
);

const RACCOON_DARK = "#2b3038";
const RACCOON_PALE = "#f3f4f6";

/* The dark fur on its forehead, above the boat's side. */
const RACCOON_STRIPES = {
  long: "M29.6 13.8 H34.4 Q34.4 26 33.6 39 H30.4 Q29.6 26 29.6 13.8 Z",
  short: "M28.6 13.8 H35.4 Q34.8 21.6 32 28.6 Q29.2 21.6 28.6 13.8 Z",
  three:
    "M30 13.7 H34 Q33.8 21 32 27.4 Q30.2 21 30 13.7 Z M23.4 15.2 L27 14.2 Q27.6 18 27 21.6 Q24.4 18.8 23.4 15.2 Z M40.6 15.2 L37 14.2 Q36.4 18 37 21.6 Q39.6 18.8 40.6 15.2 Z",
};

const RACCOON_MOUTHS = {
  smile: <path d="M26.6 48.4 Q29.4 51.4 32 48.6 Q34.6 51.4 37.4 48.4" />,
  open: (
    <>
      <path
        d="M26.4 47.8 Q32 50 37.6 47.8 Q36.8 53.6 32 53.6 Q27.2 53.6 26.4 47.8 Z"
        fill={INK}
        stroke="none"
      />
      <path
        d="M29.2 52.6 Q32 50.4 34.8 52.6 Q32 54 29.2 52.6 Z"
        fill="#fb7185"
        stroke="none"
      />
    </>
  ),
  crooked: <path d="M27 50 Q33 52.2 38 47.2" />,
};

/* How far the pupils are from the middle of the eyes. */
const RACCOON_GLANCES = { ahead: 0, left: -1.2, right: 1.2 };

/* What tells raccoons apart. The mask lies on the stripe, and the eyes on the mask. */
function RaccoonMarking({
  stripe,
  mouth,
  glance,
}: {
  stripe: keyof typeof RACCOON_STRIPES;
  mouth: keyof typeof RACCOON_MOUTHS;
  glance: keyof typeof RACCOON_GLANCES;
}) {
  return (
    <>
      <path d={RACCOON_STRIPES[stripe]} fill={RACCOON_DARK} />
      <path
        d="M29.4 25.4 C24 20.6 15.8 22 11.4 29.6 C16 25.6 22.6 25.8 28 31 Z M34.6 25.4 C40 20.6 48.2 22 52.6 29.6 C48 25.6 41.4 25.8 36 31 Z"
        fill={RACCOON_PALE}
      />
      <path
        d="M29 31.4 C24.4 25.8 16.4 25.6 11.6 30 C10 33.6 8 36.6 6.4 38.6 C11 41.8 19 43.2 24.4 40.4 C27.8 38.6 29.6 35.4 29 31.4 Z M35 31.4 C39.6 25.8 47.6 25.6 52.4 30 C54 33.6 56 36.6 57.6 38.6 C53 41.8 45 43.2 39.6 40.4 C36.2 38.6 34.4 35.4 35 31.4 Z"
        fill={RACCOON_DARK}
      />
      <path
        d="M32 37 C36.4 37 39 40.2 43 42.6 C45 47 40.4 55.4 32 55.4 C23.6 55.4 19 47 21 42.6 C25 40.2 27.6 37 32 37 Z"
        fill={RACCOON_PALE}
      />
      <g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round">
        {RACCOON_MOUTHS[mouth]}
      </g>
      <g data-part="eyes">
        <circle cx="21.4" cy="33.6" r="4.6" fill="#fff" />
        <circle cx="42.6" cy="33.6" r="4.6" fill="#fff" />
        <circle
          cx={21.4 + RACCOON_GLANCES[glance]}
          cy="33.6"
          r="3"
          fill={INK}
        />
        <circle
          cx={42.6 + RACCOON_GLANCES[glance]}
          cy="33.6"
          r="3"
          fill={INK}
        />
        {/* Over the usual eyes: a fade works everywhere, moving a lid may not. */}
        <g
          className="transition-opacity duration-300 motion-reduce:transition-none"
          style={{ opacity: "var(--sly, 0)" }}
        >
          <circle cx="21.4" cy="33.6" r="4.9" fill="#fff" />
          <circle cx="42.6" cy="33.6" r="4.9" fill="#fff" />
          <circle
            cx={21.4 + RACCOON_GLANCES[glance]}
            cy="34.1"
            r="2.8"
            fill={INK}
          />
          <circle
            cx={42.6 + RACCOON_GLANCES[glance]}
            cy="34.1"
            r="2.8"
            fill={INK}
          />
          <path
            d="M17.14 30.62 A5.2 5.2 0 0 1 26.52 32.68 Z M37.48 32.68 A5.2 5.2 0 0 1 46.86 30.62 Z"
            fill={RACCOON_DARK}
          />
        </g>
      </g>
    </>
  );
}

/* It turns around its root, a little back while the raccoon is sly. */
const RACCOON_EAR = (
  <g
    className={EAR_MOVE}
    style={{
      transform:
        "translate(calc(var(--sly, 0) * 0.7px), calc(var(--sly, 0) * 1.3px)) rotate(calc(var(--sly, 0) * -6deg))",
      transformOrigin: "20px 21px",
    }}
  >
    <path
      d="M13 25 C8.6 18.4 8 10.4 10.4 7 Q12 4.8 15 5.8 C20.4 7.6 25 12 27 17.6 Z"
      fill={RACCOON_DARK}
    />
    <path
      d="M14.6 22 C12 17 11.6 12.6 12.8 10.4 Q13.8 9 15.8 10 C19 11.6 21.8 14.4 23.2 17.8 Z"
      fill="#c9ccd3"
    />
  </g>
);

/* The top half of the chick's egg, with a zigzag edge. */
const EGGSHELL =
  "M11 26 C13 11 22 4 32 4 C42 4 51 11 53 26 L46 20 L39 27 L32 20 L25 27 L18 20 Z";

/*
 * The owl and the lion change their face, the sparrow leaves its disc, and the
 * other two are wider than the rest.
 */
type OwnKind = Exclude<
  ItemKind,
  "cow" | "elephant" | "owl" | "lion" | "sparrow"
>;

/*
 * A cat in the rain (0007): half-shut eyes under straight brows. They slant only
 * a little: steeper ones look angry.
 */
const GRUMPY_EYES = (
  <g data-testid="rain-look">
    <g data-part="eyes" fill={INK}>
      <path d="M24.92 31.69 A3.2 3.2 0 1 1 19.62 30.85 Z" />
      <path d="M39.08 31.69 A3.2 3.2 0 1 0 44.38 30.85 Z" />
    </g>
    <path
      d="M18 30.6 L27.5 32.1 M46 30.6 L36.5 32.1"
      stroke={INK}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </g>
);

/*
 * The rest, in the same style and to the same contrast rule (see AnimalFace).
 * None of these animals is in ANIMALS, the faces players pick from (0002).
 * Pointed ears are part of the head's outline: as shapes of their own they look
 * stuck on.
 *
 * `markings` tell two of a kind apart (0002). The first is the usual one, and
 * there are at least as many as a level has of the kind. `drawing` puts one between the
 * coat and the face; only the cat minds the weather.
 */
const PICTURES: Record<
  OwnKind,
  {
    backdrop: string;
    isLifeless?: boolean;
    markings: readonly ReactNode[];
    drawing: (marking: ReactNode, outfit: Outfit) => ReactNode;
  }
> = {
  /*
   * The fur has no contrast to spare for more colours. The two white triangles are the most alike, so they aren't neighbours: two cats
   * never get both.
   */
  cat: {
    backdrop: "#e0e7ff",
    markings: [
      <path
        key="stripes"
        d="M30.2 17.5 H33.8 Q33.4 23.5 32 28 Q30.6 23.5 30.2 17.5 Z M25.5 18 L28.4 17.6 Q28.5 22 27.5 26 Q26 22.5 25.5 18 Z M38.5 18 L35.6 17.6 Q35.5 22 36.5 26 Q38 22.5 38.5 18 Z"
        fill="#4b5563"
      />,
      <path
        key="nose"
        d="M32 28.5 Q34.8 35 39.5 42 H24.5 Q29.2 35 32 28.5 Z"
        fill="#f3f4f6"
      />,
      <path
        key="patch"
        d="M36.4 24.2 Q43 22 49.5 27.2 Q53 32 50.4 37.7 Q45.6 42 39.9 39 Q34.2 32.9 36.4 24.2 Z"
        fill="#f0d5b5"
      />,
      <path
        key="forehead"
        d="M27 20.9 Q32 20.2 37 20.9 Q35.4 28 32 33.5 Q28.6 28 27 20.9 Z"
        fill="#f3f4f6"
      />,
    ],
    drawing: (marking, outfit) => (
      <>
        <path
          d="M32 17.5 Q35.5 17.5 38.5 18 C42 12.5 46 9 50.2 6.8 Q53 5.6 53.6 8.6 C54.8 15 54.4 21 54.6 25 C54.8 29 57.5 33 56.6 39 C54.5 51 44 57 32 57 C20 57 9.5 51 7.4 39 C6.5 33 9.2 29 9.4 25 C9.6 21 9.2 15 10.4 8.6 Q11 5.6 13.8 6.8 C18 9 22 12.5 25.5 18 Q28.5 17.5 32 17.5 Z"
          fill="var(--coat, #6b7280)"
        />
        <path
          d="M13.6 12 Q18.5 15 21.5 20 Q16 21.5 12.9 25.5 Q12.4 18 13.6 12 Z"
          fill="#f9a8d4"
        />
        <path
          d="M50.4 12 Q45.5 15 42.5 20 Q48 21.5 51.1 25.5 Q51.6 18 50.4 12 Z"
          fill="#f9a8d4"
        />
        {marking}
        <path
          d="M32 40 C36 38 44 41 43 47 C42 52 36 53.5 32 53.5 C28 53.5 22 52 21 47 C20 41 28 38 32 40 Z"
          fill="#f3f4f6"
        />
        {outfit === "rain" ? GRUMPY_EYES : <Eyes y={33} gap={20} />}
        <path
          d="M29.2 41 H34.8 Q36.4 41 35.4 42.4 L33 45 Q32 46 31 45 L28.6 42.4 Q27.6 41 29.2 41 Z"
          fill="#db2777"
        />
        <g fill="none" stroke={INK} strokeLinecap="round">
          <path
            d="M27 47.5 Q29.5 50.5 32 47.8 Q34.5 50.5 37 47.5 M32 45 V47.8"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M17 43.5 Q10 41 3 42 M17.5 47.5 Q11 47.5 5 50 M47 43.5 Q54 41 61 42 M46.5 47.5 Q53 47.5 59 50"
            strokeWidth="1.6"
          />
        </g>
      </>
    ),
  },
  /*
   * Sly amber eyes, pointed cheeks and a narrow muzzle tell it from the dog.
   * The eyelids slant only a little: steeper ones look angry (0002).
   * The marking brings the mouth and the eyes, so it lies on the muzzle. Two
   * wolves get neighbours in the list, which differ in all three.
   */
  wolf: {
    backdrop: "#e2e8f0",
    markings: [
      <WolfMarking key="1" mouth="open" glance="ahead" />,
      <WolfMarking key="2" mouth="narrow" glance="left" hasBlaze />,
      <WolfMarking key="3" mouth="closed" glance="right" />,
      <WolfMarking key="4" mouth="open" glance="ahead" hasBlaze />,
      <WolfMarking key="5" mouth="narrow" glance="right" />,
      <WolfMarking key="6" mouth="closed" glance="left" hasBlaze />,
    ],
    drawing: (marking) => (
      <>
        <path
          d="M32 15 Q36 15 39 16.5 C42 9.5 46 4 50.2 1 Q52.7 -0.3 53.2 2.8 C54.4 11 54.2 18 53.4 23 L62 38 L54.5 39 L55.5 47 L47.5 47 C44.5 52 40 57 36.5 61 Q32 64.5 27.5 61 C24 57 19.5 52 16.5 47 L8.5 47 L9.5 39 L2 38 L10.6 23 C9.8 18 9.6 11 10.8 2.8 Q11.3 -0.3 13.8 1 C18 4 22 9.5 25 16.5 Q28 15 32 15 Z"
          fill="var(--coat, #475569)"
        />
        <path
          d="M14.4 7.5 Q19 11.5 22 18.5 Q16.5 20 13.8 23.5 Q13 15 14.4 7.5 Z"
          fill="#94a3b8"
        />
        <path
          d="M49.6 7.5 Q45 11.5 42 18.5 Q47.5 20 50.2 23.5 Q51 15 49.6 7.5 Z"
          fill="#94a3b8"
        />
        <path
          d="M32 35.5 C37 35.5 41 39 42.5 45 C43 51 37 60.5 32 60.5 C27 60.5 21 51 21.5 45 C23 39 27 35.5 32 35.5 Z"
          fill="#e2e8f0"
        />
        {marking}
        <ellipse cx="32" cy="41.5" rx="4.8" ry="3.5" fill={INK} />
      </>
    ),
  },
  /* The marking brings the mouth, so it lies on the white cheeks. */
  fox: {
    backdrop: "#ffedd5",
    markings: [
      <FoxMarking key="1" mouth="smile" />,
      <FoxMarking key="2" mouth="open" hasBlaze />,
      <FoxMarking key="3" mouth="crooked" />,
      <FoxMarking key="4" mouth="smile" hasBlaze />,
      <FoxMarking key="5" mouth="open" />,
      <FoxMarking key="6" mouth="crooked" hasBlaze />,
    ],
    drawing: (marking) => (
      <>
        <path
          d="M32 18 Q36 18 39.5 19.5 C43 13 47.5 8.5 51.8 5.8 Q54.6 4.4 55 7.6 C56 14 55.8 21 54.8 26 C56 30 58.5 33.5 61 37 C55 46 45 54 36 58 Q32 59.6 28 58 C19 54 9 46 3 37 C5.5 33.5 8 30 9.2 26 C8.2 21 8 14 9 7.6 Q9.4 4.4 12.2 5.8 C16.5 8.5 21 13 24.5 19.5 Q28 18 32 18 Z"
          fill="var(--coat, #ea580c)"
        />
        <path
          d="M12.6 11.5 Q18 15.5 21 21.5 Q15.5 23 12.4 26.5 Q11.4 18 12.6 11.5 Z"
          fill="#7c2d12"
        />
        <path
          d="M51.4 11.5 Q46 15.5 43 21.5 Q48.5 23 51.6 26.5 Q52.6 18 51.4 11.5 Z"
          fill="#7c2d12"
        />
        {/* Stops short of the head's edge: white on the pale disc has no contrast. */}
        <path
          d="M55.5 38.5 C49 36.5 43 37.5 39.5 41.5 Q36.5 45 32 45 Q27.5 45 24.5 41.5 C21 37.5 15 36.5 8.5 38.5 C13.5 45 21.5 51.6 29 55.2 Q32 56.4 35 55.2 C42.5 51.6 50.5 45 55.5 38.5 Z"
          fill="#fff7ed"
        />
        {marking}
        <Eyes y={32} gap={20} />
        <ellipse cx="32" cy="45.5" rx="4.2" ry="3.3" fill={INK} />
      </>
    ),
  },
  /* A thief's mask. Dark eyes would vanish on it, so there is white around them. */
  raccoon: {
    backdrop: "#ccfbf1",
    markings: [
      <RaccoonMarking key="1" stripe="long" mouth="smile" glance="ahead" />,
      <RaccoonMarking key="2" stripe="short" mouth="open" glance="left" />,
      <RaccoonMarking key="3" stripe="three" mouth="crooked" glance="right" />,
    ],
    drawing: (marking) => (
      <>
        {RACCOON_EAR}
        <g transform="matrix(-1 0 0 1 64 0)">{RACCOON_EAR}</g>
        <path
          d="M32 13.6 C43 13.6 51.4 19.4 54 28 C55.4 32.4 58 35.4 60.4 38.4 C55.4 41.4 53.4 45.6 49.4 49.4 C44.4 54.4 38.6 58.4 32 58.4 C25.4 58.4 19.6 54.4 14.6 49.4 C10.6 45.6 8.6 41.4 3.6 38.4 C6 35.4 8.6 32.4 10 28 C12.6 19.4 21 13.6 32 13.6 Z"
          fill="var(--coat, #7b828e)"
        />
        {marking}
        <ellipse cx="32" cy="42.8" rx="4.2" ry="3.1" fill={INK} />
      </>
    ),
  },
  /* Two sheep get neighbours in the list, which differ in fringe and mouth. */
  sheep: {
    backdrop: "#0f766e",
    markings: [
      <SheepMarking key="1" fringe="curls" mouth="small" />,
      <SheepMarking key="2" fringe="parted" mouth="open" isBrown />,
      <SheepMarking key="3" fringe="curls" mouth="small" isBrown />,
      <SheepMarking key="4" fringe="swept" mouth="smile" hasRosyCheeks />,
    ],
    drawing: (marking) => (
      <>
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
      </>
    ),
  },
  /*
   * Brown with hanging ears, so nobody takes it for the sheep. Its horns are
   * short: long ringed ones make it a gazelle, and curled ones a ram.
   */
  goat: {
    backdrop: "#dcfce7",
    markings: [
      <GoatMarking key="1" forehead="blaze" mouth="smile" />,
      <GoatMarking key="2" forehead="tuft" mouth="open" />,
      <GoatMarking key="3" forehead="patch" mouth="crooked" />,
    ],
    drawing: (marking) => (
      <>
        {GOAT_HORN}
        <g transform="matrix(-1 0 0 1 64 0)">{GOAT_HORN}</g>
        <path
          d="M24 50 H40 C40.5 57 36.5 61.5 33 65.6 Q32 66.6 31 65.6 C27.5 61.5 23.5 57 24 50 Z"
          fill={GOAT_DARK}
        />
        <path
          d="M32 12 C42.5 12 48 18.5 47.4 28 C46.8 36.5 43 41.5 42 48 C41 54.5 37 57 32 57 C27 57 23 54.5 22 48 C21 41.5 17.2 36.5 16.6 28 C16 18.5 21.5 12 32 12 Z"
          fill="var(--coat, #b4602f)"
        />
        {GOAT_EAR}
        <g transform="matrix(-1 0 0 1 64 0)">{GOAT_EAR}</g>
        <path
          d="M22 47 C23 41 27 39 32 39 C37 39 41 41 42 47 C41.6 54 37 57 32 57 C27 57 22.4 54 22 47 Z"
          fill={GOAT_CREAM}
        />
        {marking}
        <Eyes y={30} gap={18} />
        <ellipse cx="32" cy="44" rx="4.4" ry="3" fill={INK} />
      </>
    ),
  },
  /* Long ears, a pale muzzle and pale rings around the eyes tell it from the goat. */
  donkey: {
    backdrop: "#bae6fd",
    markings: [
      <DonkeyMarking key="1" tuft="short" mouth="smile" />,
      <DonkeyMarking key="2" tuft="swept" mouth="open" />,
      <DonkeyMarking key="3" tuft="tiny" mouth="crooked" />,
    ],
    drawing: (marking) => (
      <>
        {DONKEY_EAR}
        <g transform="matrix(-1 0 0 1 64 0)">{DONKEY_EAR}</g>
        <path
          d="M32 13.5 C41 13.5 47.4 19.6 48 28 C48.3 33 46.4 38 46.6 43.5 C47.4 54 41 62.5 32 62.5 C23 62.5 16.6 54 17.4 43.5 C17.6 38 15.7 33 16 28 C16.6 19.6 23 13.5 32 13.5 Z"
          fill="var(--coat, #776a62)"
        />
        <path
          d="M22.8 23.6 C27 23.6 29 27 28.6 30.8 C28.2 34.8 25.8 36.8 22.6 36.6 C19 36.4 17 33.6 17.2 30 C17.4 26 19.6 23.6 22.8 23.6 Z M41.2 23.6 C37 23.6 35 27 35.4 30.8 C35.8 34.8 38.2 36.8 41.4 36.6 C45 36.4 47 33.6 46.8 30 C46.6 26 44.4 23.6 41.2 23.6 Z"
          fill="#e3d3c3"
        />
        <path
          d="M32 40 C40 40 46.6 43 47 49.5 C47.2 57.5 40.6 62.8 32 62.8 C23.4 62.8 16.8 57.5 17 49.5 C17.4 43 24 40 32 40 Z"
          fill={DONKEY_CREAM}
        />
        <g fill={DONKEY_NOSTRIL}>
          <ellipse
            cx="23.6"
            cy="46.2"
            rx="1.8"
            ry="2.9"
            transform="rotate(28 23.6 46.2)"
          />
          <ellipse
            cx="40.4"
            cy="46.2"
            rx="1.8"
            ry="2.9"
            transform="rotate(-28 40.4 46.2)"
          />
        </g>
        {marking}
        <Eyes y={30} gap={18.8} />
      </>
    ),
  },
  /*
   * A border collie at work, not the players' pet dog: it guards the sheep. The
   * tag on its collar is the green shield of the rule strip. Folded ears and
   * the white blaze tell it from the wolf, so every look has them. Two dogs get
   * neighbours in the list, which differ in the mouth and in the tan spots.
   */
  dog: {
    backdrop: "#fef3c7",
    markings: [
      <DogMarking key="1" mouth="smile" blaze="straight" glance="ahead" />,
      <DogMarking
        key="2"
        mouth="open"
        blaze="short"
        glance="ahead"
        tan="brows"
      />,
      <DogMarking key="3" mouth="crooked" blaze="left" glance="right" />,
      <DogMarking
        key="4"
        mouth="smile"
        blaze="short"
        glance="left"
        tan="cheeks"
      />,
      <DogMarking key="5" mouth="open" blaze="right" glance="ahead" />,
      <DogMarking
        key="6"
        mouth="crooked"
        blaze="straight"
        glance="left"
        tan="brows"
      />,
    ],
    drawing: (marking) => (
      <>
        <path d="M17 39 H47 L52 57 Q32 69 12 57 Z" fill="#f8fafc" />
        <path
          d="M14.5 48 Q32 60 49.5 48 L51.5 55 Q32 67 12.5 55 Z"
          fill="#dc2626"
        />
        <path d="M9 25 L13 2 L31 9 Z" fill={`var(--coat, ${INK})`} />
        <path d="M55 25 L51 2 L33 9 Z" fill={`var(--coat, ${INK})`} />
        <path d="M13 2 L24 6 Q17 12 5 16 Q6 7 13 2 Z" fill="#64748b" />
        <path d="M51 2 L40 6 Q47 12 59 16 Q58 7 51 2 Z" fill="#64748b" />
        <path
          d="M32 6 Q50 6 54 22 L60 35 L53 36 L54 43 L46 43 Q40 51 32 51 Q24 51 18 43 L10 43 L11 36 L4 35 L10 22 Q14 6 32 6 Z"
          fill={`var(--coat, ${INK})`}
        />
        {marking}
        <ellipse cx="32" cy="35.5" rx="5" ry="3.6" fill={INK} />
        <path
          d="M32 50 L40.5 53 V58 Q39.5 64.5 32 67.5 Q24.5 64.5 23.5 58 V53 Z"
          fill="#fff"
        />
        <path
          d="M32 52.3 L38.4 54.5 V58 Q37.6 62.8 32 65.2 Q26.4 62.8 25.6 58 V54.5 Z"
          fill="#047857"
        />
      </>
    ),
  },
  hen: {
    backdrop: "#0369a1",
    markings: [
      null,
      <HenCheeks key="pink" fill="#fda4af" />,
      <HenCheeks key="purple" fill="#e0a3e8" />,
    ],
    drawing: (marking) => (
      <>
        <g fill="#ef4444">
          <circle cx="23" cy="11" r="6" />
          <circle cx="32" cy="8" r="7" />
          <circle cx="41" cy="11" r="6" />
        </g>
        <path
          d="M32 10 C47 10 52 24 54 38 C56 52 46 59 32 59 C18 59 8 52 10 38 C12 24 17 10 32 10 Z"
          fill="var(--coat, #f8fafc)"
        />
        {marking}
        <Eyes y={28} gap={20} />
        <path
          d="M32 32 C36 32 39.5 33.4 40.6 35 Q41.6 36.6 40.2 38.2 L34.2 44.4 Q32 46.4 29.8 44.4 L23.8 38.2 Q22.4 36.6 23.4 35 C24.5 33.4 28 32 32 32 Z"
          fill="#ea580c"
        />
      </>
    ),
  },
  /*
   * Still wearing half its egg, so nobody takes it for a small hen. The shells
   * differ in how they broke: paint on them looks like an Easter egg (0002).
   */
  chick: {
    backdrop: "#6d28d9",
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
    drawing: (marking) => (
      <>
        <g fill="#fbbf24">
          <ellipse cx="9" cy="43" rx="6" ry="9" transform="rotate(28 9 43)" />
          <ellipse
            cx="55"
            cy="43"
            rx="6"
            ry="9"
            transform="rotate(-28 55 43)"
          />
        </g>
        <circle cx="32" cy="36" r="23" fill="var(--coat, #fde047)" />
        {marking}
        <Eyes y={35} gap={20} />
        <path
          d="M32 39.2 C35.4 39.2 38.4 40.4 39.3 41.8 Q40.2 43.2 39 44.5 L33.9 49.8 Q32 51.5 30.1 49.8 L25 44.5 Q23.8 43.2 24.7 41.8 C25.6 40.4 28.6 39.2 32 39.2 Z"
          fill="#c2410c"
        />
      </>
    ),
  },
  mouse: {
    backdrop: "#fce7f3",
    markings: [
      null,
      <path
        key="right-patch"
        d="M35 24 Q42 20 46.5 27 Q49.5 34 46.5 41 Q41 45 36.5 41 Q32.5 33 35 24 Z"
        fill="#d9aed2"
      />,
      <path
        key="left-patch"
        d="M29 24 Q22 20 17.5 27 Q14.5 34 17.5 41 Q23 45 27.5 41 Q31.5 33 29 24 Z"
        fill="#d9aed2"
      />,
    ],
    drawing: (marking) => (
      <>
        <circle cx="14" cy="19" r="14" fill="var(--coat, #86608a)" />
        <circle cx="50" cy="19" r="14" fill="var(--coat, #86608a)" />
        <circle cx="14" cy="19" r="8.5" fill="#f9a8d4" />
        <circle cx="50" cy="19" r="8.5" fill="#f9a8d4" />
        <path
          d="M32 17 C48 17 53 32 48 42 C44 51 37 57 32 57 C27 57 20 51 16 42 C11 32 16 17 32 17 Z"
          fill="var(--coat, #86608a)"
        />
        {marking}
        <ellipse cx="32" cy="49" rx="9" ry="7" fill="#fce7f3" />
        <g data-part="eyes">
          <circle cx="24" cy="35" r="4.8" fill="#fff" />
          <circle cx="40" cy="35" r="4.8" fill="#fff" />
          <circle cx="24" cy="35" r="3.2" fill={INK} />
          <circle cx="40" cy="35" r="3.2" fill={INK} />
        </g>
        <circle cx="32" cy="46" r="3.5" fill="#db2777" />
      </>
    ),
  },
  corn: {
    backdrop: "#14532d",
    markings: [
      <CornMarking key="1" kernels="even" />,
      <CornMarking key="2" kernels="mixed" />,
      <CornMarking key="3" kernels="staggered" rightLeaf="#1bb052" />,
      <CornMarking
        key="4"
        kernels="small"
        leftLeaf="#34cc6c"
        rightLeaf="#1bb052"
      />,
    ],
    drawing: (marking) => (
      /* A bit smaller than drawn, or it looks large beside the animals. */
      <g transform="translate(32 32) scale(0.9) translate(-32 -32)">
        <path
          d="M32 2 C44 8 46 26 44 42 C42 52 37 57 32 57 C27 57 22 52 20 42 C18 26 20 8 32 2 Z"
          fill="var(--coat, #facc15)"
        />
        {marking}
      </g>
    ),
  },
  /* On plum, as its greens would vanish on the corn's disc. */
  cabbage: {
    backdrop: "#581c87",
    markings: [
      <CabbageMarking key="plain" />,
      <CabbageMarking key="folded" hasFold />,
      <CabbageMarking key="ribbed" hasSideRibs />,
    ],
    drawing: (marking) => (
      /* A bit smaller than drawn, or it looks large beside the animals. */
      <g transform="translate(32 32) scale(0.9) translate(-32 -32)">
        <path
          d="M33 61 C14 62 1 50 1 33 C1 27 4 24 8 26 C13 28 14 36 20 42 L33 50 Z"
          fill={CABBAGE_LEAF}
        />
        <path
          d="M31 61 C50 62 63 50 63 33 C63 27 60 24 56 26 C51 28 50 36 44 42 L31 50 Z"
          fill={CABBAGE_LEAF}
        />
        <path
          d="M32 58 C17 58 8 45 9 30 C10 14 20 6 32 6 C44 6 54 14 55 30 C56 45 47 58 32 58 Z"
          fill="var(--coat, #86efac)"
        />
        <path
          d="M29.8 58 L31.2 16 Q32 14 32.8 16 L34.2 58 Z"
          fill={CABBAGE_VEIN}
        />
        <path
          d="M31 53.3 C22.7 51.1 15.4 43.3 13.2 33 C16.4 42.7 23.3 48.9 31 50.7 Z M33 53.3 C41.3 51.1 48.6 43.3 50.8 33 C47.6 42.7 40.7 48.9 33 50.7 Z M31.3 42.2 C24.6 40.1 19.5 33.3 17.8 24.2 C20.5 32.7 25.4 37.9 31.3 39.8 Z M32.7 42.2 C39.4 40.1 44.5 33.3 46.2 24.2 C43.5 32.7 38.6 37.9 32.7 39.8 Z M31.6 30.2 C27.5 28 24.5 22.3 23.8 15.2 C25.5 21.7 28.5 26 31.6 27.8 Z M32.4 30.2 C36.5 28 39.5 22.3 40.2 15.2 C38.5 21.7 35.5 26 32.4 27.8 Z"
          fill={CABBAGE_VEIN}
        />
        {marking}
        <path
          d="M33 61 C22 61 13 55 9 46 C17 48 27 51 33 57 Z"
          fill="#1cb255"
        />
        <path
          d="M31 61 C42 61 51 55 55 46 C47 48 37 51 31 57 Z"
          fill="#1cb255"
        />
      </g>
    ),
  },
  cheese: {
    backdrop: "#7c2d12",
    isLifeless: true,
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
    drawing: (marking) => (
      <>
        <path d="M4 34 L44 12 Q58 18 60 34 Z" fill="#fde68a" />
        <path d="M4 34 H60 V52 H4 Z" fill="var(--coat, #fbbf24)" />
        {marking}
      </>
    ),
  },
  /*
   * The raised tail tells it from the dog, who is black and white too. A
   * level never has two (0005): the looks only make games differ.
   */
  skunk: {
    backdrop: "#d9f99d",
    markings: [
      <SkunkMarking key="1" stripe="long" mouth="smile" />,
      <SkunkMarking key="2" stripe="short" mouth="smile" />,
      <SkunkMarking key="3" stripe="long" mouth="open" />,
      <SkunkMarking key="4" stripe="short" mouth="crooked" />,
      <SkunkMarking key="5" stripe="long" mouth="smile" isLookingAside />,
    ],
    drawing: (marking) => (
      <>
        <path
          d="M38 50 C55 48 63 36 60 21 C57 7 42 0 31 5 C24 8 24 16 31 17 C39 18 43 23 41 31 Z"
          fill={`var(--coat, ${INK})`}
        />
        <path
          d="M46 43 C54 38 56 29 53 21 C50 12 41 7 33 9.5 C42 11 48 17 48 26 C48 33 47 38 46 43 Z"
          fill="#f8fafc"
        />
        <circle cx="13" cy="30" r="6.5" fill={`var(--coat, ${INK})`} />
        <circle cx="41" cy="30" r="6.5" fill={`var(--coat, ${INK})`} />
        <path
          d="M27 22 C41 22 48 32 48 42 C48 53 38 60 27 60 C16 60 6 53 6 42 C6 32 13 22 27 22 Z"
          fill={`var(--coat, ${INK})`}
        />
        {marking}
        <ellipse cx="27" cy="47.5" rx="4.6" ry="3.4" fill="#f9a8d4" />
      </>
    ),
  },
  /*
   * From the side, so its long neck shows and nobody takes it for the hen, who
   * is white too. The boat's side hides the wing, not the head.
   */
  goose: {
    backdrop: "#9d174d",
    // In this order two geese differ clearly: neighbours share no feature.
    markings: [
      <GooseMarking key="1" />,
      <GooseMarking key="2">{GOOSE_NAPE}</GooseMarking>,
      <GooseMarking key="3" isHonking />,
      <GooseMarking key="4">
        <path
          d="M41.3 20.2 C37.5 20.6 34 22 30.5 24.6 C34.5 25.4 38 25 40.1 24.2 Z M39.5 26 C36 26.2 32 27.6 28.5 30.2 C32.5 31 36 30.6 37.9 29.4 Z M37.4 30.8 C34 31.2 30.5 32.6 27 35.2 C31 36 34 35.8 36 34.6 Z"
          fill="#c4ae97"
        />
      </GooseMarking>,
      <GooseMarking key="5">
        <ellipse cx="29.5" cy="24" rx="4" ry="3.1" fill="#fda4af" />
      </GooseMarking>,
      <GooseMarking key="6" isHonking>
        {GOOSE_NAPE}
      </GooseMarking>,
    ],
    drawing: (marking) => (
      <>
        {marking}
        <path
          d="M33 50 C41 47.5 50 46.5 58.5 41.5 C57 53 47 59 35.5 56.5 Q30.5 53 33 50 Z"
          fill="#cbb79f"
        />
        <g data-part="eyes">
          <circle cx="27" cy="16" r="3.2" fill={INK} />
        </g>
      </>
    ),
  },
  /*
   * From the side too, for the tall comb and the tail that tell it from the
   * hen. The marking is on the neck, above the boat's side.
   */
  rooster: {
    backdrop: "#e0f2fe",
    // In this order two roosters differ clearly: a neck, then a small mark.
    markings: [
      // The plain one: with no feathers at all, its head ran into its body.
      <RoosterNeck key="1" size="small" fill="#d97706" />,
      <RoosterNeck key="2" size="large" fill="#fcd34d" />,
      <path
        key="3"
        d="M26.4 27 C29.6 26 32 28 31.2 31.2 C30.4 34 27 34.4 25.6 32 C24.6 30 24.8 27.6 26.4 27 Z"
        fill="#fef3c7"
      />,
      <RoosterNeck key="4" size="large" fill="#fb923c" />,
      <ellipse key="5" cx="28.6" cy="29" rx="3.8" ry="2.9" fill="#fda4af" />,
      <RoosterNeck key="6" size="large" fill="#dcb083" />,
    ],
    drawing: (marking) => (
      <>
        <path
          d="M40 45 C40 30 44 14 54 11 C60 10 62 15 60 20 C64 24 64 31 61 34 C63 39 60 46 54 50 Z"
          fill="#0f766e"
        />
        <path
          d="M43 46 C45 35 49 27 58 24 C60 28 57 32 54 34 C56 38 53 44 50 48 Z"
          fill="#134e4a"
        />
        <path
          d="M15 14 C12 9 14 5 18 7 C18 1 24 0 26 5 C29 1 35 3 33 8 C38 7 39 12 36 16 L33 20 H17 Z"
          fill="#dc2626"
        />
        <path
          d="M14.5 19.5 C9 20.5 4.5 23.4 3.6 26 C3.4 28 6.5 28.8 10 28.6 C13 28.4 16 27.6 17.5 26 Z"
          fill="#a16207"
        />
        <path
          d="M25.5 11 C33 11 37 16.5 36.5 23 C36 31 41 37 50 39 C54 40 55 44 53 49 C49.5 57 42 61.5 32 61.5 C20 61.5 11.5 56 12.5 46 C13 40.5 17 36 16 30 C15 26 14 24 14 21 C14 15 18.5 11 25.5 11 Z"
          fill="var(--coat, #b45309)"
        />
        {marking}
        <path
          d="M13 28 C17.5 27 20 30 19 34.5 C18 39 13 39.5 11.5 36 C10.4 33.4 11 30 13 28 Z"
          fill="#dc2626"
        />
        <path
          d="M28 47 C34 44 42 44 49 43 C47 52 40 57 32.5 55 Q27 52 28 47 Z"
          fill="#7c2d12"
        />
        <g data-part="eyes">
          <circle cx="24.5" cy="20.5" r="4.8" fill="#fff" />
          <circle cx="24.5" cy="20.5" r="3.2" fill={INK} />
        </g>
      </>
    ),
  },
};

const COW_PATCHES = [
  <g key="usual" fill={`var(--coat, ${INK})`}>
    <path d="M31 16 H50 Q52 29 41 30 Q30 29 31 16 Z" />
    <path d="M56 47 Q55 35 65 35 Q74 36 73 47 Z" />
  </g>,
  <g key="other" fill={`var(--coat, ${INK})`}>
    <path d="M47 16 H70 Q72 32 59 33 Q46 32 47 16 Z" />
    <path d="M33 47 Q32 36 41 35.5 Q50 36 49 47 Z" />
    <circle cx="28" cy="27" r="5" />
  </g>,
];

const WINTER_WHITE = "#f8fafc";

type Beanie = { wool: string; ribs: string };

/* Navy is the elephant's and teal the captain's. Each is ≥ 3:1 on the disc. */
const COW_BEANIES: readonly Beanie[] = [
  { wool: "#38bdf8", ribs: "#bae6fd" },
  { wool: "#fb923c", ribs: "#fed7aa" },
  { wool: "#f68bc4", ribs: "#fce7f3" },
];

/* Every marking with every beanie: counting on goes through them all. */
export const SNOWY_COW_COUNT = COW_PATCHES.length * COW_BEANIES.length;

/* Between the horns. The pompom reaches a little above the disc. */
const drawCowBeanie = ({ wool, ribs }: Beanie) => (
  <g data-testid="winter-look">
    <path
      d="M83.5 14 C83.5 5 89 1.5 96 1.5 C103 1.5 108.5 5 108.5 14 Z"
      fill={wool}
    />
    <path
      d="M91 4 V10 M96 3.5 V10 M101 4 V10"
      stroke={ribs}
      strokeWidth="1.7"
      strokeLinecap="round"
    />
    <rect
      x="81.5"
      y="11"
      width="29"
      height="6.2"
      rx="3.1"
      fill={WINTER_WHITE}
    />
    {/* Its shadow, as the face is white too. */}
    <path d="M83 17 H109" stroke="#cbd5e1" />
    <circle cx="96" cy="0.5" r="4.2" fill={WINTER_WHITE} />
  </g>
);

type RainHat = { cloth: string; seams: string };

/* Yellow like the captain's, or beige. */
const COW_RAIN_HATS: readonly RainHat[] = [
  { cloth: "#facc15", seams: "#ca8a04" },
  { cloth: "#e3cba4", seams: "#a07d4b" },
];

/* Every marking with every rain hat: counting on goes through them all. */
export const RAINY_COW_COUNT = COW_PATCHES.length * COW_RAIN_HATS.length;

/* A fisherman's hat, with a wide brim. */
const drawCowRainHat = ({ cloth, seams }: RainHat) => (
  <g data-testid="rain-look" fill={cloth}>
    <path d="M83.5 13.5 C83.5 4.5 89 2.5 96 2.5 C103 2.5 108.5 4.5 108.5 13.5 Z" />
    <path d="M77 17 Q82 10.5 96 10.5 Q110 10.5 115 17 Q105 15.2 96 15.2 Q87 15.2 77 17 Z" />
    <path
      d="M96 3 V11.5 M89.5 4.5 Q88.5 7.5 88.5 11.5 M102.5 4.5 Q103.5 7.5 103.5 11.5 M84 11.8 Q96 9.5 108 11.8"
      fill="none"
      stroke={seams}
      strokeWidth="1.3"
    />
  </g>
);

function cowHatFor(outfit: Outfit, marking: number): ReactNode {
  if (outfit === "rain") {
    // As many hats as markings: with a plain `%`, each marking would keep one hat.
    const round = Math.floor(marking / COW_PATCHES.length);

    return drawCowRainHat(COW_RAIN_HATS[round % COW_RAIN_HATS.length]);
  }
  if (outfit === "snow")
    return drawCowBeanie(COW_BEANIES[marking % COW_BEANIES.length]);

  return null;
}

/* Her white, 4% darker. */
const COW_FAR_LEG = "#eef0f2";

/*
 * Twice as wide as the others: a cow takes two seats, and looks it. Under a hat
 * for rain or snow (0007) its horns stick out at the sides.
 */
function Cow({
  marking,
  hat,
  ...props
}: SVGProps<SVGSVGElement> & { marking: ReactNode; hat: ReactNode }) {
  return (
    <svg
      viewBox="0 0 128 64"
      aria-hidden
      overflow={hat ? "visible" : undefined}
      {...props}
    >
      <rect data-part="disc" width="128" height="64" rx="32" fill="#3f6212" />
      <path
        data-part="tail"
        d="M20 25 Q13 34 17 46"
        fill="none"
        stroke="#f8fafc"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g fill="#f8fafc">
        <rect x="26" y="38" width="8" height="19" rx="3" />
        <rect x="38" y="38" width="8" height="17" rx="3" fill={COW_FAR_LEG} />
        <rect x="65" y="38" width="8" height="17" rx="3" fill={COW_FAR_LEG} />
        <rect x="77" y="38" width="8" height="19" rx="3" />
        <rect x="19" y="16" width="68" height="31" rx="13" />
      </g>
      {marking}
      <g data-part="head">
        <path
          d={
            hat
              ? "M84.5 10 Q79.5 7 82 2.5 M107.5 10 Q112.5 7 110 2.5"
              : "M85 14 Q82 6 88 6 M107 14 Q110 6 104 6"
          }
          fill="none"
          stroke="#fde68a"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <ellipse cx="79" cy="20" rx="6" ry="3.6" fill={`var(--coat, ${INK})`} />
        <ellipse
          cx="113"
          cy="20"
          rx="6"
          ry="3.6"
          fill={`var(--coat, ${INK})`}
        />
        <rect x="82" y="11" width="28" height="36" rx="13" fill="#f8fafc" />
        <path
          d="M96 11 H97 Q110 11 110 24 V32 Q97 35 96 24 Z"
          fill={`var(--coat, ${INK})`}
        />
        <g data-part="eyes">
          {/* Only the eye on the patch: white wouldn't show on the white face. */}
          <circle cx="103" cy="25" r="4.6" fill="#fff" />
          <circle cx="89" cy="25" r="3.2" fill={INK} />
          <circle cx="103" cy="25" r="3.2" fill={INK} />
        </g>
        <ellipse cx="96" cy="41" rx="14" ry="8.5" fill="#f9a8d4" />
        <circle cx="91" cy="41" r="2" fill={INK} />
        <circle cx="101" cy="41" r="2" fill={INK} />
        {hat}
      </g>
    </svg>
  );
}

const ELEPHANT_EARS = {
  big: {
    edge: "M88 11 C78 4 60 9 59 25 C58 39 68 46 77 41 C86 36 94 19 88 11 Z",
    inside:
      "M84 15 C77 10 65 14 64.5 26 C64 35 70 40 76 36 C82 32 87 20 84 15 Z",
  },
  floppy: {
    edge: "M89 12 C80 7 66 10 64 18 C62 25 66 29 66 34 C67 41 74 43 79 37 C85 31 95 20 89 12 Z",
    inside:
      "M85 16 C79 12.5 70 15 69 20 C68 25 71 28 71 33 C72 36.5 75 36.5 77 33 C82 27 88 20 85 16 Z",
  },
};

/* What makes elephants look different: the ear, a tuft of hair and a rosy cheek. */
function ElephantMarking({
  ear = "big",
  earFill = "#f9a8d4",
  hasHair = false,
  hasRosyCheek = false,
}: {
  ear?: keyof typeof ELEPHANT_EARS;
  earFill?: string;
  hasHair?: boolean;
  hasRosyCheek?: boolean;
}) {
  const { edge, inside } = ELEPHANT_EARS[ear];

  return (
    <>
      {hasHair && (
        <path
          data-part="hair"
          d="M90.2 6 Q89 3.4 86.5 2.8 M93.4 6 Q93.8 3.4 92.5 1.6 M96.8 6.4 Q98.2 4.4 100.5 4"
          fill="none"
          stroke="#475569"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}
      <path d={edge} fill="#475569" />
      <path d={inside} fill={earFill} />
      {hasRosyCheek && (
        <ellipse cx="94" cy="31.5" rx="4.6" ry="3.4" fill="#fda4af" />
      )}
    </>
  );
}

/* A level never has two (0005): the looks only make games differ. */
const ELEPHANT_MARKINGS = [
  <ElephantMarking key="1" />,
  <ElephantMarking key="2" hasHair />,
  <ElephantMarking key="3" hasRosyCheek />,
  <ElephantMarking key="4" earFill="#fdba8c" />,
  <ElephantMarking key="5" earFill="#d8b4fe" />,
  <ElephantMarking key="6" ear="floppy" />,
  <ElephantMarking key="7" hasHair hasRosyCheek />,
];

/* Quiet on purpose: red drew the eye away from the face (0007). */
const WINTER_NAVY = "#334e7e";

/* The pompom reaches a little above the disc. */
const ELEPHANT_BEANIE = (
  <g transform="rotate(8 100 11)">
    <path
      d="M87.5 12 C87.5 3.5 93 1 99.5 1 C106 1 111.5 3.5 111.5 12 Z"
      fill={WINTER_NAVY}
    />
    <path
      d="M95 3 V9 M99.5 2.5 V9 M104 3 V9"
      stroke="#7f97c2"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <rect x="85.5" y="8.6" width="28" height="6" rx="3" fill={WINTER_WHITE} />
    <circle cx="99.5" cy="0.5" r="4.2" fill={WINTER_WHITE} />
  </g>
);

const ELEPHANT_BLANKET = (
  <>
    <path d="M27 14 Q34 9.4 50 10 H60 V31 Q43 35 26 31 Z" fill={WINTER_NAVY} />
    <path
      d="M26 25 Q43 29 60 25 V28.5 Q43 32.5 26 28.5 Z"
      fill={WINTER_WHITE}
    />
    <path
      d="M29 18 L32.5 21.5 L36 18 L39.5 21.5 L43 18 L46.5 21.5 L50 18 L53.5 21.5 L57 18"
      fill="none"
      stroke={WINTER_WHITE}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M29 32 V36 M35 33 V37 M41 33.5 V37.5 M47 33.5 V37.5 M53 32.6 V36.6 M58.5 31.6 V35.6"
      stroke={WINTER_NAVY}
      strokeWidth="2"
      strokeLinecap="round"
    />
  </>
);

type WinterLook = {
  onBack?: ReactNode;
  onHead: ReactNode;
  /* Or a tuft of hair sticks out behind the hat. */
  isHairHidden?: boolean;
};

/* What an elephant has on in snow (0007): only there, so it's no clue. */
const ELEPHANT_WINTER_LOOKS: readonly WinterLook[] = [
  { onHead: ELEPHANT_BEANIE, isHairHidden: true },
  { onBack: ELEPHANT_BLANKET, onHead: ELEPHANT_BEANIE, isHairHidden: true },
  // Snow that has settled on it.
  {
    onBack: (
      <path
        d="M19.5 25 C20 13 33 7 50 7.5 H66 C64 11 62 14 60 14.5 C57 15.5 56 18 53 17.5 C50 17 49 14.5 46 15 C42 15.5 42 20 38 19.5 C35 19 34 17.5 31 19 C27 21 26 27 23 27.5 C21 28 19.4 27 19.5 25 Z"
        fill="#fff"
      />
    ),
    onHead: (
      <path
        d="M87 9 C89 2.5 98 1.5 104 4 C109 6 112.5 10 112.6 14 C111 15.5 109.5 12.5 107 12.5 C104.5 12.5 104 14.5 101.5 13.5 C99.5 12.5 98.5 10.5 96 11 C93.5 11.5 93 14 90.5 13.5 C88 13 86.5 11 87 9 Z"
        fill="#fff"
      />
    ),
  },
];

/* Every marking with every winter look: counting on goes through them all. */
export const SNOWY_ELEPHANT_COUNT =
  ELEPHANT_MARKINGS.length * ELEPHANT_WINTER_LOOKS.length;

/* A touch darker than the coat, whatever its shade, so that they look farther away. */
const ELEPHANT_FAR_LEG = "color-mix(in srgb, var(--coat, #64748b), black 8%)";

/*
 * As wide as the cow, for its two seats. The boat's side hides the end of its
 * trunk, so the ear and the rest of the marking are high up.
 */
function Elephant({
  marking,
  winterLook,
  ...props
}: SVGProps<SVGSVGElement> & { marking: ReactNode; winterLook?: WinterLook }) {
  return (
    <svg
      viewBox="0 0 128 64"
      aria-hidden
      overflow={winterLook && "visible"}
      {...props}
    >
      <rect data-part="disc" width="128" height="64" rx="32" fill="#ccfbf1" />
      <path
        data-part="tail"
        d="M20 24 Q12 30 14 41"
        fill="none"
        stroke="var(--coat, #64748b)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g fill="var(--coat, #64748b)">
        {/* They swing in diagonal pairs when it runs (`running`). */}
        <rect data-part="leg" x="25" y="36" width="13" height="21" rx="4" />
        <rect
          data-part="other-leg"
          x="40"
          y="36"
          width="12"
          height="20"
          rx="4"
          fill={ELEPHANT_FAR_LEG}
        />
        <rect
          data-part="leg"
          x="60"
          y="36"
          width="12"
          height="20"
          rx="4"
          fill={ELEPHANT_FAR_LEG}
        />
        <rect
          data-part="other-leg"
          x="74"
          y="36"
          width="13"
          height="21"
          rx="4"
        />
        <path d="M18 32 C18 16 32 9 50 10 H76 Q90 11 90 30 V38 Q88 48 76 48 H32 Q18 48 18 32 Z" />
      </g>
      {winterLook?.onBack}
      <g
        data-part="head"
        className={
          winterLook?.isHairHidden ? "**:data-[part=hair]:hidden" : undefined
        }
      >
        <path
          d="M90 6 C104 6 113 15 114 28 C115 38 113 45 116 48 Q118.5 47 119.5 49.5 Q120 54 114.5 55 C106 55 104 47 103.5 41 C97 45 84 44 78 36 C70 24 77 6 90 6 Z"
          fill="var(--coat, #64748b)"
        />
        <path
          d="M103.6 33.4 Q109 36 114 33 Q109.4 39.4 103.6 33.4 Z M104.2 39.6 Q109 42 114 39.2 Q109.4 45.2 104.2 39.6 Z"
          fill="#475569"
        />
        <path d="M96 38 Q97 47 105 49 Q102 44 103 37 Z" fill="#f8fafc" />
        {marking}
        <g data-part="eyes">
          <circle cx="100" cy="21" r="4.8" fill="#fff" />
          <circle cx="100" cy="21" r="3.2" fill={INK} />
        </g>
        {winterLook && <g data-testid="winter-look">{winterLook.onHead}</g>}
      </g>
    </svg>
  );
}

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

/* A level never has two (0005): the looks only make games differ. */
const OWL_MARKINGS = [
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
];

/* It leaves its disc to fly; its wings are `OwlWings`. */
export type OwlState = "asleep" | "awake" | "flying";

/*
 * It sleeps until two others or a roar wake it (0002). The eyes and the marking are high
 * up, above the boat's side. A marking keeps the browns of `OwlWings`, and suits
 * open eyes too.
 */
function Owl({
  owl,
  marking,
  ...props
}: SVGProps<SVGSVGElement> & { owl: OwlState; marking: ReactNode }) {
  const isAwake = owl !== "asleep";

  return (
    <FaceDisc backdrop={owl === "flying" ? "none" : "#ede9fe"} {...props}>
      {/* Small enough that the disc doesn't cut off the ear tufts. */}
      <g transform="translate(5.12 6.44) scale(0.84)">
        <path
          d="M10.5 7.5 Q10.8 4.8 13.5 6 Q21 10.5 27 11 H37 Q43 10.5 50.5 6 Q53.2 4.8 53.5 7.5 Q55.5 18 55.5 34 C55.5 52 45 61 32 61 C19 61 8.5 52 8.5 34 Q8.5 18 10.5 7.5 Z"
          fill="var(--coat, #8b5e34)"
        />
        <path
          d="M9 36 C6 46 11 56 19 58 C20 50 16 41 9 36 Z M55 36 C58 46 53 56 45 58 C44 50 48 41 55 36 Z"
          fill="#6b4423"
        />
        <circle cx="21" cy="26" r="11.5" fill="#fde8c8" />
        <circle cx="43" cy="26" r="11.5" fill="#fde8c8" />
        {marking}
        <path
          d="M25 46 L28 49 L31 46 M33 46 L36 49 L39 46 M29 52.5 L32 55.5 L35 52.5"
          fill="none"
          stroke="#fde8c8"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <OwlEye x={21} isOpen={isAwake} />
        <OwlEye x={43} isOpen={isAwake} />
        <path
          d="M32 29 Q36 30.5 36 33.5 Q35 38 32 41 Q29 38 28 33.5 Q28 30.5 32 29 Z"
          fill="#fbbf24"
        />
      </g>
    </FaceDisc>
  );
}

/* A level never has two (0005): the looks only make games differ. */
const LION_MARKINGS = [
  null,
  <path
    key="tuft"
    d="M24.5 19 Q25 11.5 32 9 Q39 11.5 39.5 19 Q36 17.5 34.5 23 Q32 18.5 29.5 23 Q28 17.5 24.5 19 Z"
    fill="var(--coat, #92400e)"
  />,
  <g key="freckles" fill="#b45309">
    <circle cx="19" cy="39" r="1.3" />
    <circle cx="22" cy="42.5" r="1.3" />
    <circle cx="45" cy="39" r="1.3" />
    <circle cx="42" cy="42.5" r="1.3" />
  </g>,
];

/* Its eyes are amber, and white with a dog beside it (0002). */
export type WolfState = "sly" | "watched";

const WATCHED_EYES = { "--wolf-eyes": "#ffffff" } as CSSProperties;

/*
 * With food it would eat: the donkey's ears go back a little, the raccoon's
 * too, and its lids drop (0002).
 */
const SLY_FACE = { "--sly": 1 } as CSSProperties;

/* Calm beside an elephant, and roaring as it scares the others off. */
export type LionState = "awake" | "calm" | "roaring";

/*
 * Its face says whether it can be left with others (0002): shut, happy eyes
 * beside an elephant. The roar has no teeth, as it is loud and not cruel. Its
 * brows and dropped jaw keep it from looking like a smile.
 */
function Lion({
  lion,
  marking,
  ...props
}: SVGProps<SVGSVGElement> & { lion: LionState; marking: ReactNode }) {
  return (
    <FaceDisc backdrop="#fef3c7" {...props}>
      <path
        data-part="mane"
        d="M32 2.5 Q37.5 -0.5 41.5 4.6 Q48 3.8 49.8 10 Q56.2 12 56 18.6 Q61.6 22.4 59.4 28.6 Q63.6 34 59.4 39.4 Q60.6 46 54.8 48.8 Q53.6 55.4 47 55.8 Q43.4 61.4 37.4 59.6 Q32 63.6 26.6 59.6 Q20.6 61.4 17 55.8 Q10.4 55.4 9.2 48.8 Q3.4 46 4.6 39.4 Q0.4 34 4.6 28.6 Q2.4 22.4 8 18.6 Q7.8 12 14.2 10 Q16 3.8 22.5 4.6 Q26.5 -0.5 32 2.5 Z"
        fill="var(--coat, #92400e)"
      />
      <circle cx="16.5" cy="18" r="6" fill="#fbbf24" />
      <circle cx="47.5" cy="18" r="6" fill="#fbbf24" />
      <circle cx="16.5" cy="18" r="2.9" fill="#92400e" />
      <circle cx="47.5" cy="18" r="2.9" fill="#92400e" />
      <path
        d="M32 14 C43 14 50 21 50 31 C50 43 43 52 32 52 C21 52 14 43 14 31 C14 21 21 14 32 14 Z"
        fill="#fbbf24"
      />
      {marking}
      {lion === "roaring" && (
        <g data-part="mouth">
          <path
            d="M25.5 41 H38.5 Q42.5 47.2 41.6 51.6 Q40.4 56 32 56 Q23.6 56 22.4 51.6 Q21.5 47.2 25.5 41 Z"
            fill={INK}
          />
          <path
            d="M26 52 Q32 47.5 38 52 Q36.6 54.4 32 54.4 Q27.4 54.4 26 52 Z"
            fill="#f87171"
          />
        </g>
      )}
      {/* The muzzle: two cheeks over the roar, and room below a closed mouth. */}
      <path
        d={
          lion === "roaring"
            ? "M32 34.5 C37 34.5 42.5 37.5 42.5 41.5 C42.5 45 36 45.8 32 42.6 C28 45.8 21.5 45 21.5 41.5 C21.5 37.5 27 34.5 32 34.5 Z"
            : "M32 34.5 C37 34.5 42.5 37.5 42.5 41.8 C42.5 46 37 47.6 32 47.6 C27 47.6 21.5 46 21.5 41.8 C21.5 37.5 27 34.5 32 34.5 Z"
        }
        fill="#fef3c7"
      />
      {lion === "calm" ? (
        <path
          d="M18.6 29.4 Q23 24.2 27.4 29.4 M36.6 29.4 Q41 24.2 45.4 29.4"
          fill="none"
          stroke={INK}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      ) : (
        <Eyes y={lion === "roaring" ? 29 : 28} gap={18} />
      )}
      {lion === "roaring" && (
        // Brows of the mane's colour, on the top of the eyes.
        <path
          d="M18.4 24 Q22 24 27 26.8 M45.6 24 Q42 24 37 26.8"
          fill="none"
          stroke="var(--coat, #92400e)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}
      <path
        d="M28.2 34 Q32 33.1 35.8 34 Q37.3 34.35 36.4 35.6 L33.2 39 Q32 40 30.8 39 L27.6 35.6 Q26.7 34.35 28.2 34 Z"
        fill="#7c2d12"
      />
      {lion !== "roaring" && (
        <path
          d="M26.4 41.8 Q29.2 45 32 42 Q34.8 45 37.6 41.8 M32 39 V42"
          fill="none"
          stroke={INK}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </FaceDisc>
  );
}

/* A level never has two (0005): the looks only make games differ. */
const SPARROW_MARKINGS = [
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
];

/* On its disc, on the cow's back, or in the air. */
export type SparrowState = "ashore" | "riding" | "flying";

/*
 * All of it and from the side, so that it can sit on the cow's back (0002).
 * There it leaves its disc, so its colours have to show on the cow's as well,
 * and its legs are under it.
 * To fly it leaves it too: its legs are tucked in, it points up, and its wings
 * are `SparrowWing`, which count on the shoulder it turns around.
 */
function Sparrow({
  sparrow,
  marking,
  ...props
}: SVGProps<SVGSVGElement> & { sparrow: SparrowState; marking: ReactNode }) {
  const isFlying = sparrow === "flying";

  return (
    <FaceDisc backdrop={sparrow === "ashore" ? "#3730a3" : "none"} {...props}>
      <g transform={isFlying ? "rotate(-22 32 36)" : undefined}>
        {sparrow === "ashore" && (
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
}

type Props = SVGProps<SVGSVGElement> & {
  kind: ItemKind;
  /* Only for the sparrow. */
  sparrow?: SparrowState;
  /* Only for the owl. */
  owl?: OwlState;
  /* Only for the lion. */
  lion?: LionState;
  /* Only for the wolf. */
  wolf?: WolfState;
  /* With food it would eat. Only the donkey and the raccoon show it. */
  isTempted?: boolean;
  /*
   * What the weather makes the captain wear. The cow, the elephant and the cat
   * mind it too (0007).
   */
  outfit?: Outfit;
  /* Where in its coat's interval, 0 to 1; the usual colour without it. */
  shade?: number;
  /* Which of its markings, counting on from the last to the first again. */
  marking?: number;
};

function markingsOf(kind: ItemKind): readonly ReactNode[] {
  if (kind === "owl") return OWL_MARKINGS;
  if (kind === "lion") return LION_MARKINGS;
  if (kind === "sparrow") return SPARROW_MARKINGS;
  if (kind === "elephant") return ELEPHANT_MARKINGS;

  return kind === "cow" ? COW_PATCHES : PICTURES[kind].markings;
}

/* Which way those drawn from the side look; the rest face the front. */
export const LOOKS_TOWARDS: Partial<Record<ItemKind, "left" | "right">> = {
  goose: "left",
  rooster: "left",
  elephant: "right",
  sparrow: "right",
};

/* How many of a kind can stand together without two alike. */
export function markingCountOf(kind: ItemKind): number {
  return markingsOf(kind).length;
}

/* Decorative: the item's name is given as text beside it, or as a label. */
export function ItemPicture({
  kind,
  shade,
  marking = 0,
  sparrow = "ashore",
  owl = "asleep",
  lion = "awake",
  wolf = "sly",
  isTempted = false,
  outfit = "light",
  ...otherProps
}: Props) {
  const markings = markingsOf(kind);
  const ownMarking = markings[marking % markings.length];
  const props = {
    style: {
      ...coatStyle(ITEM_COATS[kind], shade),
      ...(wolf === "watched" && WATCHED_EYES),
      ...(isTempted && SLY_FACE),
    },
    ...otherProps,
  };

  switch (kind) {
    case "cow":
      return (
        <Cow marking={ownMarking} hat={cowHatFor(outfit, marking)} {...props} />
      );
    case "elephant":
      return (
        <Elephant
          marking={ownMarking}
          winterLook={
            outfit === "snow"
              ? ELEPHANT_WINTER_LOOKS[marking % ELEPHANT_WINTER_LOOKS.length]
              : undefined
          }
          {...props}
        />
      );
    case "owl":
      return <Owl owl={owl} marking={ownMarking} {...props} />;
    case "lion":
      return <Lion lion={lion} marking={ownMarking} {...props} />;
    case "sparrow":
      return <Sparrow sparrow={sparrow} marking={ownMarking} {...props} />;
    default: {
      const { backdrop, isLifeless, drawing } = PICTURES[kind];

      return (
        <FaceDisc backdrop={backdrop} isLifeless={isLifeless} {...props}>
          {drawing(ownMarking, outfit)}
        </FaceDisc>
      );
    }
  }
}

/* What the captain wears: light in dry weather, a raincoat, or a warm jacket. */
export type Outfit = "light" | "rain" | "snow";

const SHOULDERS =
  "M13.35 58 Q16 49 26 49 H38 Q48 49 50.65 58 A32 32 0 0 1 13.35 58 Z";

/*
 * `back` is behind the face and `front` over it. A hood or fur frames the face,
 * as skin on the usual blue is under 3:1 (0002); without one the disc is darker.
 */
const OUTFITS: Record<
  Outfit,
  {
    backdrop: string;
    /* The hat's band, the raincoat or the jacket, which the boat's side hides. */
    coat: Coat;
    body: ReactNode;
    back: ReactNode;
    front: ReactNode;
  }
> = {
  light: {
    backdrop: "#172554",
    coat: ["#dc2626", "#be185d"],
    body: (
      <>
        <path d={SHOULDERS} fill="#f8fafc" />
        <path
          d="M16.6 53.5 H47.4 M16.2 58.5 H47.8"
          stroke="#0284c7"
          strokeWidth="2.2"
        />
      </>
    ),
    // Ears, as there is no hood.
    back: (
      <g fill="#b8703f">
        <circle cx="17.5" cy="34" r="3.8" />
        <circle cx="46.5" cy="34" r="3.8" />
      </g>
    ),
    front: (
      <>
        {/* The brim's shaded underside, then the crown, its band and the brim. */}
        <path d="M11 25 Q32 31.5 53 25 L48 20 H16 Z" fill="#d9a03f" />
        <path d="M18 21 C18 9 22 4 32 4 C42 4 46 9 46 21 Z" fill="#fde68a" />
        <path
          d="M22 11 Q32 14 42 11"
          fill="none"
          stroke="#eab84e"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M18 14.8 Q32 18.8 46 14.8 L46.4 22 H17.6 Z"
          fill="var(--coat, #dc2626)"
        />
        <path
          d="M5 25.5 C8 21 13 19.3 17.6 19.3 Q32 23 46.4 19.3 C51 19.3 56 21 59 25.5 C60 27.5 57.5 28 55 27 C47 24.6 40 25.2 32 25.2 C24 25.2 17 24.6 9 27 C6.5 28 4 27.5 5 25.5 Z"
          fill="#fde68a"
        />
      </>
    ),
  },
  rain: {
    backdrop: "#1e40af",
    coat: ["#fde047", "#fbb924"],
    body: <path d={SHOULDERS} fill="var(--coat, #facc15)" />,
    back: <ellipse cx="32" cy="31" rx="21" ry="19" fill="#eab308" />,
    front: (
      <>
        <path d="M15 20 Q16 3 32 3 Q48 3 49 20 Z" fill="var(--coat, #facc15)" />
        <path
          d="M7 25 Q12 17 32 17 Q52 17 57 25 Q46 23 32 23 Q18 23 7 25 Z"
          fill="#fde047"
        />
      </>
    ),
  },
  snow: {
    backdrop: "#1e40af",
    coat: ["#f87171", "#fb9a5b"],
    body: <path d={SHOULDERS} fill="var(--coat, #f87171)" />,
    // The hat's fur, around the ears.
    back: <ellipse cx="32" cy="33" rx="20" ry="18" fill="#f8fafc" />,
    front: (
      <>
        <path d="M16 23 Q16 7 32 7 Q48 7 48 23 Z" fill="#5eead4" />
        <rect x="14" y="19" width="36" height="7" rx="3.5" fill="#f8fafc" />
        <circle cx="32" cy="6.5" r="5" fill="#f8fafc" />
        <path d="M18 45 Q32 52 46 45 L47 51 Q32 58 17 51 Z" fill="#5eead4" />
      </>
    ),
  },
};

/*
 * Who sails the boat: a person, because children took a bear for one more
 * animal that eats the others (0002). Every hat hides the hair, so it can be
 * anyone. The boat's side covers the lowest 30%, so the smile sits high.
 */
export function Captain({
  outfit = "light",
  shade,
  ...props
}: SVGProps<SVGSVGElement> & { outfit?: Outfit; shade?: number }) {
  const { backdrop, coat, body, back, front } = OUTFITS[outfit];

  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden
      style={coatStyle(coat, shade)}
      {...props}
    >
      <circle cx="32" cy="32" r="32" fill={backdrop} />
      {body}
      <g data-part="head">
        {back}
        <circle cx="32" cy="33" r="14.5" fill="#b8703f" />
        {front}
        <Eyes y={32} gap={13} />
        <path
          d="M26.5 38.5 Q32 43.5 37.5 38.5"
          fill="none"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
