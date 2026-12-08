import { useEffect, useRef } from "react";
import { staggerMax } from "./tokens";
import { observe } from "./revealObserver";

/**
 * Reveals its element once, the first time it scrolls into view.
 * Content is visible by default; only `html.motion` (set when the visitor has
 * not asked for reduced motion) hides it until the reveal. Server and client
 * render identical markup.
 *
 * variant: rise | mask | fade | slide-x | scale-in
 * index:   position in a list; delays the reveal by index * 60ms (max 8 steps)
 * delay:   extra delay in ms
 */
export function Reveal({ as: Tag = "div", variant = "rise", index = 0, delay = 0, style, children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => observe(ref.current), []);

  const vars = { "--i": Math.min(index, staggerMax) };
  if (delay) vars["--delay"] = `${delay}ms`;

  return (
    <Tag ref={ref} data-reveal={variant} style={{ ...vars, ...style }} {...rest}>
      {children}
    </Tag>
  );
}
