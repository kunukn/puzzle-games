import { DifficultyPicker } from "@/features/game-shell/components/DifficultyPicker";
import { GameLayout } from "@/features/game-shell/components/GameLayout";
import { HelpButton } from "@/features/game-shell/components/HelpButton";
import { HighScoreBoard } from "@/features/game-shell/components/HighScoreBoard";
import { ResultPanel } from "@/features/game-shell/components/ResultPanel";
import { useState } from "react";

/* Grid size per level of the stand-in board, to see the board grow. */
const GRID_SIZES = [4, 6, 8];

type Status =
  | { kind: "playing" }
  | { kind: "over"; isWon: boolean; steps: number; elapsedMs: number };

/*
 * /_debug/game-shell: the shared game layout with a stand-in board and
 * buttons that end the game, to try the level picker, result panel and high
 * scores without a real game. Developer-only, so plain English.
 */
export function GameShellPage() {
  const [level, setLevel] = useState(0);
  const [gameId, setGameId] = useState(() => Date.now());
  const [status, setStatus] = useState<Status>({ kind: "playing" });
  const size = GRID_SIZES[level];

  function newGame(nextLevel = level) {
    setLevel(nextLevel);
    setGameId(Date.now());
    setStatus({ kind: "playing" });
  }

  function finish(isWon: boolean, steps: number) {
    setStatus({ kind: "over", isWon, steps, elapsedMs: Date.now() - gameId });
  }

  return (
    <>
      <meta name="robots" content="noindex" />
      <GameLayout
        title="Game shell (debug)"
        help={
          <HelpButton title="Game shell (debug)">
            <p>Stand-in board: use the buttons to win or lose.</p>
          </HelpButton>
        }
        difficultyPicker={
          <DifficultyPicker
            levels={GRID_SIZES.length}
            value={level}
            onChange={newGame}
            name="level"
          />
        }
        board={
          <div
            className="grid aspect-square gap-1 rounded-2xl bg-amber-300 p-2"
            style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: size * size }, (_, index) => (
              <div key={index} className="rounded-md bg-amber-100" />
            ))}
          </div>
        }
        dock={
          status.kind === "playing" ? (
            <div className="flex justify-center gap-2">
              {[3, 7].map((steps) => (
                <button
                  key={steps}
                  type="button"
                  onClick={() => finish(true, steps)}
                  className="rounded-lg bg-success px-3 py-2 font-semibold text-card"
                >
                  Win in {steps}
                </button>
              ))}
              <button
                type="button"
                onClick={() => finish(false, 10)}
                className="rounded-lg bg-destructive px-3 py-2 font-semibold text-card"
              >
                Lose
              </button>
            </div>
          ) : (
            <ResultPanel
              game="debug"
              level={level}
              gameId={gameId}
              isWon={status.isWon}
              run={{ steps: status.steps, elapsedMs: status.elapsedMs }}
              onPlayAgain={() => newGame()}
            />
          )
        }
        highScores={
          <HighScoreBoard game="debug" level={level} currentGameId={gameId} />
        }
      />
    </>
  );
}
