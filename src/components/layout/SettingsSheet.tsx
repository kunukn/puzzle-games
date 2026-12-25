import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { useSettings } from "@/features/game-shell/settings";
import { LanguageSelect } from "@/i18n/LanguageSelect";
import { Settings, Volume2, VolumeX } from "lucide-react";
import { Direction } from "radix-ui";
import { useTranslation } from "react-i18next";
import { DeleteProgress } from "./DeleteProgress";

/*
 * App settings in a side drawer (shadcn Sheet). The colours follow the
 * device's light or dark setting.
 */
export function SettingsSheet() {
  const { t } = useTranslation();
  const isSoundEnabled = useSettings((state) => state.isSoundEnabled);
  const setSoundEnabled = useSettings((state) => state.setSoundEnabled);
  const SoundIcon = isSoundEnabled ? Volume2 : VolumeX;
  // Slide in from the inline end, the side the settings button sits on.
  const side = Direction.useDirection() === "rtl" ? "left" : "right";

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon-lg"
          aria-label={t("common.settings")}
          title={t("common.settings")}
          // The label shows from an iPad mini (744px) up, else only the icon.
          className="text-subtle hover:text-foreground min-[46.5rem]:w-auto min-[46.5rem]:gap-1.5 min-[46.5rem]:px-2.5"
        >
          <Settings aria-hidden className="size-5" />
          <span className="hidden min-[46.5rem]:inline">
            {t("common.settings")}
          </span>
        </Button>
      </SheetTrigger>
      <SheetContent
        side={side}
        closeLabel={t("common.close")}
        // iPadOS opens a <select> when it gets focus; start on the panel instead.
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          (event.currentTarget as HTMLElement).focus();
        }}
        // The panel takes focus only to keep it off the <select>: no ring on it.
        className="w-80 overflow-y-auto overscroll-contain border-border outline-none"
      >
        <SheetHeader>
          <SheetTitle className="text-xl font-bold">
            {t("common.settings")}
          </SheetTitle>
          {/* Radix wants a description for the dialog; hidden visually. */}
          <SheetDescription className="sr-only">
            {t("common.settings")}
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-6 px-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="settings-language" className="font-medium">
              {t("common.language")}
            </label>
            <LanguageSelect id="settings-language" />
          </div>
          <div className="flex items-center justify-between gap-3">
            <label
              htmlFor="settings-sound"
              className="flex flex-1 items-center justify-between gap-2 font-medium"
            >
              {t("common.sound")}
              <SoundIcon aria-hidden className="size-5 text-subtle" />
            </label>
            <Switch
              id="settings-sound"
              checked={isSoundEnabled}
              onCheckedChange={setSoundEnabled}
            />
          </div>
          <div className="border-t border-border pt-6">
            <DeleteProgress />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
