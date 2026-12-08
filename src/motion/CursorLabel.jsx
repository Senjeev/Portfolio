import { useEffect, useRef } from "react";
import { queries } from "./tokens";
import { useMediaQuery } from "./useMediaQuery";

/**
 * A small label that trails the pointer while it is over [data-cursor-label]
 * elements inside `containerRef` (fine pointers only; the native cursor stays).
 * Elements marked [data-cursor-ignore] hide it. Position moves with transform
 * and is eased toward the pointer in a requestAnimationFrame loop.
 */
export function CursorLabel({ containerRef, label }) {
  const finePointer = useMediaQuery(queries.finePointer);
  const reduced = useMediaQuery(queries.reducedMotion);
  const enabled = finePointer && !reduced;
  const labelRef = useRef(null);

  useEffect(() => {
    const host = containerRef.current;
    const pill = labelRef.current;
    if (!enabled || !host || !pill) return undefined;

    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let frame = 0;
    let shown = false;

    const tick = () => {
      x += (targetX - x) * 0.2;
      y += (targetY - y) * 0.2;
      pill.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      frame = Math.abs(targetX - x) > 0.1 || Math.abs(targetY - y) > 0.1 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (event) => {
      targetX = event.clientX + 16;
      targetY = event.clientY + 16;
      const over = event.target.closest("[data-cursor-label]") && !event.target.closest("[data-cursor-ignore]");
      if (over && !shown) {
        // Appear at the pointer instead of flying in from the last position.
        x = targetX;
        y = targetY;
      }
      shown = Boolean(over);
      pill.dataset.visible = shown ? "true" : "false";
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      shown = false;
      pill.dataset.visible = "false";
    };

    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, containerRef]);

  if (!enabled) return null;
  return (
    <div ref={labelRef} aria-hidden="true" data-visible="false" className="cursor-label">
      {label}
    </div>
  );
}
