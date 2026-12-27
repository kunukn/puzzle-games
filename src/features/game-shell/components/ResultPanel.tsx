import { ANIMALS, type Animal } from "@/features/game-shell/animals";
import {
  qualifies,
  useHighScoreList,
  useHighScores,
  type RunResult,
  type ScoreGame,
} from "@/features/game-shell/highScores";
import { cn } from "@/utils/cn";
import { PartyPopper, RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";
import { AnimalFace } from "./AnimalFace";
import { GameButton } from "./GameButton";
import { HomeButton } from "./HomeButton";
import { StepDots } from "./StepDots";

type Props = {
  game: ScoreGame;
  level: number;
  /* The finished game: its id (start time) and result. */
  gameId: number;
  isWon: boolean;
  run: RunResult;
  onPlayAgain: () => void;
};

/*
 * The dock's content once a game ends. A win that makes the list asks "who
 * are you?" with animal faces: one tap saves, no typing. The last animal
 * picked comes first and is ringed, so a returning child spots it quickly.
 * Playing again without picking one is fine: that game just isn't saved.
 */
export function ResultPanel({
  game,
  level,
  gameId,
  isWon,
  run,
  onPlayAgain,
}: Props) {
  const { t } = useTranslation();
  const entries = useHighScoreList(game, level);
  const lastAnimal = useHighScores((state) => state.lastAnimal);
  const addEntry = useHighScores((state) => state.addEntry);
  const isSaved = entries.some((entry) => entry.id === gameId);
  const canSave = isWon && !isSaved && qualifies(entries, run);
  const animals = lastAnimal
    ? [
        lastAnimal,
        ...ANIMALS.map(({ key }) => key).filter((key) => key !== lastAnimal),
      ]
    : ANIMALS.map(({ key }) => key);

  function save(animal: Animal) {
    addEntry(game, level, { id: gameId, animal, ...run });
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="flex items-center gap-2 text-2xl font-bold text-heading">
        {isWon && <PartyPopper aria-hidden className="size-7 text-warning" />}
        {t(isWon ? "result.won" : "result.lost")}
      </p>
      {isWon && <StepDots steps={run.steps} />}
      {canSave && (
        <fieldset className="flex flex-col items-center gap-2">
          <legend className="mb-2 text-center font-semibold text-subtle">
            {t("result.whoAreYou")}
          </legend>
          <div className="grid grid-cols-4 gap-2">
            {animals.map((animal) => (
              <button
                key={animal}
                type="button"
                onClick={() => save(animal)}
                aria-label={t(`animals.${animal}`)}
                title={t(`animals.${animal}`)}
                className={cn(
                  "grid size-14 place-items-center rounded-2xl bg-card p-1.5 transition [-webkit-tap-highlight-color:transparent] hover:bg-control focus-visible:outline-3 focus-visible:outline-ring active:scale-90",
                  animal === lastAnimal && "ring-3 ring-warning",
                )}
              >
                <AnimalFace animal={animal} className="size-full" />
              </button>
            ))}
          </div>
        </fieldset>
      )}
      <div className="flex items-center gap-2">
        <HomeButton />
        <GameButton
          variant="main"
          label={t("result.playAgain")}
          onClick={onPlayAgain}
        >
          <RotateCcw aria-hidden />
        </GameButton>
      </div>
    </div>
  );
}
