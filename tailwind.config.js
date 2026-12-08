/** @type {import('tailwindcss').Config} */
const tone = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: tone("paper"),
        surface: tone("surface"),
        "surface-2": tone("surface-2"),
        ink: tone("ink"),
        muted: tone("muted"),
        rule: tone("rule"),
        field: tone("field"),
        accent: tone("accent"),
        "accent-strong": tone("accent-strong"),
        "accent-soft": tone("accent-soft"),
        "on-accent": tone("on-accent"),
        plate: tone("plate"),
        ok: tone("ok"),
        danger: tone("danger"),
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
      },
      borderRadius: {
        sm: "var(--r-sm)",
        md: "var(--r-md)",
        lg: "var(--r-lg)",
      },
      maxWidth: {
        page: "76rem",
        prose: "38rem",
      },
      transitionDuration: {
        micro: "var(--dur-micro)",
        short: "var(--dur-short)",
        med: "var(--dur-med)",
        long: "var(--dur-long)",
      },
      transitionTimingFunction: {
        out: "var(--ease-out)",
        in: "var(--ease-in)",
        "in-out": "var(--ease-in-out)",
        spring: "var(--ease-spring)",
      },
      keyframes: {
        rise: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: {
        rise: "rise 700ms cubic-bezier(0.2, 0.7, 0.2, 1) both",
      },
    },
  },
  plugins: [],
};
