/** JS mirror of the motion tokens in src/tokens.css (milliseconds). */
export const duration = { micro: 120, short: 220, med: 420, long: 700, hero: 900 };
export const stagger = 60;
export const staggerMax = 8;
export const ease = {
  out: "cubic-bezier(0.22, 1, 0.36, 1)",
  in: "cubic-bezier(0.55, 0, 1, 0.45)",
  inOut: "cubic-bezier(0.65, 0, 0.35, 1)",
};
export const breakpoints = { md: 768, lg: 1024 };
export const queries = {
  finePointer: "(hover: hover) and (pointer: fine)",
  reducedMotion: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 64rem)",
};
