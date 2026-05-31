# Yash Jain — Portfolio

Astro v5 · Tailwind v4 · shadcn-style components · React islands · Geist.

## Develop
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output to ./dist
npm run preview
```

## Customize
- Theme tokens: `src/styles/global.css` (`:root` + `.dark`)
- Add a project: new `.md` in `src/content/projects/`
- Add a post: new `.md` in `src/content/writing/`
- Conventions for AI sessions: `CLAUDE.md`
- Build/iteration plan: `.reference/scaffold-plan.md`

## Deploy
Push to `main` → GitHub Pages (`.github/workflows/deploy.yml`). Set `site` in `astro.config.mjs` first.
