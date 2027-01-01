import { useEffect, type RefObject } from "react";

/*
 * Lets every finger that lands on a button inside an element tap it, as it
 * lifts: also after a slide, and while another finger is down anywhere on the
 * page. Browsers only make a click of a lone finger that holds still, so a
 * child who drags, or rests a thumb, would see nothing happen. The mouse and
 * the keyboard keep their own click.
 *
 * The buttons need `touch-action: none`, or the browser takes a slide for
 * scrolling, and two fingers that drift apart for a zoom.
 */
export function useTouchTaps(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const fingers = new Map<number, HTMLElement>();
    const clicked = new Set<HTMLElement>();

    function buttonOf({ target }: Event): HTMLElement | null {
      if (!(target instanceof Element)) return null;
      const button = target.closest("button");

      return button && ref.current?.contains(button) ? button : null;
    }

    function press(event: PointerEvent) {
      if (fingers.size === 0) clicked.clear();
      const button = buttonOf(event);
      if (event.pointerType !== "touch" || !button) return;

      fingers.set(event.pointerId, button);
    }

    /* Whatever is under the finger now: that may be where the slide ended. */
    function lift({ pointerId }: PointerEvent) {
      const button = fingers.get(pointerId);
      fingers.delete(pointerId);
      if (!button) return;

      clicked.add(button);
      button.click();
    }

    function cancel({ pointerId }: PointerEvent) {
      fingers.delete(pointerId);
    }

    /* After a tap the browser clicks as well, which must not count twice. */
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
