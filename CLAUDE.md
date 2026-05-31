# CLAUDE.md

Context for Claude Code working on this repo. Read this at the start of every session.

## Project

Personal portfolio for **Yash Jain** — designer & front-end developer, founder of Hoox Studio (Mumbai).
Editorial, minimal, high-craft. Static, content-driven, fast.

## Stack

- **Astro v5** — static-first, ships zero JS by default. `.astro` files for pages/components.
- **Tailwind v4** — via `@tailwindcss/vite`. No `tailwind.config.js`; tokens live in `src/styles/global.css`.
- **shadcn-style components** — hand-authored in `src/components/ui/` (CVA + Radix Slot + `cn()`). Themed to tokens, not hardcoded colors.
- **React** — used ONLY for interactivity that needs it: `ThemeToggle`, `LocalTime`. These are Astro islands (`client:load` / `client:visible`). Do not turn static UI into React.
- **Geist** (Sans + Mono) via `@fontsource-variable`. Mono is used for labels/eyebrows/meta — the `.label` class.
- **Instrument Serif** via `@fontsource/instrument-serif` for display headings — the `.display` class (page titles, hero, card/project titles). Body & in-content headings stay Geist Sans for contrast. Want body in DM Sans too? Install `@fontsource-variable/dm-sans` and repoint `--font-sans`.

## Typography rule

Three roles, no sprawl: **display** = Instrument Serif (`.display`, big titles only), **body/UI** = Geist Sans, **labels/meta** = Geist Mono (`.label`, uppercase tracked). Don't add a fourth family.

## Cover images

Project frontmatter takes an optional `cover` (path under `public/`, e.g. `/images/projects/foo.jpg`). `Cover.astro` renders the image if present, else a token-styled placeholder — so the build never looks broken. Drop real covers into `public/images/projects/` and set `cover:` per project.

## Conventions

- **Color**: never hardcode hex/oklch in components. Use token classes (`bg-background`, `text-foreground`, `text-muted-foreground`, `border-border`, `text-accent`). Retheme by editing the `:root` / `.dark` blocks in `global.css` only.
- **Type**: display = Geist Sans, tight tracking (`tracking-tight`). Labels/eyebrows/meta = `.label` (Geist Mono, uppercase, tracked). Body = Geist Sans.
- **Layout**: content lives in `max-w-5xl` (lists) / `max-w-3xl` (reading) centered containers with `px-6`. Generous vertical rhythm. Lots of negative space. No decorative clutter.
- **Motion**: subtle, CSS-only where possible. One orchestrated staggered reveal on load (see home `.reveal`). Always honor `prefers-reduced-motion`.
- **Accent**: copper. Used sparingly — links, hover, the `.` in the logo.

## Content model (`src/content.config.ts`)

- `projects` — case studies. Frontmatter: title, client, role, year, summary, tags[], cover?, liveUrl?, featured, order. Markdown body uses the `.prose-editorial` system.
- `writing` — posts. Frontmatter: title, description, date, tags[], draft.
- Build fails on malformed frontmatter (Zod schema). That's intentional — keep it.

## Adding things

- New project → drop a `.md` in `src/content/projects/`. Set `featured: true` + an `order` to surface on the home page.
- New post → drop a `.md` in `src/content/writing/`.
- New shadcn component → add to `src/components/ui/`, theme to tokens.

## Do NOT

- Add a CSS framework, UI kit, or page builder.
- Introduce a new font without updating `--font-sans` / `--font-mono` in `global.css`.
- Hand-roll a raw SVG icon — use `lucide-react` (already installed) inside an island, or an inline `.astro` icon.
- Make the whole site a React app. React stays scoped to islands.

## Deploy

GitHub Pages via Actions (`.github/workflows/deploy.yml`). Update `site` in `astro.config.mjs` to the real domain. Push to `main` → deploys.
