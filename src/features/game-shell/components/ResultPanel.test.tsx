import { useHighScores } from "@/features/game-shell/highScores";
import { i18n } from "@/i18n";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { HighScoreBoard } from "./HighScoreBoard";
import { ResultPanel } from "./ResultPanel";

const GAME_ID = 1_000;

function renderFinishedGame({ isWon }: { isWon: boolean }) {
  const onPlayAgain = vi.fn<() => void>();
  render(
    <MemoryRouter>
      <ResultPanel
        game="treasureDig"
        level={0}
        gameId={GAME_ID}
        isWon={isWon}
        run={{ steps: 3, elapsedMs: 5_000 }}
        onPlayAgain={onPlayAgain}
      />
      <HighScoreBoard game="treasureDig" level={0} currentGameId={GAME_ID} />
    </MemoryRouter>,
  );

  return { onPlayAgain };
}

const playAgain = () =>
  screen.queryByRole("button", { name: i18n.t("result.playAgain") });

beforeEach(() => {
  useHighScores.setState({ lists: {}, lastAnimal: null });
});

test("a win is saved with one tap on an animal", async () => {
  renderFinishedGame({ isWon: true });

  await userEvent.click(
    screen.getByRole("button", { name: i18n.t("animals.frog") }),
  );

  const list = screen.getByRole("list");
  expect(within(list).getByText(i18n.t("animals.frog"))).toBeInTheDocument();
  expect(
    within(list).getByText(i18n.t("highScores.steps", { count: 3 })),
  ).toBeInTheDocument();
  expect(playAgain()).toBeInTheDocument();
});

test("a win can be played again without picking an animal", async () => {
  const { onPlayAgain } = renderFinishedGame({ isWon: true });

  await userEvent.click(playAgain()!);

  expect(onPlayAgain).toHaveBeenCalledOnce();
  expect(useHighScores.getState().lists).toEqual({});
});

test("the last animal picked is offered first", () => {
  useHighScores.setState({ lastAnimal: "turtle" });
  renderFinishedGame({ isWon: true });

  const [first] = screen.getAllByRole("button");
  expect(first).toHaveAccessibleName(i18n.t("animals.turtle"));
});

test.each([true, false])("leads home once over (won: %s)", (isWon) => {
  renderFinishedGame({ isWon });

  expect(
    screen.getByRole("link", { name: i18n.t("nav.home") }),
  ).toBeInTheDocument();
});

test("a loss offers no animals, only to go on", async () => {
  const { onPlayAgain } = renderFinishedGame({ isWon: false });

  expect(
    screen.queryByRole("button", { name: i18n.t("animals.penguin") }),
  ).not.toBeInTheDocument();
  await userEvent.click(playAgain()!);
  expect(onPlayAgain).toHaveBeenCalledOnce();
});
