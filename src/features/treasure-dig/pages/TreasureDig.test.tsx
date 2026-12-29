import { useLevels } from "@/features/game-shell/levels";
import { useSettings } from "@/features/game-shell/settings";
import { drawMap, LEVELS } from "@/features/treasure-dig/logic";
import { useProgress } from "@/features/treasure-dig/progress";
import { i18n } from "@/i18n";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { TreasureDig } from "./TreasureDig";

beforeEach(() => {
  localStorage.clear();
  useLevels.setState(useLevels.getInitialState(), true);
  useProgress.setState(useProgress.getInitialState(), true);
  useSettings.setState(useSettings.getInitialState(), true);
  // Nothing filled in means 0: the treasure is in the first square.
  vi.spyOn(crypto, "getRandomValues").mockImplementation((array) => array);
});

afterEach(() => {
  vi.restoreAllMocks();
});

function renderGame() {
  render(
    <MemoryRouter>
      <TreasureDig />
    </MemoryRouter>,
  );
}

const button = (name: string | RegExp) => screen.getByRole("button", { name });
/* Up to the time or the difficulty: "Won" also begins the star's words. */
const levelName = (number: number, mark: "none" | "tick" | "star") =>
  new RegExp(
    `^${i18n.t("levels.level", { number })}: ${i18n.t(`levels.mark.${mark}`)}(?=[,.]|$)`,
  );
const nextLevel = () =>
  screen.getAllByRole("button", { name: i18n.t("levels.nextLevel") });
const squareName = (row: number, column: number) =>
  i18n.t("treasureDig.square", { row, column });

/* Digs beside the treasure, from the last row of the first level's map up. */
function digWrong(count: number) {
  for (let index = 0; index < count; index++) {
    const { size } = LEVELS[0];
    const row = size - Math.floor(index / size);
    fireEvent.click(button(squareName(row, (index % size) + 1)));
  }
}

const digTreasure = () => fireEvent.click(button(squareName(1, 1)));

test("a game can be started over halfway", () => {
  renderGame();
  digWrong(1);
  const name = squareName(LEVELS[0].size, 1);
  expect(screen.queryByRole("button", { name })).not.toBeInTheDocument();

  fireEvent.click(button(i18n.t("treasureDig.newGame")));
  expect(button(name)).toBeEnabled();
});

test("with levels closed, winning one opens the next", () => {
  useSettings.getState().setAllLevelsOpen(false);
  renderGame();
  expect(nextLevel()[0]).toBeDisabled();

  digWrong(2);
  digTreasure();
  expect(screen.getByText(i18n.t("result.won"))).toBeInTheDocument();
  expect(button(levelName(1, "star"))).toBeInTheDocument();

  // The level picker's arrow and the result's big button both lead on.
  const [pickerNext, resultNext] = nextLevel();
  expect(pickerNext).toBeEnabled();
  fireEvent.click(resultNext);
  expect(button(levelName(2, "none"))).toBeInTheDocument();
});

test("a win with many digs is a tick, and is there next time", () => {
  renderGame();
  digWrong(LEVELS[0].maxDigs - 1);
  digTreasure();
  expect(button(levelName(1, "tick"))).toBeInTheDocument();

  cleanup();
  renderGame();
  expect(button(levelName(1, "tick"))).toBeInTheDocument();
});

test("running out of digs wins nothing, and opens nothing", () => {
  useSettings.getState().setAllLevelsOpen(false);
  renderGame();
  digWrong(LEVELS[0].maxDigs);

  expect(screen.getByText(i18n.t("result.lost"))).toBeInTheDocument();
  expect(button(levelName(1, "none"))).toBeInTheDocument();
  // Only the picker's arrow: the result has no way on.
  expect(nextLevel()).toHaveLength(1);
  expect(nextLevel()[0]).toBeDisabled();
});

test("an old map won on the second try is a tick, and on the first a star", () => {
  const level = LEVELS.findIndex(({ oldClues }) => oldClues);
  useLevels.getState().setLevel("treasureDig", level);
  renderGame();
  const { size } = LEVELS[level];
  // The same random numbers as the page gets, so the same map.
  const { treasure, oldDigs } = drawMap(level);
  const name = (square: number) =>
    squareName(Math.floor(square / size) + 1, (square % size) + 1);
  const taken = [treasure, ...oldDigs.map(({ square }) => square)];
  const wrong = [0, 1, 2, 3].find((square) => !taken.includes(square))!;
  const playAgain = () => fireEvent.click(button(i18n.t("result.playAgain")));

  // The old holes show their clue and can't be dug.
  for (const { square } of oldDigs) {
    expect(screen.getByText(new RegExp(`^${name(square)}: `))).toBeVisible();
  }

  fireEvent.click(button(name(wrong)));
  expect(screen.getByText(i18n.t("result.lost"))).toBeInTheDocument();
  playAgain();
  fireEvent.click(button(name(treasure)));
  expect(button(levelName(level + 1, "tick"))).toBeInTheDocument();

  playAgain();
  fireEvent.click(button(name(treasure)));
  expect(button(levelName(level + 1, "star"))).toBeInTheDocument();
});

test("the palm level shows its palms and the clue about them", () => {
  const level = LEVELS.findIndex(({ palmCount }) => palmCount);
  useLevels.getState().setLevel("treasureDig", level);
  renderGame();

  expect(screen.getByText(i18n.t("treasureDig.help.palm"))).toBeInTheDocument();
  const palm = new RegExp(`: ${i18n.t("treasureDig.palm")}$`);
  expect(screen.getAllByText(palm)).toHaveLength(3);
});
