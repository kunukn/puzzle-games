import { GameStageTag } from "@/features/game-shell/components/GameStageTag";
import type { GameStage } from "@/features/landing/games";
import { cn } from "@/utils/cn";
import type { ReactNode } from "react";

type Props = {
  title: string;
  /* Left out by finished games. */
  stage?: GameStage;
  /* The "?" button beside the title: a HelpButton with the game's rules. */
  help: ReactNode;
  /* A button on the other side of the title, for a game with more to look up. */
  catalog?: ReactNode;
  /* A TitleButton after the "?". */
  titleAction?: ReactNode;
  difficultyPicker: ReactNode;
  board: ReactNode;
  /* A game's controls while playing, its ResultPanel once over; always with a HomeButton. */
  dock: ReactNode;
  /* Left out by games that keep no list, such as ones with fixed levels. */
  highScores?: ReactNode;
  /* Lets the board use the full page width; the rest stays a column. */
  isWide?: boolean;
  /* Off while the board has its own controls, which the dock would cover. */
  isDockSticky?: boolean;
};

/*
 * Every game's page, top to bottom: title with a "?" button, level picker,
 * board, dock, high scores. The dock sticks to the bottom of the screen while the board
 * is taller than the window, so the controls stay in reach.
 */
export function GameLayout({
  title,
  stage,
  help,
  catalog,
  titleAction,
  difficultyPicker,
  board,
  dock,
  highScores,
  isWide = false,
  isDockSticky = true,
}: Props) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-md flex-col gap-4 short:gap-2",
        isWide ? "md:max-w-none" : "desk:max-w-lg",
      )}
    >
      {/*
       * Side columns of equal width keep the title centred, as long as it
       * leaves room for the buttons; then it moves aside or wraps. The first is
       * never narrower than a button, so that a long title stays put when the
       * catalog's comes in.
       */}
      <div className="mx-auto grid w-full max-w-lg grid-cols-[minmax(2.5rem,1fr)_auto_minmax(min-content,1fr)] items-center gap-2">
        {catalog && <div className="justify-self-start">{catalog}</div>}
        <div className="col-start-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <h1 className="text-center text-xl leading-tight font-bold text-heading">
            {title}
          </h1>
          {stage && <GameStageTag stage={stage} />}
        </div>
        <div className="flex justify-self-start">
          {help}
          {titleAction}
        </div>
      </div>
      <div className="mx-auto w-full max-w-lg">{difficultyPicker}</div>
      {board}
      {/* The negative margin cancels Layout's inline padding (px-4). */}
      <div className={cn("-mx-4", isDockSticky && "dock sticky bottom-0")}>
        <div className="dock-surface px-4 pt-3 pb-4 short:pt-1">{dock}</div>
      </div>
      {highScores && (
        <div className="mx-auto w-full max-w-lg">{highScores}</div>
      )}
    </div>
  );
}
