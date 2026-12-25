import {
  useHighScoreList,
  type ScoreGame,
} from "@/features/game-shell/highScores";
import { cn } from "@/utils/cn";
import { Trophy } from "lucide-react";
import { useTranslation } from "react-i18next";
import { AnimalFace } from "./AnimalFace";
import { isMedalPlace, Medal } from "./Medal";
import { StepDots } from "./StepDots";

type Props = {
  game: ScoreGame;
  level: number;
  /* The game on screen; its entry, once saved, is highlighted. */
  currentGameId: number;
};

/* Medals for the podium; later places show a small number. */
function PlaceMark({ place }: { place: number }) {
  return isMedalPlace(place) ? (
    <Medal place={place} className="size-7" />
  ) : (
    place
  );
}

/* The best games on this level: who played (an animal) and how many steps. */
export function HighScoreBoard({ game, level, currentGameId }: Props) {
  const { t } = useTranslation();
  const entries = useHighScoreList(game, level);

  return (
    <section className="rounded-2xl bg-card p-4">
      <h3 className="mb-3 flex items-center gap-2 text-lg font-bold text-heading">
        <Trophy aria-hidden className="size-6 text-warning" />
        <span className="sr-only">{t("highScores.title")}</span>
      </h3>
      {entries.length === 0 ? (
        <p className="flex justify-center py-4 text-faint">
          <Trophy aria-hidden className="size-12" />
          <span className="sr-only">{t("highScores.empty")}</span>
        </p>
      ) : (
        <ol className="flex flex-col gap-1">
          {entries.map((entry, index) => (
            <li
              key={entry.id}
              className={cn(
                "flex items-center gap-3 rounded-lg px-2 py-1.5",
                entry.id === currentGameId && "bg-warning/20",
              )}
            >
              <span className="grid w-7 shrink-0 place-items-center text-sm text-muted-foreground">
                <PlaceMark place={index + 1} />
                <span className="sr-only">
                  {t("highScores.place", { place: index + 1 })}
                </span>
              </span>
              <AnimalFace animal={entry.animal} className="size-9 shrink-0" />
              <span className="sr-only">{t(`animals.${entry.animal}`)}</span>
              <StepDots steps={entry.steps} />
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
