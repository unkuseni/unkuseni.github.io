import { useEffect, useRef } from "react";

/**
 * Translates vertical wheel/trackpad events into horizontal scrolling
 * on the target element. Makes horizontal-scroll layouts feel natural -
 * the user just scrolls as usual and the container moves sideways.
 *
 * Only activates on devices with fine pointers (desktop with mouse/trackpad).
 * On touch devices, native horizontal swipe is preserved.
 *
 * The listener is attached to the window (not the container) so wheel events
 * still work while the pointer hovers the navbar, which sits outside the
 * scroll container.
 *
 * Notes:
 * - The container intentionally has NO scroll-snap: sections are wider than
 *   the viewport, so snap points only exist at section starts, and browser
 *   proximity snapping yanks the scroll up to ~1/3 viewport forward/back at
 *   every boundary. Wheel input stays 1:1 with 'instant' behavior scrolls
 *   (bypassing the container's scroll-behavior: smooth, which is kept for
 *   nav-anchor glides).
 * - Elements marked with 'data-vscroll' (e.g. the project carousel, which
 *   scrolls vertically on desktop) are left alone - but only while they
 *   actually overflow, so the container still scrolls when they don't need
 *   the wheel (e.g. a single project with nothing to scroll).
 */
export function useHorizontalScroll() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Only intercept wheel on non-touch devices
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice) return;

    const handleWheel = (e: WheelEvent) => {
      // If the user is intentionally scrolling horizontally (trackpad gesture),
      // let the native behavior handle it
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      // Let child regions that actually scroll vertically (e.g. the project
      // carousel) handle the wheel themselves
      const inner =
        e.target instanceof Element ? e.target.closest("[data-vscroll]") : null;
      if (inner && inner.scrollHeight > inner.clientHeight + 1) return;

      // Normalize deltaMode: 0 = pixels, 1 = lines, 2 = pages
      const factor = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1;

      e.preventDefault();
      el.scrollBy({ left: e.deltaY * factor, behavior: "instant" });
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, []);

  return containerRef;
}