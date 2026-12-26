import {
  Captain,
  ItemPicture,
} from "@/features/river-crossing/components/ItemPicture";
import { WarningSign } from "@/features/river-crossing/components/WarningSign";
import { ITEM_SEATS, type ItemKind } from "@/features/river-crossing/logic";
import { cn } from "@/utils/cn";
import { IconGallery, type IconGroup } from "./IconGallery";

const GROUPS: IconGroup[] = [
  {
    title: "Characters",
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
];

/*
 * /_debug/river-crossing/icons: River Crossing's own pictures. The scene (the
 * river, the boat, the visitors) is left out: see river-scenes. Its Lucide
 * icons are at /_debug/icons. Developer-only, so plain English.
 */
export function RiverIconsPage() {
  return <IconGallery title="River Crossing icons" groups={GROUPS} />;
}
