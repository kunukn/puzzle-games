import { useLevels } from "@/features/game-shell/levels";
import { useSettings } from "@/features/game-shell/settings";
import { useProgress } from "@/features/find-mistakes/progress";
import { i18n } from "@/i18n";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { FindMistakes } from "./FindMistakes";

beforeEach(() => {
  localStorage.clear();
  useLevels.setState(useLevels.getInitialState(), true);
  useProgress.setState(useProgress.getInitialState(), true);
  useSettings.setState(useSettings.getInitialState(), true);
});

function renderGame() {
  render(
    <MemoryRouter>
      <FindMistakes />
    </MemoryRouter>,
  );
}

const button = (name: string | RegExp) => screen.getByRole("button", { name });
/* Up to the time or the difficulty: "Won" also begins the star's words. */
const levelName = (number: number, mark: "none" | "tick" | "star") =>
  new RegExp(
    `^${i18n.t("levels.level", { number })}: ${i18n.t(`findMistakes.mark.${mark}`)}(?=[,.]|$)`,
  );
const nextLevel = () =>
  screen.getAllByRole("button", { name: i18n.t("levels.nextLevel") });

/* The squares of both screens, in the same order. */
function squares() {
  const [first, second] = [1, 2].map((number) =>
    within(
      screen.getByRole("region", {
        name: i18n.t("findMistakes.screen", { number }),
      }),
    ).getAllByRole("button"),
  );

  return first.map((square, index) => ({
    square,
    isMistake:
      square.getAttribute("aria-label") !==
      second[index].getAttribute("aria-label"),
  }));
}

/* Plays as a player does: by comparing the two screens. */
function win({ hasWrongTap = false } = {}) {
  const all = squares();
  const wrong = all.find(({ isMistake }) => !isMistake);
  if (hasWrongTap && wrong) fireEvent.click(wrong.square);

  for (const { square, isMistake } of all) {
    if (isMistake) fireEvent.click(square);
  }
}

test("with levels closed, winning one opens the next", () => {
  useSettings.getState().setAllLevelsOpen(false);
  renderGame();
  expect(nextLevel()[0]).toBeDisabled();

  win();
  expect(screen.getByText(i18n.t("result.won"))).toBeInTheDocument();
  expect(button(levelName(1, "star"))).toBeInTheDocument();

  // The level picker's arrow and the result's big button both lead on.
  const [pickerNext, resultNext] = nextLevel();
  expect(pickerNext).toBeEnabled();
  fireEvent.click(resultNext);
  expect(button(levelName(2, "none"))).toBeInTheDocument();
  expect(button(i18n.t("findMistakes.giveUp"))).toBeInTheDocument();
});

test("a wrong tap costs the star, and what was won is there next time", () => {
  renderGame();
  win({ hasWrongTap: true });
  expect(button(levelName(1, "tick"))).toBeInTheDocument();

  cleanup();
  renderGame();
  expect(button(levelName(1, "tick"))).toBeInTheDocument();
});

test("giving up wins nothing, and opens nothing", () => {
  useSettings.getState().setAllLevelsOpen(false);
  renderGame();
  fireEvent.click(button(i18n.t("findMistakes.giveUp")));

  expect(screen.getByText(i18n.t("result.lost"))).toBeInTheDocument();
  expect(button(levelName(1, "none"))).toBeInTheDocument();
  // Only the picker's arrow: the result has no way on.
  expect(nextLevel()).toHaveLength(1);
  expect(nextLevel()[0]).toBeDisabled();
});

test("the level map opens any level, which is where the game opens next", () => {
  renderGame();
  fireEvent.click(button(levelName(1, "none")));
  fireEvent.click(
    within(screen.getByRole("dialog")).getByRole("button", {
      name: levelName(8, "none"),
    }),
  );
  expect(button(levelName(8, "none"))).toBeInTheDocument();

  cleanup();
  renderGame();
  expect(button(levelName(8, "none"))).toBeInTheDocument();
});
