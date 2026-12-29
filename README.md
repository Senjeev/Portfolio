# Senjeev G: portfolio

Personal portfolio of Senjeev G, full stack developer. Live at [senjeev.vercel.app](https://senjeev.vercel.app).

Built with React 18, Vite 5 and Tailwind CSS 3. The typeface, Bricolage Grotesque, is self-hosted in `public/fonts` (SIL Open Font License) and preloaded. There are no animation libraries: motion is CSS plus a few small hooks in `src/motion`.

The production build prerenders the page to static HTML (`scripts/prerender.mjs`), so the full content is in `dist/index.html` before any JavaScript runs, and React hydrates it.

## Scripts

```bash
npm install
npm run dev       # local dev server
npm run lint      # ESLint, zero warnings allowed
npm test          # Vitest unit tests
npm run build     # client build, SSR build and prerender into dist/
npm run build:spa # client build only, without prerendering
npm run preview   # serve the production build
```

## Editing content

All text lives in `src/data`, so most updates don't touch components:

| File | What it holds |
| --- | --- |
| `profile.js` | Name, role, summary, about paragraphs, the journey steps, links, navigation |
| `experience.js` | Roles, dates and bullet points (`**text**` renders as bold) |
| `skills.js` | Skill groups. Roles and projects reference skills by id |
| `projects.js` | Featured project and the other projects, with problem and contribution |
| `education.js` | Degree and certifications |

The resume download is `public/Senjeev-G.pdf`. Replace that file to update it.

## Design

- **Theme:** off-white paper with deep forest green, plus a dark variant. Every colour, radius, shadow and motion duration is a token in `src/tokens.css`; Tailwind reads the colour tokens. Contrast was checked for both themes (body and muted text at least 4.5:1, button text at least 4.5:1, focus ring and input borders at least 3:1).
- **Type roles:** `.t-display`, `.t-h2`, `.t-h3`, `.t-lead`, `.t-small`, `.t-label` in `src/index.css`, all one family.
- **Hero portrait:** a 4:5 crop of the original photo, no retouching, in `public/img/portrait-{480,800,1200}.{avif,webp}`. To replace it, export the same three widths as AVIF and WebP with those file names.

## Motion

- Content is visible by default. An inline script in `index.html` adds `html.motion` only when the visitor has not asked for reduced motion and the page is not being printed; only then do reveal-once elements start hidden. `html.reveal-all` (a 2.5 s safety timer, and print) shows everything.
- `Reveal` and `SplitText` register elements with one shared IntersectionObserver that adds `.is-in` once. Only `transform`, `opacity` and `clip-path` animate.
- Scroll-linked motion (progress bar, experience spine, hero parallax, architecture diagram) uses CSS scroll timelines and falls back to a static end state where they are not supported.
- Magnetic buttons, the "Read details" cursor label and the star trail run only on fine pointers (`useMagnetic`, `CursorLabel`, `CursorTrail`). The trail's timing and star count are in `src/motion/trail.js`.
- The smaller project cards stack with `position: sticky` (`.project-row` in `src/index.css`). Phones, short windows and reduced motion get a plain list.
- Print styles are in `src/print.css`.

## Structure

```
src/
  components/
    layout/    Header, NavIndicator, MobileMenu, Footer, BackToTop
    sections/  Hero, HeroPortrait, VaultSketch, About, Experience, Skills, Projects,
               ProjectDialog, ArchitectureDiagram, Education, Contact
    ui/        Section, Disclosure, TechIcon
  data/        content
  hooks/       useActiveSection, useScrolledPast, useTheme, usePrefersReducedMotion
  lib/         contact form, clipboard, skill usage, tech icons, rich text
  motion/      Reveal, SplitText, Magnetic, CursorLabel, CursorTrail, revealObserver, useMagnetic,
               useMediaQuery, motion tokens
  tokens.css   design tokens
  motion.css   keyframes, reveal states, scroll timelines
  print.css    print reset
  entry-server.jsx   prerender entry
scripts/       prerender, portraits, icons
```

The contact form posts to Getform (`src/lib/contact.js`), and also works without JavaScript through the form's `action`.
