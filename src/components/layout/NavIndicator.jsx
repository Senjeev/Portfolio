import { useEffect, useRef } from "react";

/**
 * A 2px bar that slides under the active desktop nav link.
 * It is one absolutely positioned element moved with transform, so it never
 * causes layout work. Hidden when no section is active (top of the page).
 */
export function NavIndicator({ containerRef, active }) {
  const barRef = useRef(null);
  const placed = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    const bar = barRef.current;
    if (!container || !bar) return undefined;

    const place = () => {
      const link = active ? container.querySelector(`a[href="#${active}"]`) : null;
      if (!link) {
        bar.dataset.visible = "false";
        return;
      }
      const inset = 12; // matches the link's horizontal padding
      const x = link.offsetLeft + inset;
      const width = link.offsetWidth - inset * 2;
      if (!placed.current) {
        // First placement: jump into position instead of sliding in from the left.
        bar.style.transition = "none";
        bar.style.transform = `translateX(${x}px) scaleX(${width / 100})`;
        bar.getBoundingClientRect();
        bar.style.transition = "";
        placed.current = true;
      } else {
        bar.style.transform = `translateX(${x}px) scaleX(${width / 100})`;
      }
      bar.dataset.visible = "true";
    };

    place();
    const observer = new ResizeObserver(place);
    observer.observe(container);
    return () => observer.disconnect();
  }, [active, containerRef]);

  return <span ref={barRef} aria-hidden="true" data-visible="false" className="nav-indicator" />;
}
