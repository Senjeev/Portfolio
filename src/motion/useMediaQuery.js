import { useSyncExternalStore } from "react";

/**
 * Subscribes to a media query. The server snapshot is `serverValue`, so
 * prerendered HTML and the first hydration pass always agree; the real value
 * arrives in the next render.
 */
export function useMediaQuery(query, serverValue = false) {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia?.(query);
      if (!media) return () => {};
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    () => window.matchMedia?.(query).matches ?? serverValue,
    () => serverValue,
  );
}
