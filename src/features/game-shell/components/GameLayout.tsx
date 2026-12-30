import { SettingsSheet } from "@/components/layout/SettingsSheet";
import { GameStageTag } from "@/features/game-shell/components/GameStageTag";
import { useAnimationsSwitch } from "@/features/game-shell/useAnimationsSwitch";
import type { GameStage } from "@/features/landing/games";
import { cn } from "@/utils/cn";
import type { ReactNode } from "react";

type Props = {
  title: string;
  /* Left out by finished games. */
  stage?: GameStage;
  /* A game's own TitleButton, before all the others. */
  titleAction?: ReactNode;
  /* A TitleButton before the "?", for a game with more to look up. */
  catalog?: ReactNode;
  /* The "?" button: a HelpButton with the game's rules. */
  help: ReactNode;
  levelPicker: ReactNode;
  board: ReactNode;
  /* A game's controls while playing, its result once over; always with a HomeButton. */
  dock: ReactNode;
  /* Lets the board use the full page width; the rest stays a column. */
  isWide?: boolean;
  /* Off while the board has its own controls, which the dock would cover. */
  isDockSticky?: boolean;
  /* The game has animal sounds, so its settings can leave only those out (0006). */
  hasAnimalSounds?: boolean;
  /* The scene keeps moving, so the game's settings have the switch that stops it (0007). */
  hasAnimationsSwitch?: boolean;
  /* The game gives hints, so its settings have the choice of when they come (0008). */
  hasHints?: boolean;
  /* The game locks levels, so its settings have the switch that opens them all. */
  hasLevelLocks?: boolean;
  /* Deletes this game's progress; its settings then have a button for it. */
  onDeleteProgress?: () => void;
};

/*
 * Every game's page, top to bottom: one row with the name, the game's own
 * buttons and the settings, then the level picker, board and dock. The
 * dock sticks to the bottom of the screen while the board is taller than the
 * window, so the controls stay in reach.
 */
export function GameLayout({
  title,
  stage,
  titleAction,
  catalog,
  help,
  levelPicker,
  board,
  dock,
  isWide = false,
  isDockSticky = true,
  hasAnimalSounds = false,
  hasAnimationsSwitch = false,
  hasHints = false,
  hasLevelLocks = false,
  onDeleteProgress,
}: Props) {
  useAnimationsSwitch(hasAnimationsSwitch);

  return (
    /* The negative margin cancels Layout's bottom padding (pb-8), as the dock has its own. */
    <div
      className={cn(
        "mx-auto -mb-8 flex w-full max-w-md flex-col gap-4 short:gap-2",
        isWide ? "md:max-w-none" : "desk:max-w-lg",
      )}
    >
      {/*
       * The name first, so it stays put when a game adds buttons. Two lines of
       * it are as tall as a button, so a long name doesn't make the row taller.
       */}
      <header className="mx-auto flex w-full max-w-lg items-center justify-between gap-1">
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
          <h1 className="text-xl leading-5 font-bold text-heading">{title}</h1>
          {stage && <GameStageTag stage={stage} />}
        </div>
        {/* Room to spare from an iPad mini (744px) up. */}
        <div className="flex shrink-0 min-[46.5rem]:gap-2">
          {titleAction}
          {catalog}
          {help}
          <SettingsSheet
            isCompact
            hasAnimalSounds={hasAnimalSounds}
            hasAnimationsSwitch={hasAnimationsSwitch}
            hasHints={hasHints}
            hasLevelLocks={hasLevelLocks}
            onDeleteProgress={onDeleteProgress}
          />
        </div>
      </header>
      <div className="mx-auto w-full max-w-lg">{levelPicker}</div>
      {board}
      {/* The negative margin cancels Layout's inline padding (px-4). */}
      <div className={cn("-mx-4", isDockSticky && "dock sticky bottom-0")}>
        <div className="dock-surface px-4 pt-3 pb-4 short:pt-1">{dock}</div>
      </div>
    </div>
  );
}
