import { useLevels } from "@/features/game-shell/levels";
import { SAIL_MS } from "@/features/river-crossing/machine";
import { useProgress } from "@/features/river-crossing/progress";
import { i18n } from "@/i18n";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { RiverCrossing } from "./RiverCrossing";

beforeEach(() => {
  localStorage.clear();
  useLevels.setState(useLevels.getInitialState(), true);
  useProgress.setState(useProgress.getInitialState(), true);
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

function renderGame() {
  render(
    <MemoryRouter>
      <RiverCrossing />
    </MemoryRouter>,
  );
}

const button = (name: string | RegExp) => screen.getByRole("button", { name });
const levelName = (number: number) =>
  new RegExp(`^${i18n.t("riverCrossing.level", { number })}:`);
const item = (kind: "wolf" | "sheep") =>
  button(new RegExp(`^${i18n.t(`riverCrossing.items.${kind}`)}:`));

function sail() {
  fireEvent.click(button(i18n.t("riverCrossing.sail")));
  act(() => vi.advanceTimersByTime(SAIL_MS));
}

test("winning a level opens the next one", () => {
  renderGame();
  expect(button(levelName(1))).toBeInTheDocument();
  expect(button(i18n.t("riverCrossing.nextLevel"))).toBeDisabled();

  fireEvent.click(item("sheep"));
  sail();
  expect(screen.getByText(i18n.t("result.won"))).toBeInTheDocument();

  // The level picker's arrow and the result's big button both lead on.
  const [pickerNext, resultNext] = screen.getAllByRole("button", {
    name: i18n.t("riverCrossing.nextLevel"),
  });
  expect(pickerNext).toBeEnabled();
  fireEvent.click(resultNext);
  expect(button(levelName(2))).toBeInTheDocument();
  expect(item("wolf")).toBeInTheDocument();
});

test("a lost level says who ate whom and starts over with one tap", () => {
  useProgress.getState().recordWin(0, { trips: 1, broughtBack: 0 });
  useLevels.getState().setLevel("riverCrossing", 1);
  renderGame();

  sail();
  const result = screen.getByText(i18n.t("result.lost")).parentElement;
  expect(result).toHaveTextContent(i18n.t("riverCrossing.eats.wolfSheep"));

  fireEvent.click(button(i18n.t("result.playAgain")));
  expect(screen.queryByText(i18n.t("result.lost"))).not.toBeInTheDocument();
  expect(item("sheep")).toHaveAccessibleName(
    `${i18n.t("riverCrossing.items.sheep")}: ${i18n.t("riverCrossing.place.start")}`,
  );
});

test("a saved level that isn't open falls back to the first", () => {
  useLevels.getState().setLevel("riverCrossing", 5);
  renderGame();

  expect(button(levelName(1))).toBeInTheDocument();
});
