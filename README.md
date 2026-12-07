# Senjeev G: portfolio

Personal portfolio of Senjeev G, full stack developer. Live at [senjeev.vercel.app](https://senjeev.vercel.app).

Built with React 18, Vite 5 and Tailwind CSS 3. The typeface, Bricolage Grotesque, is self-hosted in `public/fonts` (SIL Open Font License) and preloaded.

## Scripts

```bash
npm install
npm run dev       # local dev server
npm run lint      # ESLint, zero warnings allowed
npm test          # Vitest unit tests
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Editing content

All text lives in `src/data`, so most updates don't touch components:

| File | What it holds |
| --- | --- |
| `profile.js` | Name, role, summary, about paragraphs, links, navigation |
| `experience.js` | Roles, dates and bullet points (`**text**` renders as bold) |
| `skills.js` | Skill groups. Roles and projects reference skills by id |
| `projects.js` | Featured project and the other projects, with problem and contribution |
| `education.js` | Degree and certifications |

The resume download is `public/Senjeev-G.pdf`. Replace that file to update it.

## Structure

```
src/
  components/
    layout/    Header (nav, theme toggle, mobile menu), Footer, BackToTop
    sections/  Hero, VaultSketch, About, Experience, Skills, Projects,
               ProjectDialog, ArchitectureDiagram, Education, Contact
    ui/        Section (shared heading and grid)
  data/        content
  hooks/       useActiveSection, useTheme, usePrefersReducedMotion
  lib/         contact form validation and sending, skill usage, rich text
```

The contact form posts to Getform (`src/lib/contact.js`).
