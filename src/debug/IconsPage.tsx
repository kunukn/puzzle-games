import { paths } from "@/app/paths";
import { Tile } from "@/features/find-mistakes/components/Tile";
import { VALUE_COUNT } from "@/features/find-mistakes/logic";
import { ANIMALS } from "@/features/game-shell/animals";
import { AnimalFace } from "@/features/game-shell/components/AnimalFace";
import { Medal, type MedalPlace } from "@/features/game-shell/components/Medal";
import { GAMES } from "@/features/landing/games";
import {
  Captain,
  ItemPicture,
} from "@/features/river-crossing/components/ItemPicture";
import { WarningSign } from "@/features/river-crossing/components/WarningSign";
import { ITEM_SEATS, type ItemKind } from "@/features/river-crossing/logic";
import { Chest } from "@/features/treasure-dig/components/Chest";
import { cn } from "@/utils/cn";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { LUCIDE_ICONS } from "./lucideIcons";

type Icon = {
  name: string;
  render: (className: string) => ReactNode;
  /* Twice as wide as the others in its group. */
  isWide?: boolean;
};

type Group = {
  title: string;
  /* Where the drawings are. */
  source: string;
  note: string;
  /* When the app draws them larger than `SIZE_CLASSES`. */
  isLarge?: boolean;
  icons: Icon[];
};

/* Close to the size the app draws them at, then large enough to inspect. */
const SIZE_CLASSES = ["size-7", "size-14"];

/*
 * As in River Crossing's rule strip, then as on its shore in a large window
 * (94px; 58px on the smallest phones). Only a height, so the cow gets its full
 * width.
 */
const LARGE_SIZE_CLASSES = ["h-7", "h-23.5"];

const MEDAL_PLACES: MedalPlace[] = [1, 2, 3];

/* The Lucide icons the app draws filled; the rest are outlines. */
const FILLED_ICONS = new Set(["Heart", "Play", "Shield", "Star"]);

const GROUPS: Group[] = [
  {
    title: "App",
    source: "public/favicon.svg",
    note: "The browser tab's icon.",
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
    title: "Players",
    source: "src/features/game-shell/components/AnimalFace.tsx",
    note: "The animals to pick from after a win.",
    icons: ANIMALS.map(({ key }) => ({
      name: key,
      render: (className) => <AnimalFace animal={key} className={className} />,
    })),
  },
  {
    title: "Medals",
    source: "src/features/game-shell/components/Medal.tsx",
    note: "The first three places in the high scores.",
    icons: MEDAL_PLACES.map((place) => ({
      name: `place ${place}`,
      render: (className) => <Medal place={place} className={className} />,
    })),
  },
  {
    title: "River Crossing",
    source: "src/features/river-crossing/components/ItemPicture.tsx",
    note: "The captain and everyone who sails, as large as in the game. Fox and cat are the players' faces.",
    isLarge: true,
    icons: [
      ...(["light", "rain", "snow"] as const).map((outfit) => ({
        name: `captain, ${outfit}`,
        render: (className: string) => (
          <Captain outfit={outfit} className={className} />
        ),
      })),
      ...(Object.keys(ITEM_SEATS) as ItemKind[]).map((kind) => ({
        name: kind,
        isWide: ITEM_SEATS[kind] === 2,
        render: (className: string) => (
          <ItemPicture kind={kind} className={className} />
        ),
      })),
    ],
  },
  {
    title: "River Crossing's rules",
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
    title: "Find 5 Mistakes",
    source: "src/features/find-mistakes/components/Tile.tsx",
    note: "The shapes on the two screens, on the screens' pale background.",
    icons: Array.from({ length: VALUE_COUNT }, (_, value) => ({
      name: `value ${value}`,
      render: (className) => (
        <span
          className={cn(
            "grid place-items-center rounded-sm bg-sky-50",
            className,
          )}
        >
          <Tile value={value} />
        </span>
      ),
    })),
  },
  {
    title: "Treasure Dig",
    source: "src/features/treasure-dig/components/Chest.tsx",
    note: "The treasure.",
    icons: [
      {
        name: "chest",
        render: (className) => <Chest className={className} />,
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
 * /_debug/icons: every icon in the app at two sizes. Art that is part of a
 * board (the river, the boat, the rings around mistakes) is left out.
 * Developer-only, so plain English.
 */
export function IconsPage() {
  return (
    <div className="flex flex-col gap-8">
      <meta name="robots" content="noindex" />
      <div className="flex flex-col gap-1">
        <Link
          to={paths.debug}
          className="self-start text-sm text-subtle underline underline-offset-4 hover:text-foreground"
        >
          All debug pages
        </Link>
        <h2 className="text-2xl font-bold tracking-tight text-heading">
          Icons
        </h2>
      </div>
      {GROUPS.map(({ title, source, note, isLarge, icons }) => (
        <section key={title} className="flex flex-col gap-3">
          <div className="flex flex-col gap-0.5">
            <h3 className="text-lg font-bold text-heading">{title}</h3>
            <p className="text-sm text-subtle">{note}</p>
            <code className="text-xs break-all text-subtle">{source}</code>
          </div>
          <ul
            className={cn(
              "grid gap-3",
              isLarge
                ? "grid-cols-[repeat(auto-fill,minmax(10.5rem,1fr))]"
                : "grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))]",
            )}
          >
            {icons.map(({ name, render, isWide }) => (
              <li
                key={name}
                className={cn(
                  "flex flex-col gap-2 rounded-lg bg-card p-3",
                  // Narrower windows have one column, wide enough for it.
                  isWide && "min-[25rem]:col-span-2",
                )}
              >
                <div className="flex items-center gap-4 text-heading">
                  {(isLarge ? LARGE_SIZE_CLASSES : SIZE_CLASSES).map(
                    (sizeClass) => (
                      <span key={sizeClass} className="contents">
                        {render(cn("shrink-0", sizeClass))}
                      </span>
                    ),
                  )}
                </div>
                <span className="text-sm font-semibold text-heading">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
