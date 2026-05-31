# Portfolio scaffold & iteration plan

Methodology borrowed from Patrick Morgan's "How I Rebuilt My Portfolio With Claude Code":
tight scope → stage context → get a slice live → establish the visual system on ONE page →
iterate via small focused sessions.

## Phase 1 — Foundation  ✅ DONE
Astro + React + Tailwind v4 wired up. Dev server runs, build is green, GitHub Pages action ready.

## Phase 2 — Content model  ✅ DONE
`projects` + `writing` collections with Zod schemas. Three sample case studies seeded
(Futurense, The Reset, HRX Films) + one writing post. Build fails on bad frontmatter.

## Phase 3 — Visual system  ✅ DONE (this is the page everything inherits from)
Project detail page fully styled: type scale, `.prose-editorial`, meta rail, token-driven
light/dark, copper accent, mono labels. Home + writing index follow the same language.

## Phase 4 — Make it yours  ← IN PROGRESS
- [x] Instrument Serif display font wired (`.display` on page titles).
- [x] Cover images wired (cards + project headers) with graceful fallback. One demo cover done.
- [ ] Replace seeded case-study copy with real write-ups + cover images.
- [ ] Drop real assets into `public/images/` and reference via `cover` frontmatter.
- [ ] Set the real domain in `astro.config.mjs` (`site`) and the footer/email links.
- [ ] Swap social URLs in `Footer.astro`.

## Phase 5 — Polish (small focused sessions, one issue each)
- [ ] Cover-image rendering on cards + project header.
- [ ] Resume page (full CV or linked PDF).
- [ ] OG image generation per page.
- [ ] Analytics.

## OUT OF SCOPE (parked deliberately — do not get pulled in)
- Generative / editorial art tool on the hero
- CMS / admin UI
- Blog comments, search
- Fancy page transitions
- Anything that isn't "get the real content into this foundation and live"

## Decisions I made for you (flip any of these)
1. **Personal portfolio** for Yash (not the Hoox studio site). "my portfolio" → personal.
2. **Instrument Serif** now on display headings (your signature). Geist Sans stays for body.
4. Seeded your real clients as sample cases so the structure is concrete, not lorem.
