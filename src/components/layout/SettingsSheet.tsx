import { isLocalhost } from "@/app/isLocalhost";
import { paths } from "@/app/paths";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { TitleButton } from "@/features/game-shell/components/TitleButton";
import {
  isMotionReducedByDevice,
  MIN_SOUND_VOLUME,
  useSettings,
} from "@/features/game-shell/settings";
import {
  loadAnimalSounds,
  loadSounds,
  nextClip,
  pickTapSound,
  playClip,
  VOICE_CLIPS,
  WATER_CLIPS,
  WATER_GAIN,
  WIN_CLIP,
} from "@/features/game-shell/sound";
import { getIntlLocale } from "@/i18n/languages";
import { LanguageSelect } from "@/i18n/LanguageSelect";
import { cn } from "@/utils/cn";
import {
  CirclePause,
  CirclePlay,
  LifeBuoy,
  Lightbulb,
  LightbulbOff,
  Lock,
  LockOpen,
  MonitorSmartphone,
  Moon,
  Music,
  PawPrint,
  Settings,
  Sun,
  Volume2,
  VolumeX,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { Direction } from "radix-ui";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { DeleteProgress } from "./DeleteProgress";

const REPO_URL = "https://github.com/kunukn/puzzle-games";

type Props = {
  /* Only the icon at every width, like the other buttons in a game's top row. */
  isCompact?: boolean;
  /* On the page of a game whose sounds come in groups: adds a switch for each. */
  hasSoundGroups?: boolean;
  /* On the page of a game whose scene keeps moving: adds the switch that stops it. */
  hasAnimationsSwitch?: boolean;
  /* On the page of a game with hints: adds the choice of when they come. */
  hasHints?: boolean;
  /* On the page of a game that locks levels: adds the switch that opens them. */
  hasLevelLocks?: boolean;
  /* Deletes the progress of this page's game, or of all: adds the button for it. */
  onDeleteProgress?: () => void;
  /* Asked first; by default the question for one game. */
  deleteQuestion?: string;
};

/* App settings in a side drawer (shadcn Sheet). */
export function SettingsSheet({
  isCompact = false,
  hasSoundGroups = false,
  hasAnimationsSwitch = false,
  hasHints = false,
  hasLevelLocks = false,
  onDeleteProgress,
  deleteQuestion,
}: Props) {
  const { t } = useTranslation();
  const isSoundEnabled = useSettings((state) => state.isSoundEnabled);
  const setSoundEnabled = useSettings((state) => state.setSoundEnabled);
  const areAllLevelsOpen = useSettings((state) => state.areAllLevelsOpen);
  const setAllLevelsOpen = useSettings((state) => state.setAllLevelsOpen);
  // Slide in from the inline end, the side the settings button sits on.
  const side = Direction.useDirection() === "rtl" ? "left" : "right";
  const trigger = useRef<HTMLButtonElement>(null);
  const isUsingKeyboard = useRef(false);

  function notePointer() {
    isUsingKeyboard.current = false;
  }

  return (
    <Sheet>
      <SheetTrigger ref={trigger} asChild>
        {isCompact ? (
          <TitleButton label={t("common.settings")}>
            <Settings aria-hidden />
          </TitleButton>
        ) : (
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
        )}
      </SheetTrigger>
      <SheetContent
        side={side}
        closeLabel={t("common.close")}
        // iPadOS opens a <select> when it gets focus; start on the panel instead.
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          (event.currentTarget as HTMLElement).focus();
        }}
        onKeyDownCapture={() => {
          isUsingKeyboard.current = true;
        }}
        onPointerDownCapture={notePointer}
        onPointerDownOutside={notePointer}
        /*
         * Radix gives the focus back to the button. Safari then draws the focus
         * ring, also after a tap, if the <select> was used: so without the ring,
         * unless the sheet was closed with the keyboard.
         */
        onCloseAutoFocus={(event) => {
          if (isUsingKeyboard.current) return;

          event.preventDefault();
          trigger.current?.focus({ preventScroll: true, focusVisible: false });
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
          <SwitchRow
            id="settings-sound"
            label={t("common.sound")}
            Icon={isSoundEnabled ? Volume2 : VolumeX}
            isOn={isSoundEnabled}
            onChange={setSoundEnabled}
          />
          <VolumeRow />
          {hasSoundGroups && <SoundGroups />}
          <ThemeChoice />
          {hasAnimationsSwitch && <AnimationsRow />}
          {hasHints && <HintChoice />}
          {hasLevelLocks && (
            <SwitchRow
              id="settings-all-levels"
              label={t("common.openAllLevels")}
              Icon={areAllLevelsOpen ? LockOpen : Lock}
              isOn={areAllLevelsOpen}
              onChange={setAllLevelsOpen}
            />
          )}
          {onDeleteProgress && (
            <div className="border-t border-border pt-6">
              <DeleteProgress
                question={deleteQuestion ?? t("common.deleteProgress.question")}
                onDelete={onDeleteProgress}
              />
            </div>
          )}
          {isLocalhost && (
            <Link
              to={paths.debug}
              className="self-start text-sm text-subtle underline underline-offset-4 hover:text-foreground"
            >
              Debug pages
            </Link>
          )}
        </div>
        <SheetFooter className="text-xs text-subtle">
          <AppVersion />
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 self-start py-1 hover:text-foreground"
          >
            <GitHubIcon className="size-4" />
            {t("common.sourceCode")}{" "}
            <span className="sr-only">{t("common.opensInNewTab")}</span>
          </a>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

/*
 * When the running app was built, and from which commit: tells whether a device
 * has the latest version (0010). No word before it, as it's not for players.
 */
function AppVersion() {
  const { i18n } = useTranslation();
  const buildTime = import.meta.env.VITE_BUILD_TIME;
  const commitHash = import.meta.env.VITE_COMMIT_HASH;
  if (!buildTime) return null;

  const date = new Intl.DateTimeFormat(getIntlLocale(i18n.language), {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(buildTime));

  return (
    <p>
      <time dateTime={buildTime}>{date}</time>
      {commitHash && (
        <>
          {" · "}
          <span dir="ltr">{commitHash}</span>
        </>
      )}
    </p>
  );
}

/*
 * What can be left out of a game's sounds (0006). Turning one on plays a sample
 * of it, so that nobody has to read what it is.
 */
function SoundGroups() {
  const { t } = useTranslation();
  const isSoundEnabled = useSettings((state) => state.isSoundEnabled);
  const hasAnimals = useSettings((state) => state.areAnimalSoundsEnabled);
  const setAnimals = useSettings((state) => state.setAnimalSoundsEnabled);
  const hasWater = useSettings((state) => state.isWaterSoundEnabled);
  const setWater = useSettings((state) => state.setWaterSoundEnabled);
  const hasTunes = useSettings((state) => state.areTunesEnabled);
  const setTunes = useSettings((state) => state.setTunesEnabled);

  useEffect(() => {
    // The game doesn't load the animals while they are left out.
    if (isSoundEnabled) loadAnimalSounds();
  }, [isSoundEnabled]);

  return (
    /* The negative margin: the slider above has room of its own. */
    <fieldset className="-mt-3 flex flex-col gap-4 ps-4">
      <legend className="sr-only">{t("common.sound")}</legend>
      <SwitchRow
        id="settings-sound-animals"
        label={t("common.soundAnimals")}
        Icon={PawPrint}
        isOn={hasAnimals}
        isDisabled={!isSoundEnabled}
        onChange={(isOn) => {
          setAnimals(isOn);
          if (isOn) playClip({ clip: nextClip(VOICE_CLIPS.sheep), gain: 0.8 });
        }}
      />
      <SwitchRow
        id="settings-sound-water"
        label={t("common.soundWater")}
        Icon={Waves}
        isOn={hasWater}
        isDisabled={!isSoundEnabled}
        onChange={(isOn) => {
          setWater(isOn);
          if (isOn) playClip({ clip: nextClip(WATER_CLIPS), gain: WATER_GAIN });
        }}
      />
      <SwitchRow
        id="settings-sound-tunes"
        label={t("common.soundTunes")}
        Icon={Music}
        isOn={hasTunes}
        isDisabled={!isSoundEnabled}
        onChange={(isOn) => {
          setTunes(isOn);
          if (isOn) playClip({ clip: WIN_CLIP, gain: 0.8 });
        }}
      />
    </fieldset>
  );
}

type ChoiceOptionProps = {
  /* Shared by the options of one choice. */
  name: string;
  label: string;
  Icon: LucideIcon;
  isChosen: boolean;
  onChoose: () => void;
};

/* A native radio, styled like the chapters in River Crossing's level map. */
function ChoiceOption({
  name,
  label,
  Icon,
  isChosen,
  onChoose,
}: ChoiceOptionProps) {
  return (
    <label
      // relative: keeps the hidden radio here, so focus can't scroll.
      className="relative flex min-h-14 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg px-1 py-1.5 text-center text-sm font-medium text-subtle transition-colors [-webkit-tap-highlight-color:transparent] hover:bg-secondary has-checked:bg-selected has-checked:text-heading has-focus-visible:outline-3 has-focus-visible:outline-ring"
    >
      <input
        type="radio"
        name={name}
        checked={isChosen}
        onChange={onChoose}
        className="sr-only"
      />
      <Icon aria-hidden className="size-5" />
      {label}
    </label>
  );
}

/* Light, dark, or whatever the device uses; for the whole app (useTheme.ts). */
function ThemeChoice() {
  const { t } = useTranslation();
  const theme = useSettings((state) => state.theme);
  const setTheme = useSettings((state) => state.setTheme);

  return (
    <fieldset>
      <legend className="mb-2 font-medium">{t("common.theme")}</legend>
      <div className="grid grid-cols-3 gap-1">
        <ChoiceOption
          name="settings-theme"
          label={t("common.themeDevice")}
          Icon={MonitorSmartphone}
          isChosen={theme === "device"}
          onChoose={() => setTheme("device")}
        />
        <ChoiceOption
          name="settings-theme"
          label={t("common.themeLight")}
          Icon={Sun}
          isChosen={theme === "light"}
          onChoose={() => setTheme("light")}
        />
        <ChoiceOption
          name="settings-theme"
          label={t("common.themeDark")}
          Icon={Moon}
          isChosen={theme === "dark"}
          onChoose={() => setTheme("dark")}
        />
      </div>
    </fieldset>
  );
}

/* Whether the light bulb never comes, comes late, or is always there (0008). */
function HintChoice() {
  const { t } = useTranslation();
  const hintMode = useSettings((state) => state.hintMode);
  const setHintMode = useSettings((state) => state.setHintMode);

  return (
    <fieldset>
      <legend className="mb-2 font-medium">{t("common.hints")}</legend>
      <div className="grid grid-cols-3 gap-1">
        <ChoiceOption
          name="settings-hints"
          label={t("common.hintsOff")}
          Icon={LightbulbOff}
          isChosen={hintMode === "off"}
          onChoose={() => setHintMode("off")}
        />
        <ChoiceOption
          name="settings-hints"
          label={t("common.hintsWhenStuck")}
          Icon={LifeBuoy}
          isChosen={hintMode === "whenStuck"}
          onChoose={() => setHintMode("whenStuck")}
        />
        <ChoiceOption
          name="settings-hints"
          label={t("common.hintsAlways")}
          Icon={Lightbulb}
          isChosen={hintMode === "always"}
          onChoose={() => setHintMode("always")}
        />
      </div>
    </fieldset>
  );
}

/* One volume for every game. A tap sounds once a new one is chosen (0006). */
function VolumeRow() {
  const { t, i18n } = useTranslation();
  const isSoundEnabled = useSettings((state) => state.isSoundEnabled);
  const soundVolume = useSettings((state) => state.soundVolume);
  const setSoundVolume = useSettings((state) => state.setSoundVolume);
  const slider = useRef<HTMLInputElement>(null);
  const percent = new Intl.NumberFormat(getIntlLocale(i18n.language), {
    style: "percent",
  }).format(soundVolume / 100);

  useEffect(() => {
    // The landing page has no sounds of its own.
    if (isSoundEnabled) loadSounds();
  }, [isSoundEnabled]);

  useEffect(() => {
    const input = slider.current;
    const playSample = () => playClip(pickTapSound(0));
    // React's onChange fires all the way; the native event only on letting go.
    input?.addEventListener("change", playSample);

    return () => input?.removeEventListener("change", playSample);
  }, []);

  return (
    <div className="flex flex-col">
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor="settings-volume" className="font-medium">
          {t("common.volume")}
        </label>
        {/* Screen readers get it from the slider. */}
        <span
          aria-hidden
          className={cn(
            "text-sm text-subtle tabular-nums",
            !isSoundEnabled && "opacity-50",
          )}
        >
          {percent}
        </span>
      </div>
      <input
        ref={slider}
        id="settings-volume"
        type="range"
        min={MIN_SOUND_VOLUME}
        max={100}
        step={10}
        value={soundVolume}
        disabled={!isSoundEnabled}
        onChange={(event) => setSoundVolume(event.target.valueAsNumber)}
        aria-valuetext={percent}
        className="h-11 w-full cursor-pointer accent-primary disabled:cursor-default disabled:opacity-50"
      />
    </div>
  );
}

/*
 * Shown as off, and locked, when the device asks for reduced motion: the
 * switch can't undo that. Its own component, so that the device is asked each
 * time the sheet opens.
 */
function AnimationsRow() {
  const { t } = useTranslation();
  const areAnimationsEnabled = useSettings(
    (state) => state.areAnimationsEnabled,
  );
  const setAnimationsEnabled = useSettings(
    (state) => state.setAnimationsEnabled,
  );
  const isLockedOff = isMotionReducedByDevice();
  const isOn = areAnimationsEnabled && !isLockedOff;

  return (
    <SwitchRow
      id="settings-animations"
      label={t("common.animations")}
      Icon={isOn ? CirclePlay : CirclePause}
      isOn={isOn}
      isDisabled={isLockedOff}
      onChange={setAnimationsEnabled}
    />
  );
}

type SwitchRowProps = {
  id: string;
  label: string;
  Icon: LucideIcon;
  isOn: boolean;
  isDisabled?: boolean;
  onChange: (isOn: boolean) => void;
};

/* The label fills the row, so a tap on the word or the icon toggles too. */
function SwitchRow({
  id,
  label,
  Icon,
  isOn,
  isDisabled,
  onChange,
}: SwitchRowProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <label
        htmlFor={id}
        className={cn(
          "flex flex-1 items-center justify-between gap-2 font-medium",
          isDisabled && "opacity-50",
        )}
      >
        {label}
        <Icon aria-hidden className="size-5 shrink-0 text-subtle" />
      </label>
      <Switch
        id={id}
        checked={isOn}
        disabled={isDisabled}
        onCheckedChange={onChange}
      />
    </div>
  );
}
