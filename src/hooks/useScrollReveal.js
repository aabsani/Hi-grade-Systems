import { useEffect, useRef } from "react";

/**
 * Attaches an IntersectionObserver to `[data-reveal]` descendants inside the
 * returned ref and sets `data-revealed="true"` once they enter the viewport.
 */
export function useScrollReveal(options = {}) {
  const containerRef = useRef(null);
  const threshold = options.threshold ?? 0.14;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // get all elements with the `data-reveal` attribute inside the container
    const elements = container.querySelectorAll("[data-reveal]");
    if (elements.length === 0) return;

    // check if IntersectionObserver is supported in the current browser
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.dataset.revealed = "true";
      });
      return;
    }

    // create an IntersectionObserver to reveal elements when they enter the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        // console.log(entries)
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.dataset.revealed = "true";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold },
    );

    // observe each element with the `data-reveal` attribute
    elements.forEach((element) => {
      observer.observe(element);
    });

    // cleanup function to disconnect the observer when the component unmounts
    return () => observer.disconnect();
  }, [threshold]);

  return containerRef;
}
