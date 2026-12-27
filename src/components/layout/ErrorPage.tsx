import { AnimalFace } from "@/features/game-shell/components/AnimalFace";
import { GameButton } from "@/features/game-shell/components/GameButton";
import { HomeButton } from "@/features/game-shell/components/HomeButton";
import { RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";

/*
 * Shown instead of the page when it crashes or its code can't be fetched, for
 * example after a new version came out. Only a full reload fixes the latter,
 * and a game that is saved carries on after it (0009). React Router has
 * already written the error to the console.
 */
export function ErrorPage() {
  const { t } = useTranslation();

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-6 px-4 py-8">
      <AnimalFace animal="panda" className="size-32" />
      <h1 role="alert" className="text-center text-xl font-bold text-heading">
        {t("error.title")}
      </h1>
      <div className="flex items-center gap-4">
        <HomeButton />
        <GameButton
          variant="main"
          label={t("error.tryAgain")}
          onClick={() => window.location.reload()}
        >
          <RotateCcw aria-hidden />
        </GameButton>
      </div>
    </main>
  );
}
