import { SAIL_MS } from "@/features/river-crossing/engine/machine";
import { act, renderHook } from "@testing-library/react";
import { useIsLanding } from "./useIsLanding";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

// Otherwise whoever hides ahead would come out as the next trip begins.
test("every trip is on its way first, and landing before it is over", () => {
  const { result, rerender } = renderHook(useIsLanding, {
    initialProps: false,
  });

  for (const trip of [1, 2]) {
    rerender(true);
    expect(result.current, `trip ${trip} begins`).toBe(false);
    act(() => vi.advanceTimersByTime(SAIL_MS / 2));
    expect(result.current, `trip ${trip} halfway`).toBe(false);
    act(() => vi.advanceTimersByTime(SAIL_MS / 2 - 1));
    expect(result.current, `trip ${trip} ends`).toBe(true);
    rerender(false);
    expect(result.current, `after trip ${trip}`).toBe(false);
  }
});
