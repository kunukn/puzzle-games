import { useLayoutEffect } from "react";
import { useSettings } from "./settings";

/*
 * Lets the Animations switch work while a game that has it is on the page. The
 * other pages follow only the device: they have no switch to turn it back on.
 */
export function useAnimationsSwitch(hasAnimationsSwitch: boolean) {
  const areAnimationsEnabled = useSettings(
    (state) => state.areAnimationsEnabled,
  );
  const isOff = hasAnimationsSwitch && !areAnimationsEnabled;

  // Read by the motion variants in index.css; set before the first paint. On
  // <html>, so that it reaches popovers too.
  useLayoutEffect(() => {
    if (!isOff) return;

    const { dataset } = document.documentElement;
    dataset.animations = "off";

    return () => {
      delete dataset.animations;
    };
  }, [isOff]);
}
