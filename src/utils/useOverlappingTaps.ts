import { useEffect, type RefObject } from "react";

type Finger = { button: HTMLElement | null; x: number; y: number };

/*
 * Lets every finger tap the buttons inside an element, also while another
 * finger is down anywhere on the page. Browsers make a click of a lone tap
 * only, so two buttons tapped at once, or one beside a resting thumb, would do
 * nothing. Lone taps, the mouse and the keyboard keep their own click.
 *
 * The buttons need a `touch-action` without pinch-zoom, or the browser takes
 * two fingers that drift apart for itself.
 */
export function useOverlappingTaps(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const fingers = new Map<number, Finger>();
    const clicked = new Set<HTMLElement>();
    let isOverlapping = false;

    function buttonOf({ target }: Event): HTMLElement | null {
      if (!(target instanceof Element)) return null;
      const button = target.closest("button");

      return button && ref.current?.contains(button) ? button : null;
    }

    function press(event: PointerEvent) {
      if (fingers.size === 0) {
        clicked.clear();
        isOverlapping = false;
      }
      if (event.pointerType !== "touch") return;

      const { pointerId, clientX: x, clientY: y } = event;
      fingers.set(pointerId, { button: buttonOf(event), x, y });
      if (fingers.size > 1) isOverlapping = true;
    }

    function lift({ pointerId, clientX, clientY }: PointerEvent) {
      const finger = fingers.get(pointerId);
      fingers.delete(pointerId);
      if (!finger?.button || !isOverlapping) return;

      // How far the finger slid, not what is under it now: a button may have
      // moved away because of the other finger's tap.
      const { button, x, y } = finger;
      const slid = Math.hypot(clientX - x, clientY - y);
      if (slid > button.offsetHeight / 2) return;

      clicked.add(button);
      button.click();
    }

    function cancel({ pointerId }: PointerEvent) {
      fingers.delete(pointerId);
    }

    /* Should a browser click after all, the tap must not count twice. */
    function dropSecondClick(event: MouseEvent) {
      const button = buttonOf(event);
      // `detail` is 0 for our own click and for the keyboard's.
      if (event.detail > 0 && button && clicked.has(button)) {
        event.stopPropagation();
      }
    }

    const controller = new AbortController();
    const options = { capture: true, signal: controller.signal };
    window.addEventListener("pointerdown", press, options);
    window.addEventListener("pointerup", lift, options);
    window.addEventListener("pointercancel", cancel, options);
    window.addEventListener("click", dropSecondClick, options);

    return () => controller.abort();
  }, [ref]);
}
