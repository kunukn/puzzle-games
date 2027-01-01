import { FaceDisc } from "@/features/game-shell/components/AnimalFace";
import type { Picture } from "./picture";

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

export const corn: Picture = {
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
  draw: ({ marking }, svg) => (
    <FaceDisc backdrop="#14532d" {...svg}>
      {/* A bit smaller than drawn, or it looks large beside the animals. */}
      <g transform="translate(32 32) scale(0.9) translate(-32 -32)">
        <path
          d="M32 2 C44 8 46 26 44 42 C42 52 37 57 32 57 C27 57 22 52 20 42 C18 26 20 8 32 2 Z"
          fill="var(--coat, #facc15)"
        />
        {marking}
      </g>
    </FaceDisc>
  ),
};
