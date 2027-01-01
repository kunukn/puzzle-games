import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { TitleButton } from "@/features/game-shell/components/TitleButton";
import { CAST, type ItemKind } from "@/features/river-crossing/engine/cast";
import { sortKinds } from "@/features/river-crossing/sortKinds";
import { cn } from "@/utils/cn";
import { BookOpen } from "lucide-react";
import { Direction } from "radix-ui";
import { useState, type SVGProps } from "react";
import { useTranslation } from "react-i18next";
import { Captain } from "./Captain";
import { ItemPicture } from "./ItemPicture";
import { CharacterFacts, type Character } from "./RuleExplanation";

const CHARACTERS: readonly Character[] = [
  "captain",
  ...sortKinds(Object.keys(CAST) as ItemKind[]),
];

/*
 * A book with everyone in the game, also those of later levels (0001). Its
 * button is at the end of the top row, so it slides in from that side.
 */
export function CharacterCatalog() {
  const { t } = useTranslation();
  const side = Direction.useDirection() === "rtl" ? "left" : "right";

  return (
    <Sheet>
      <SheetTrigger asChild>
        <TitleButton
          label={t("riverCrossing.catalog")}
          className="motion-safe:animate-pop"
        >
          <BookOpen aria-hidden />
        </TitleButton>
      </SheetTrigger>
      <SheetContent
        side={side}
        closeLabel={t("common.close")}
        // The sheet's own width is set per side, so it takes the same to win.
        className="gap-0 overflow-y-auto overscroll-contain border-border data-[side=left]:w-full data-[side=right]:w-full"
      >
        <SheetHeader>
          <SheetTitle className="text-xl font-bold">
            {t("riverCrossing.catalog")}
          </SheetTitle>
          {/* Radix wants a description for the dialog; hidden visually. */}
          <SheetDescription className="sr-only">
            {t("riverCrossing.catalog")}
          </SheetDescription>
        </SheetHeader>
        <Characters />
      </SheetContent>
    </Sheet>
  );
}

/* The sheet unmounts it on closing, so it always opens on the captain. */
function Characters() {
  const { t } = useTranslation();
  const [shown, setShown] = useState<Character>("captain");

  function nameOf(character: Character) {
    return character === "captain"
      ? t("riverCrossing.captain")
      : t(`riverCrossing.items.${character}`);
  }

  return (
    <div className="flex flex-col gap-4 px-4 pb-6">
      {/* Native radios: arrow keys for free, as in LevelMap. */}
      <fieldset className="grid grid-cols-5 gap-2">
        <legend className="sr-only">{t("riverCrossing.catalog")}</legend>
        {CHARACTERS.map((character) => (
          <label
            key={character}
            title={nameOf(character)}
            // relative: keeps the hidden radio here, so focus can't scroll.
            className={cn(
              "relative cursor-pointer rounded-full transition [-webkit-tap-highlight-color:transparent] hover:brightness-110 active:scale-95 has-checked:ring-4 has-checked:ring-warning has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-ring",
              character !== "captain" &&
                CAST[character].seats === 2 &&
                "col-span-2",
            )}
          >
            <input
              type="radio"
              name="riverCrossing-character"
              checked={character === shown}
              onChange={() => setShown(character)}
              aria-label={nameOf(character)}
              className="sr-only"
            />
            <CharacterPicture character={character} className="w-full" />
          </label>
        ))}
      </fieldset>
      <section
        aria-live="polite"
        className="flex flex-col gap-4 border-t border-border pt-4"
      >
        <div className="flex items-center gap-4">
          <CharacterPicture
            key={shown}
            character={shown}
            className="h-20 shrink-0 motion-safe:animate-pop"
          />
          <h3 className="text-xl font-bold text-heading">{nameOf(shown)}</h3>
        </div>
        <CharacterFacts character={shown} />
      </section>
    </div>
  );
}

type PictureProps = SVGProps<SVGSVGElement> & { character: Character };

function CharacterPicture({ character, ...props }: PictureProps) {
  return character === "captain" ? (
    <Captain {...props} />
  ) : (
    <ItemPicture kind={character} {...props} />
  );
}
