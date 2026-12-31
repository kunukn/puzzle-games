import { BoatIcon } from "@/features/river-crossing/components/BoatIcon";
import { Crown } from "@/features/game-shell/components/Crown";
import {
  Captain,
  ItemPicture,
  markingCountOf,
  RAINY_COW_COUNT,
  SNOWY_COW_COUNT,
  SNOWY_ELEPHANT_COUNT,
} from "@/features/river-crossing/components/ItemPicture";
import { RidingSparrow } from "@/features/river-crossing/components/RidingSparrow";
import { WarningSign } from "@/features/river-crossing/components/WarningSign";
import {
  CARRIERS,
  CAST,
  isFood,
  type ItemKind,
} from "@/features/river-crossing/engine/cast";
import { cn } from "@/utils/cn";
import { IconGallery, type IconGroup } from "./IconGallery";

/* Both ends of the interval, and the middle. */
const SHADES = [0, 0.5, 1];

/* 0, 0.5, 1, 0.25, 0.75, and again, so that neighbours differ in colour too. */
function shadeOf(marking: number) {
  return ((marking * 2) % 5) / 4;
}

const KINDS = Object.keys(CAST) as ItemKind[];
const FOOD_COUNT = KINDS.filter(isFood).length;
const ANIMAL_COUNT = KINDS.length - FOOD_COUNT;

