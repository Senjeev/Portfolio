/** @type {import('tailwindcss').Config} */
const tone = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: tone("paper"),
        surface: tone("surface"),
        ink: tone("ink"),
        muted: tone("muted"),
        rule: tone("rule"),
        accent: tone("accent"),
        "accent-soft": tone("accent-soft"),
        "on-accent": tone("on-accent"),
        ok: tone("ok"),
        danger: tone("danger"),
      },
      fontFamily: {
        sans: ['"Bricolage Grotesque Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: {
        page: "76rem",
        prose: "38rem",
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
