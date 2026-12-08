/**
 * One shared IntersectionObserver for every reveal-once element.
 * An element is revealed (class `is-in`) the first time it enters the viewport,
 * or immediately if it is already above the viewport (anchor jumps, reloads),
 * then it is released. Nothing here listens to scroll events.
 */
let observer = null;
const watched = new Map();

function reveal(element) {
  element.classList.add("is-in");
  watched.get(element)?.(true);
  release(element);
}

/**
 * Reveals watched elements that are already above the viewport. An observer
 * only reports changes, so an element skipped by a jump (anchor link, back to
 * top, restored scroll) would otherwise stay hidden when scrolling back.
 */
function sweep() {
  watched.forEach((_, element) => {
    if (element.getBoundingClientRect().bottom < 0) reveal(element);
  });
}

function release(element) {
  watched.delete(element);
  observer?.unobserve(element);
  if (watched.size === 0 && observer) {
    observer.disconnect();
    observer = null;
    document.removeEventListener("scrollend", sweep);
  }
}

function onEntries(entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting || entry.boundingClientRect.top < 0) reveal(entry.target);
  });
  sweep();
}

/** Starts watching an element. Returns a cleanup function. */
export function observe(element, onReveal) {
  if (!element) return () => {};
  if (typeof IntersectionObserver === "undefined") {
    element.classList.add("is-in");
    return () => {};
  }
  if (element.classList.contains("is-in")) return () => {};
  if (!observer) {
    observer = new IntersectionObserver(onEntries, { rootMargin: "0px 0px -10% 0px", threshold: 0 });
    document.addEventListener("scrollend", sweep);
  }
  watched.set(element, onReveal);
  observer.observe(element);
  return () => release(element);
}
