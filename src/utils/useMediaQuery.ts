import { useCallback, useSyncExternalStore } from "react";

/* For layout that CSS alone can't change; else use a Tailwind variant. */
export function useMediaQuery(query: string): boolean {
  // Kept per query, or React would subscribe again on every render.
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);

      return () => media.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
  );
}
