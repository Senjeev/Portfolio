import { useCallback, useEffect, useState } from "react";
import { flushSync } from "react-dom";

const STORAGE_KEY = "theme";

function readInitialTheme() {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode); the theme still applies.
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(readInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0f161e" : "#eef1f4");
  }, [theme]);

  /**
   * Switches theme. Given the click event, the new theme spreads out from the
   * button as a growing circle (View Transitions API), where supported.
   */
  const toggle = useCallback(
    (event) => {
      const next = theme === "dark" ? "light" : "dark";
      const apply = () => {
        flushSync(() => setTheme(next));
        document.documentElement.dataset.theme = next;
      };
      saveTheme(next);

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!document.startViewTransition || reduce) {
        apply();
        return;
      }

      const x = event?.clientX ?? window.innerWidth;
      const y = event?.clientY ?? 0;
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      const style = document.documentElement.style;
      style.setProperty("--vt-x", `${x}px`);
      style.setProperty("--vt-y", `${y}px`);
      style.setProperty("--vt-r", `${radius}px`);
      document.startViewTransition(apply);
    },
    [theme],
  );

  return { theme, toggle };
}
