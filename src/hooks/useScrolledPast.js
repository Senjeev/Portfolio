import { useEffect, useState } from "react";

/**
 * True once the page has scrolled past `offset` (any CSS length from the top).
 * Uses a 1px sentinel and an IntersectionObserver instead of a scroll listener.
 */
export function useScrolledPast(offset = "1px") {
  const [past, setPast] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const sentinel = document.createElement("div");
    sentinel.setAttribute("aria-hidden", "true");
    Object.assign(sentinel.style, {
      position: "absolute",
      top: offset,
      left: "0",
      width: "1px",
      height: "1px",
      pointerEvents: "none",
      visibility: "hidden",
    });
    document.body.appendChild(sentinel);
    const observer = new IntersectionObserver(([entry]) => {
      setPast(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(sentinel);
    return () => {
      observer.disconnect();
      sentinel.remove();
    };
  }, [offset]);

  return past;
}
