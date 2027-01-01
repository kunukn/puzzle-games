import { cryptoRandomInt } from "@/features/game-shell/random";
import { DecorationPicture } from "@/features/river-crossing/components/Decorations";
import { DuckPicture } from "@/features/river-crossing/components/DuckPicture";
import {
  ButterflyPicture,
  FishPicture,
} from "@/features/river-crossing/components/VisitorPicture";
import {
  drawSceneryOf,
  LOOKS,
  SHAPE_COUNTS,
  type Decoration,
  type DecorationKind,
  type Look,
  type Visitor,
} from "@/features/river-crossing/scenery";
import { useState, type ReactNode } from "react";
import { DebugPageHeader } from "./DebugPageHeader";

/* Of what has too many variants to show them all. */
const SAMPLES = 4;

/* Every duck there is (`DuckPicture.tsx`). */
const DUCKS: readonly { name: string; look: Look; shade: number }[] = [
  { name: "Mallard drake, dry", look: "sunny", shade: 0 },
  { name: "Mallard female, dry", look: "sunny", shade: 1 },
  { name: "Tufted duck, rain", look: "rain", shade: 0 },
  { name: "White duck, snow", look: "snow", shade: 0 },
];

/* From scenes as the game draws them, until there are enough that differ. */
function drawDecorations(look: Look, kind: DecorationKind, count = SAMPLES) {
  const found = new Map<number | undefined, Decoration>();
  while (found.size < count) {
    const { decorations } = drawSceneryOf(look, cryptoRandomInt);
    const decoration = decorations.find((candidate) => candidate.kind === kind);
    // A snowman has only a shade.
    if (decoration) found.set(decoration.shape ?? decoration.shade, decoration);
  }

  return [...found.values()];
}

function drawVisitorShades(look: Look, visitor: Visitor) {
  const shades = new Set<number>();
  while (shades.size < SAMPLES) {
    const scenery = drawSceneryOf(look, cryptoRandomInt);
    if (scenery.visitor === visitor && scenery.visitorShade !== undefined) {
      shades.add(scenery.visitorShade);
    }
  }

  return [...shades];
}

function drawSamples() {
  return {
    fish: drawVisitorShades("sunny", "fish"),
    butterflies: drawVisitorShades("sunny", "butterfly"),
    flowers: drawDecorations("sunny", "flower", SHAPE_COUNTS.flower),
    daisies: drawDecorations("sunny", "daisy", SHAPE_COUNTS.daisy),
    grass: drawDecorations("sunny", "grass"),
    snowyGrass: drawDecorations("snow", "snowyGrass"),
    stones: drawDecorations("sunny", "stone"),
    snowyStones: drawDecorations("snow", "snowyStone"),
    mushrooms: drawDecorations("rain", "mushroom", SHAPE_COUNTS.mushroom),
    snowmen: drawDecorations("snow", "snowman"),
  };
}

/* A cell in a large window, in rem, and three times that. */
const CELL_SIZES = [5.875, 17.625];

type ViewBox = readonly [x: number, y: number, width: number, height: number];

const DUCK_BOX: ViewBox = [0, -6, 60, 44];
const FISH_BOX: ViewBox = [0, 0, 40, 24];
const BUTTERFLY_BOX: ViewBox = [0, 0, 32, 28];
const PLANT_BOX: ViewBox = [-18, -16, 36, 32];
const SNOWMAN_BOX: ViewBox = [-30, -22, 67, 50];

/* As large as in the game, then close up. All are drawn with 100 units to a cell. */
function Tile({
  name,
  background,
  box,
  children,
}: {
  name?: string;
  background: string;
  box: ViewBox;
  children: ReactNode;
}) {
  return (
    <li className="flex flex-col gap-1">
      <div
        className="flex grow flex-col items-center justify-center gap-3 rounded-lg p-3"
        style={{ background }}
      >
        {CELL_SIZES.map((cell) => (
          <svg
            key={cell}
            viewBox={box.join(" ")}
            aria-hidden
            className="max-w-full"
            style={{ width: `${(box[2] / 100) * cell}rem` }}
          >
            {children}
          </svg>
        ))}
      </div>
      {name && (
        <span className="text-sm font-semibold text-heading">{name}</span>
      )}
    </li>
  );
}

