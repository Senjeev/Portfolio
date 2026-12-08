import { useEffect } from "react";
import { queries } from "./tokens";
import { useMediaQuery } from "./useMediaQuery";

const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));

/**
 * Pointer-driven movement for fine pointers only (no touch, no reduced motion).
 * It writes two CSS variables; the stylesheet turns them into a `translate`,
 * so the hit area never moves and nothing here touches layout.
 *
 * mode "pull":     the element's [data-magnetic-inner] leans toward the pointer
 *                  while it is over the element (--mx / --my).
 * mode "parallax": `target` (a ref) shifts toward the pointer while it is over
 *                  `ref` (--px / --py).
 */
export function useMagnetic(ref, { strength = 0.28, max = 10, mode = "pull", target } = {}) {
  const finePointer = useMediaQuery(queries.finePointer);
  const reduced = useMediaQuery(queries.reducedMotion);
  const enabled = finePointer && !reduced;

  useEffect(() => {
    const host = ref.current;
    if (!enabled || !host) return undefined;
    const mover = mode === "pull" ? host.querySelector("[data-magnetic-inner]") : target?.current;
    if (!mover) return undefined;
    const [xName, yName] = mode === "pull" ? ["--mx", "--my"] : ["--px", "--py"];

    let frame = 0;
    let next = null;
    const flush = () => {
      frame = 0;
      if (!next) return;
      mover.style.setProperty(xName, `${next.x.toFixed(1)}px`);
      mover.style.setProperty(yName, `${next.y.toFixed(1)}px`);
    };
    const schedule = (x, y) => {
      next = { x, y };
      if (!frame) frame = requestAnimationFrame(flush);
    };

    const onMove = (event) => {
      const rect = host.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      if (mode === "pull") schedule(clamp(dx * strength, max), clamp(dy * strength, max));
      else schedule(clamp((dx / (rect.width / 2)) * max, max), clamp((dy / (rect.height / 2)) * max, max));
    };
    const onEnter = () => host.setAttribute("data-magnetic-active", "");
    const onLeave = () => {
      host.removeAttribute("data-magnetic-active");
      schedule(0, 0);
    };

    host.addEventListener("pointerenter", onEnter, { passive: true });
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointerenter", onEnter);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeAttribute("data-magnetic-active");
      mover.style.removeProperty(xName);
      mover.style.removeProperty(yName);
    };
  }, [enabled, ref, mode, strength, max, target]);
}
