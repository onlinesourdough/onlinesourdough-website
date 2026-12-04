# onlinesourdough.com redesign brief: bakery counter

Status: **EARLY DRAFT, 4 Dec 2026.** Gustav sets and refines the direction. This file only
captures the first idea so the environment and moodboard are ready. No design work has started.

## Idea

Replace the "menu card" metaphor (too close to Frederik Parhus' intellectual property) with an
**old bakery counter / display case**. The site should still work like a menu (clear offers,
easy to scan, clear next step), but be packaged and look different: the feel of the glass case
and counter you see inside an old bakery shop.

## Sections (working names)

1. **Fermentary**: the starter / where the work ferments.
2. **Resources**: the library (resources.onlinesourdough.com).
3. **Complete Bake**: the finished sourdough, the end result.

Open for Gustav: how these map to routes, what sits "in the display case" on the home page,
how Offers fit, and how much of the current menu structure stays.

## Moodboard

`design/moodboard/` holds 5 reference images (old bakery interiors and display cases).
They are inspiration only. `bakery-4.jpg` comes from a stock platform preview: do not ship
it or derive assets from it without a licence.

## Brand notes (verify before use)

- Brief input from Gustav: Figtree, dark olive, orange `#EE7F3C`.
- Conflict to resolve: the current `DESIGN.md` and the shared project guide say onlinesourdough
  uses Geist Sans, Geist Pixel Square wordmark, warm paper `#f8f2e8` and espresso `#2b1b12`,
  and that Figtree and `#ee7f3c` belong to Gustav Online. Gustav decides whether the redesign
  changes the onlinesourdough identity or keeps it. Until then, `DESIGN.md` stays the record.

## Constraints

- Follow `AGENTS.md` and `DESIGN.md`. Keep `/` and `/about` thin, copy in `src/config/site-data.ts`.
- English UI and copy.
- Work on branch `redesign/bakery-counter` (local). No push, merge, release or deploy
  without Gustav's explicit OK.
- Run `npm ci`, `npm run typecheck`, `npm run test`, `npm run build` before any review.
  The sandbox needs npm 11 (installed in `/usr/local/share/npm-global`); the stock npm 9.2 fails on this lockfile.
