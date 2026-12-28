import { GameButton } from "@/features/game-shell/components/GameButton";
import { HomeButton } from "@/features/game-shell/components/HomeButton";
import { LEVELS } from "@/features/treasure-dig/logic";
import { RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";
import { DigsLeft } from "./DigsLeft";

type Props = { level: number; digs: number; onNewGame: () => void };

/*
 * The dock while playing: the digs left, quit and new game. As tall as the
 * result that replaces it, so the map stays put.
 */
export function Controls({ level, digs, onNewGame }: Props) {
  const { t } = useTranslation();

  return (
    <div className="mx-auto flex min-h-16 max-w-lg items-center justify-between gap-2">
      <DigsLeft used={digs} max={LEVELS[level].maxDigs} />
      <div className="flex shrink-0 gap-2">
        <HomeButton />
        <GameButton
          variant="secondary"
          label={t("treasureDig.newGame")}
          onClick={onNewGame}
        >
          <RotateCcw aria-hidden />
        </GameButton>
      </div>
    </div>
  );
}
