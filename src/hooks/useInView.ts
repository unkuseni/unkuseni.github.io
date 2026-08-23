import { useEffect, useRef, useState } from "react";

/**
 * Custom hook that tracks whether an element is visible in the viewport
 * using the Intersection Observer API.
 *
 * @param options - IntersectionObserver options (threshold, rootMargin, etc.)
 * @returns A tuple of [ref, isInView] - attach ref to the element to observe
 *
 * @example
 * const [ref, isInView] = useInView({ threshold: 0.2 });
 * return <div ref={ref}>{isInView ? "Visible!" : "Hidden"}</div>;
 */
export function useInView<T extends HTMLElement = HTMLElement>(
  options: IntersectionObserverInit = {}
): [React.RefObject<T | null>, boolean] {
  const elementRef = useRef<T | null>(null);
  const [isInView, setIsInView] = useState(false);

  // Only recreate the observer when the *values* of the options change,
  // not on every render (callers often pass inline objects).
  const { root, rootMargin, threshold } = options;

  useEffect(() => {
    const currentElement = elementRef.current;
    if (!currentElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) setIsInView(entry.isIntersecting);
      },
      { root, rootMargin, threshold }
    );

    observer.observe(currentElement);
    return () => observer.disconnect();
  }, [root, rootMargin, threshold]);

  return [elementRef, isInView];
}
