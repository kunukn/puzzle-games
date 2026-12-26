import { useLayoutEffect, useState, type RefObject } from "react";
import { flushSync } from "react-dom";

/* An element's width divided by its height; null until it is measured. */
export function useAspectRatio(ref: RefObject<Element | null>): number | null {
  const [aspectRatio, setAspectRatio] = useState<number | null>(null);

  useLayoutEffect(() => {
    if (!ref.current) return;

    const observer = new ResizeObserver(([{ contentRect }]) => {
      const { width, height } = contentRect;
      // At once, so that the old ratio is never painted in the new size.
      if (height > 0) flushSync(() => setAspectRatio(width / height));
    });
    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [ref]);

  return aspectRatio;
}
