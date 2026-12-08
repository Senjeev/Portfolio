import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "theme";
const COLORS = { light: "#F7F7F2", dark: "#101613" };

function subscribe(notify) {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const getSnapshot = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
// Prerendered HTML is always light; the real theme is applied after hydration.
const getServerSnapshot = () => "light";

function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode); the theme still applies.
  }
}

function applyTheme(theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", COLORS[theme]);
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  /**
   * Switches theme. Given the click event, the new theme spreads out from the
   * button as a growing circle (View Transitions API), where supported.
   */
  const toggle = useCallback(
    (event) => {
      const next = getSnapshot() === "dark" ? "light" : "dark";
      saveTheme(next);

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!document.startViewTransition || reduce) {
        applyTheme(next);
        return;
      }

      const x = event?.clientX || window.innerWidth;
      const y = event?.clientY || 0;
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      const style = document.documentElement.style;
      style.setProperty("--vt-x", `${x}px`);
      style.setProperty("--vt-y", `${y}px`);
      style.setProperty("--vt-r", `${radius}px`);
      document.startViewTransition(() => applyTheme(next));
    },
    [],
  );

  return { theme, toggle };
}