const GROUPS: IconGroup[] = [
  {
    title: "Characters",
    source: "src/features/river-crossing/components/ItemPicture.tsx",
    note: `${KINDS.length + 1} in all: the captain, ${ANIMAL_COUNT} animals and ${FOOD_COUNT} foods. As large as in the game.`,
    isLarge: true,
    icons: [
      ...(["light", "rain", "snow"] as const).map((outfit) => ({
        name: `captain, ${outfit}`,
        render: (className: string) => (
          <Captain outfit={outfit} className={className} />
        ),
      })),
      ...KINDS.map((kind) => ({
        name: kind,
        isWide: CAST[kind].seats === 2,
        render: (className: string) => (
          <ItemPicture kind={kind} className={className} />
        ),
      })),
    ],
  },
  {
    title: "Coats",
    source: "src/features/river-crossing/components/coats.ts",
    note: "How far the colour is from one end of its interval to the other. Each scene draws any colour in between.",
    isLarge: true,
    icons: SHADES.flatMap((shade) => [
      ...(["light", "rain", "snow"] as const).map((outfit) => ({
        name: `captain, ${outfit}, ${shade * 100}%`,
        render: (className: string) => (
          <Captain outfit={outfit} shade={shade} className={className} />
        ),
      })),
      ...KINDS.map((kind) => ({
        name: `${kind}, ${shade * 100}%`,
        isWide: CAST[kind].seats === 2,
        render: (className: string) => (
          <ItemPicture kind={kind} shade={shade} className={className} />
        ),
      })),
    ]),
  },
  {
    title: "Markings",
    source: "src/features/river-crossing/components/ItemPicture.tsx",
    note: "They tell two of a kind apart. The rules and the help show the first. The colour varies too: in the game, any marking can have any shade.",
    isLarge: true,
    icons: KINDS.flatMap((kind) =>
      Array.from({ length: markingCountOf(kind) }, (_, marking) => ({
        name: `${kind}, ${marking + 1}`,
        isWide: CAST[kind].seats === 2,
        render: (className: string) => (
          <ItemPicture
            kind={kind}
            marking={marking}
            shade={shadeOf(marking)}
            className={className}
          />
        ),
      })),
    ),
  },
  {
    title: "The elephant in snow",
    source: "src/features/river-crossing/components/ItemPicture.tsx",
    note: "A beanie, a beanie and a blanket, or snow, with each of its markings.",
    isLarge: true,
    icons: Array.from({ length: SNOWY_ELEPHANT_COUNT }, (_, marking) => ({
      name: `elephant, ${marking + 1}`,
      isWide: true,
      render: (className: string) => (
        <ItemPicture
          kind="elephant"
          outfit="snow"
          marking={marking}
          shade={shadeOf(marking)}
          className={className}
        />
      ),
    })),
  },
  {
    title: "The cow in snow",
    source: "src/features/river-crossing/components/ItemPicture.tsx",
    note: "A beanie in each colour, with each of its markings.",
    isLarge: true,
    icons: Array.from({ length: SNOWY_COW_COUNT }, (_, marking) => ({
      name: `cow, ${marking + 1}`,
      isWide: true,
      render: (className: string) => (
        <ItemPicture
          kind="cow"
          outfit="snow"
          marking={marking}
          shade={shadeOf(marking)}
          className={className}
        />
      ),
    })),
  },
  {
    title: "In rain",
    source: "src/features/river-crossing/components/ItemPicture.tsx",
    note: "The cow's rain hats and the grumpy cat, with each of their markings.",
    isLarge: true,
    icons: (["cow", "cat"] as const).flatMap((kind) =>
      Array.from(
        { length: kind === "cow" ? RAINY_COW_COUNT : markingCountOf(kind) },
        (_, marking) => ({
          name: `${kind}, ${marking + 1}`,
          isWide: CAST[kind].seats === 2,
          render: (className: string) => (
            <ItemPicture
              kind={kind}
              outfit="rain"
              marking={marking}
              shade={shadeOf(marking)}
              className={className}
            />
          ),
        }),
      ),
    ),
  },
  {
    title: "The owl's eyes",
    source: "src/features/river-crossing/components/ItemPicture.tsx",
    note: "Shut until two others wake it and it flies off.",
    isLarge: true,
    icons: (["asleep", "awake"] as const).map((owl) => ({
      name: `owl, ${owl}`,
      render: (className: string) => (
        <ItemPicture kind="owl" owl={owl} className={className} />
      ),
    })),
  },
  {
    title: "The wolf's eyes",
    source: "src/features/river-crossing/components/ItemPicture.tsx",
    note: "Amber, and white with a dog beside it, with each of its markings.",
    isLarge: true,
    icons: (["sly", "watched"] as const).flatMap((wolf) =>
      Array.from({ length: markingCountOf("wolf") }, (_, marking) => ({
        name: `wolf, ${wolf}, ${marking + 1}`,
        render: (className: string) => (
          <ItemPicture
            kind="wolf"
            wolf={wolf}
            marking={marking}
            className={className}
          />
        ),
      })),
    ),
  },
  {
    title: "Sly faces",
    source: "src/features/river-crossing/components/ItemPicture.tsx",
    note: "Ashore with food it would eat, beside its usual face, with each of its markings.",
    isLarge: true,
    icons: (["raccoon", "donkey"] as const).flatMap((kind) =>
      Array.from({ length: markingCountOf(kind) }, (_, marking) =>
        [false, true].map((isTempted) => ({
          name: `${kind}, ${marking + 1}${isTempted ? ", sly" : ""}`,
          render: (className: string) => (
            <ItemPicture
              kind={kind}
              isTempted={isTempted}
              marking={marking}
              className={className}
            />
          ),
        })),
      ).flat(),
    ),
  },
  {
    title: "The lion's faces",
    source: "src/features/river-crossing/components/ItemPicture.tsx",
    note: "Calm beside an elephant, roaring as it scares the others off.",
    isLarge: true,
    icons: (["awake", "calm", "roaring"] as const).map((lion) => ({
      name: `lion, ${lion}`,
      render: (className: string) => (
        <ItemPicture kind="lion" lion={lion} className={className} />
      ),
    })),
  },
  {
    title: "The sparrow on whoever carries it",
    source: "src/features/river-crossing/components/RidingSparrow.tsx",
    note: "As it rides in the boat, and in the rules.",
    isLarge: true,
    icons: CARRIERS.map((carrier) => ({
      name: `sparrow on ${carrier}`,
      isWide: true,
      render: (className: string) => (
        <RidingSparrow carrier={carrier} className={className} />
      ),
    })),
  },
  {
    title: "Rules",
    source: "src/features/river-crossing/components/WarningSign.tsx",
    note: "Between two who can't be left alone.",
    icons: [
      {
        name: "warning",
        render: (className) => (
          <WarningSign className={cn("text-destructive", className)} />
        ),
      },
    ],
  },
  {
    title: "Sail button",
    source: "src/features/river-crossing/components/BoatIcon.tsx",
    note: "The scene's boat in one colour, beside the arrow.",
    icons: [
      {
        name: "boat",
        render: (className) => <BoatIcon className={className} />,
      },
    ],
  },
  {
    title: "Level map",
    source: "src/features/game-shell/components/Crown.tsx",
    note: "On the tab of a chapter with every level won: silver from 7 of 10 with three stars, gold with all.",
    icons: (["bronze", "silver", "gold"] as const).map((kind) => ({
      name: `${kind} crown`,
      render: (className: string) => (
        <Crown kind={kind} className={className} />
      ),
    })),
  },
];

/*
 * /_debug/river-crossing/icons: River Crossing's own pictures. The scene (the
 * river, the boat, the visitors) is left out: see river-scenes. Its Lucide
 * icons are at /_debug/icons. Developer-only, so plain English.
 */
export function RiverIconsPage() {
  return <IconGallery title="River Crossing icons" groups={GROUPS} />;
}
