import { useRef } from "react";
import { useMagnetic } from "./useMagnetic";

/**
 * A link or button whose label leans toward the pointer (fine pointers only).
 * The element's own box never moves, so the click target stays put.
 */
export function Magnetic({ as: Tag = "a", children, strength, max, ...rest }) {
  const ref = useRef(null);
  useMagnetic(ref, { strength, max });
  return (
    <Tag ref={ref} {...rest}>
      <span data-magnetic-inner className="magnetic-inner">
        {children}
      </span>
    </Tag>
  );
}