function Group({
  title,
  note,
  children,
}: {
  title: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-0.5">
        <h3 className="text-lg font-bold text-heading">{title}</h3>
        <p className="text-sm text-subtle">{note}</p>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">{children}</ul>
    </section>
  );
}

function DecorationTiles({
  decorations,
  look,
  box = PLANT_BOX,
}: {
  decorations: readonly Decoration[];
  look: Look;
  box?: ViewBox;
}) {
  return decorations.map((decoration) => (
    <Tile
      key={`${decoration.shape}-${decoration.shade}`}
      background={LOOKS[look].grass}
      box={box}
    >
      <DecorationPicture {...decoration} />
    </Tile>
  ));
}

/*
 * /_debug/river-crossing/scenery: what differs from scene to scene, close up
 * and standing still. Developer-only, so plain English.
 */
export function RiverSceneryPage() {
  const [samples, setSamples] = useState(drawSamples);

  return (
    <div className="flex flex-col gap-8">
      <DebugPageHeader title="Scenery" />
      <button
        type="button"
        className="self-start font-semibold underline"
        onClick={() => setSamples(drawSamples())}
      >
        Draw again
      </button>
      <Group title="Ducks" note="All of them. The weather decides which.">
        {DUCKS.map(({ name, look, shade }) => (
          <Tile
            key={name}
            name={name}
            background={LOOKS[look].waters[0]}
            box={DUCK_BOX}
          >
            <DuckPicture fall={LOOKS[look].fall} shade={shade} />
          </Tile>
        ))}
      </Group>
      <Group title="Fish" note="Any colour from gold to magenta.">
        {samples.fish.map((shade) => (
          <Tile key={shade} background={LOOKS.sunny.waters[0]} box={FISH_BOX}>
            <FishPicture shade={shade} />
          </Tile>
        ))}
      </Group>
      <Group title="Butterflies" note="Any colour from blue to pink.">
        {samples.butterflies.map((shade) => (
          <Tile key={shade} background={LOOKS.sunny.grass} box={BUTTERFLY_BOX}>
            <ButterflyPicture shade={shade} />
          </Tile>
        ))}
      </Group>
      <Group
        title="Pink flowers"
        note="All eight shapes, mirrored or not, from pink to lilac."
      >
        <DecorationTiles decorations={samples.flowers} look="sunny" />
      </Group>
      <Group title="White flowers" note="The same shapes, from white to cream.">
        <DecorationTiles decorations={samples.daisies} look="sunny" />
      </Group>
      <Group
        title="Grass"
        note="Five shapes, mirrored or not, between two greens."
      >
        <DecorationTiles decorations={samples.grass} look="sunny" />
      </Group>
      <Group
        title="Grass in snow"
        note="The same shapes, from frosty to straw."
      >
        <DecorationTiles decorations={samples.snowyGrass} look="snow" />
      </Group>
      <Group title="Stones" note="Five shapes, from bluish to warm grey.">
        <DecorationTiles decorations={samples.stones} look="sunny" />
      </Group>
      <Group title="Stones in snow" note="The same shapes, with snow on top.">
        <DecorationTiles decorations={samples.snowyStones} look="snow" />
      </Group>
      <Group
        title="Mushrooms"
        note="All eight shapes, mirrored or not, from red to light brown."
      >
        <DecorationTiles decorations={samples.mushrooms} look="rain" />
      </Group>
      <Group
        title="Snowmen"
        note="Six branches for arms, looking left or right, a carrot at any angle, and a scarf from purple to dark red."
      >
        <DecorationTiles
          decorations={samples.snowmen}
          look="snow"
          box={SNOWMAN_BOX}
        />
      </Group>
    </div>
  );
}
