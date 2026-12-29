import { Tile } from "@/features/find-mistakes/components/Tile";
import { LEVELS } from "@/features/find-mistakes/logic";
import { ANIMALS } from "@/features/game-shell/animals";
import { AnimalFace } from "@/features/game-shell/components/AnimalFace";
import { GAMES } from "@/features/landing/games";
import { Chest } from "@/features/treasure-dig/components/Chest";
import { Palm } from "@/features/treasure-dig/components/Palm";
import { cn } from "@/utils/cn";
import { IconGallery, type IconGroup } from "./IconGallery";
import { LUCIDE_ICONS } from "./lucideIcons";

/* The Lucide icons the app draws filled; the rest are outlines. */
const FILLED_ICONS = new Set(["Heart", "PawPrint", "Play", "Shield", "Star"]);

const GROUPS: IconGroup[] = [
  {
    title: "App",
    source: "public/favicon.svg",
    note: "The logo: the browser tab, the landing page and the home screen.",
    icons: [
      {
        name: "favicon",
        render: (className) => (
          <img
            src={`${import.meta.env.BASE_URL}favicon.svg`}
            alt=""
            className={className}
          />
        ),
      },
    ],
  },
  {
    title: "Game pictures",
    source: "src/features/landing/games.ts",
    note: "On the landing page's cards, unlisted games included.",
    icons: GAMES.map(({ key, Picture }) => ({
      name: key,
      render: (className) => <Picture className={className} />,
    })),
  },
  {
    title: "Animal faces",
    source: "src/features/game-shell/components/AnimalFace.tsx",
    note: "The panda is on the crash page. The rest are for Find 5 Mistakes, later.",
    icons: ANIMALS.map(({ key }) => ({
      name: key,
      render: (className) => <AnimalFace animal={key} className={className} />,
    })),
  },
  {
    title: "Find 5 Mistakes",
    source: "src/features/find-mistakes/components/Tile.tsx",
    note: "Every figure on the two screens, on the screens' pale background.",
    icons: [
      ...new Set(
        LEVELS.flatMap(({ figures, oddFigures = [] }) => [
          ...figures,
          ...oddFigures,
        ]),
      ),
    ].map((figure) => ({
      name: figure,
      render: (className) => (
        <span
          className={cn(
            "grid place-items-center rounded-sm bg-sky-50",
            className,
          )}
        >
          <Tile figure={figure} />
        </span>
      ),
    })),
  },
  {
    title: "Treasure Dig",
    source: "src/features/treasure-dig/components/",
    note: "The treasure, and a landmark on the map.",
    icons: [
      {
        name: "chest",
        render: (className) => <Chest className={className} />,
      },
      {
        name: "palm",
        render: (className) => <Palm className={className} />,
      },
    ],
  },
  {
    title: "Lucide",
    source: "lucide-react",
    note: "Ready-made icons for buttons and signs, in the text colour. Filled where the app fills them.",
    icons: Object.entries(LUCIDE_ICONS).map(([name, LucideIcon]) => ({
      name,
      render: (className) => (
        <LucideIcon
          aria-hidden
          className={cn(className, FILLED_ICONS.has(name) && "fill-current")}
        />
      ),
    })),
  },
];

/*
 * /_debug/icons: the icons in the app at two sizes. River Crossing's own are at
 * /_debug/river-crossing/icons. Art that is part of a board (the rings around
 * mistakes) is left out. Developer-only, so plain English.
 */
export function IconsPage() {
  return <IconGallery title="Icons" groups={GROUPS} />;
}
