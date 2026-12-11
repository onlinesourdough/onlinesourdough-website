# onlinesourdough · Walk-In Counter & Resources design guide

Updated 11 December 2026 through Round 32 (unified Pair 1 42-colour 4×4 ordered-dither visual system across `onlinesourdough.com`, `resources.onlinesourdough.com`, `/fermentary/` 3-step bakery vignettes, uniform neutral `--cov` `In practice` covers, shared `operating-model.js` component mounted at Home and `/architecture/` [retiring `/tools/`] with native brand SVGs, `GrokBot` personal assistant sitting above T3 Code and reading/writing across Notion via MCP, 4-across Agent Layer adding **ROG Flow Z13** local AI model inference via Pi coding agent, Codex linked to `openai.com/codex`, two-tier semantic `Context Layer` highlighting Numina accounting as the semantic-model example, top-aligned CSS subgrid dividers on `/the-method/` "Three ingredients for your starter" + 5 linked versionless steps, Notion-native date-only `/guide/`, borderless Liquid Glass `/signin/`, and cross-site performance pass). Merge into `onlinesourdough-website/DESIGN.md` once Gustav approves the React port. Governs the homepage (`r6/final/page/`), the subpages (`r6/sub/`: `/about`, `/fermentary`, `/fermentary/brochure`, `/newsletter`), and Resources (`r6/resources/`: `/`, `/free-course/`, `/the-method/`, `/in-practice/`, `/guide/`, `/architecture/`, `/signin/`).

Follows the openpaperdesign method: writes down only the decisions that change the work, each with its source. The existing "Brand references" and "Typography and identity" sections in the production `DESIGN.md` still apply.

## Purpose

- **`onlinesourdough.com`:** For founders and small teams on their first visit. Understand the four ways to work with Gustav in under 10 seconds, and know where to click.
- **`resources.onlinesourdough.com`:** The free do-it-yourself shelf for The Onlinesourdough Method, paced on `aimanual.app`'s calm editorial rhythm (centred Skylight bakery hero + inline 3-day course signup → 6 Notion-inherited `In practice` cards → 3-layer `My AI Operating Model` → live full-column bakery counter `Work with me` slices → `Small on purpose.` author bio) while sharing the exact tokens, fonts, liquid glass and bakery craft of `onlinesourdough.com`.
- **Feel:** Modern, grounded and precise, with strong pixel-art bakery craft. Inspired by `generalintelligencecompany.com`, `cofounder.co`, `lessons.sh` and `aimanual.app` (never copying their headings or copy). Calm type, generous space, zero meta kickers, glass only where something floats or frames a section cleanly.

## Colour roles

Tokens are on `:root` and `[data-theme=dark]` across homepage, subpages and Resources.

| Role | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#f8f2e8` | `#18120e` | page |
| `--text` | `#2b1b12` | `#fff2df` | headings, body, solid dark signup pill button |
| `--soft` | `#5a4638` | `#dfcab1` | body copy under headings |
| `--muted` | `#735f50` | `#c6ad94` | meta, captions, footer |
| `--line` / `--line-strong` | `#e5d7c6` / `#d4bd9f` | `#3c2b21` / `#69462d` | hairlines, link underlines |
| `--accent` | `#b86f36` | `#d58a48` | accent pixel words ("for AI", "put to work"), chevrons, board chalk accents |
| `--accent-ink` | `#96531f` | `#e09a5c` | card numbers, labels, hover links (4.5:1) |
| `--focus` | `#2b6f98` | `#6db8df` | focus ring only (`2px`, offset `3px`) |
| `--glass` | `rgba(255,251,244,.62)` | `rgba(40,29,22,.62)` | unified liquid glass for nav capsule, theme button, action pills, band panels, cards |
| `--glass-hover` | `rgba(43,27,18,.07)` | `rgba(255,242,223,.10)` | nav link hover & active page pill |
| `--glass-line` / `--glass-hi` | `rgba(43,27,18,.10)` / `rgba(255,255,255,.70)` | `rgba(255,242,223,.10)` / `rgba(255,242,223,.08)` | glass hairline & inner top highlight |
| `--viz-bg` | `rgba(255,253,249,.74)` | `rgba(28,20,15,.62)` | frosted diagram stage (never yellow `--paper`) |
| `--paper` / `--plate` | `#fbf3e2` / `#3a2c25` | `#281d17` / `#2a1f19` | bakery counter menu cards and name plates only |

Orange is an accent, never a button fill. `--accent` is for large display pixel words and icons; small text uses `--accent-ink`.

## Type & font loading

| Role | Font | Size and weight |
|---|---|---|
| Hero title | Geist Sans 590 | `clamp(34px, 4.15vw, 60px)` (Resources: `56px`), one line from 1200px |
| Accent words | Geist Pixel, `--accent` | Short accent only ("for AI", "put to work"); never a whole line |
| Lede | Geist Sans 400, `--soft` | 16–18px, never wider than the title |
| Section heading | Geist Sans 600 | 24–32px, `letter-spacing: -.028em` |
| Body | Geist Sans 400 | 15–17px, line-height 1.5–1.7 |
| Labels, card meta | Geist Mono 500 | 12px; column/role/badge labels uppercase with `.04–.06em` tracking |
| Board chalk & menu numbers | Geist Pixel | ≥12px |

- **Zero FOUT:** Every page preloads all three local woff2 files (`geist-sans-variable.woff2`, `geist-mono-variable.woff2`, `geist-pixel-square.woff2`) with `<link rel="preload" as="font" type="font/woff2" crossorigin>` and declares `font-display: block` on `@font-face`. Static fonts and images are served with long cache headers (`public, max-age=3600` locally, immutable in production).

## Layout & page architecture

### `onlinesourdough.com`
- **Homepage (`/`):** Navbar → Hero → Walk-In Counter → Band (*"Stop starting from zero. Own the starter."*) → *"Small on purpose."* portrait block → Footer.
- **About (`/about`):** Pure method & philosophy page (Data and context only, no Skills; Old way / New way; crossover band to The Fermentary; FAQ with pricing link to `/fermentary/brochure`).
- **The Fermentary (`/fermentary`):** Full service page with 1-step brochure + newsletter signup inline in both hero and bottom card (`#brochure`), VSL space (using baked `table-vignette-{light,dark}.png`), architecture explanation, 3 baked Pair 1 pixel vignettes (**"One counter, three moments"**: `sub/art/step-0{1,2,3}-{light,dark}.png`, `240×128` fine px — `01 Onboarding · Map your business`, `02 In sessions · Build your architecture`, `03 Ongoing · Keep it useful`, showing the starter jar empty → half full → risen above its band), large portrait under *"You work directly with me"*, and FAQ. No sticky `.sec-head`; no `03` above H1; no maintenance-heavy terms (Notion brochure is single source of truth).
- **Fermentary brochure (`/fermentary/brochure`, `/fermentary-details` redirects):** Single-screen direct brochure signup page for warm content/newsletter/DM links and About pricing FAQ. Left: clear heading (*"Get the Fermentary brochure"*), 1-line summary, slim 44px email pill, back-link to `/fermentary`. Right: compact `270px` sharp rounded (`border-radius: 18px`) full-column live-animated Bay 3 bakery counter slice (`bay-live.mjs`, `236×608` fine px, `y=0..304` from `scene.mjs` with `slices: true, cards: true, noMelt: true` showing the framed Fermentary table print, Gustav at his brushed silver MacBook Pro, Codex left, Claude right, glass case, and real pixel-dithered oak base + nameplate + paper recess) with HTML `.label` + transparent `.card` (`03 What is inside`, 3 crisp single-line summaries) and exact `page.html` column-wide `mix-blend-mode: overlay` hover light.
- **Newsletter (`/newsletter`):** Pure single-screen subscribe page (modelled on `lessons.sh`). Slim 44px email pill, *"Subscribe. Learnings, links and notes from building a lean business, straight to your inbox."*, *"Personally written by Gustav. Unsubscribe anytime."*

### `resources.onlinesourdough.com`
- **Nav:** Bare `resources` pixel wordmark left + 3-item glass capsule (`The Method` → `/the-method/`, `In practice` → `/in-practice/`, `Sign in` → `/signin/`) + glass theme toggle right.
- **Homepage (`/`):** Calm 5-part cadence with generous vertical breathing room (`--section: clamp(104px, 11vw, 152px)`):
  1. **Skylight Bakery Studio Hero** sitting cleanly **below** the independent sticky navbar (`width: min(var(--max), 100% - 2 * var(--gutter))`, `--max: 1368px`, `--gutter: clamp(16px, 2.5vw, 36px)`, `border-radius: 24px`, `margin: 28px auto 0`, `height: clamp(620px, calc(100svh - var(--nav) - 64px), 780px)` — exact `36px` visual air on top from nav pill, left, right and bottom at 1440×900, matching `onlinesourdough.com`'s nav and hero `--air: 28px`): Pure code-drawn 42-colour 4×4 ordered-dither bakery studio (`resources/hero-fable.mjs` + `hero-fable.css`) sharing `onlinesourdough.com`'s exact lighting, dither engine, and canonical props (`renderProp()` from `scene.mjs` stamps the exact starter jar, flour sack, bread slice, terracotta mug, potted plant, open illustrated Method notebook, brass bell, stacked notebooks, rolled blueprint, index cards and artisan boule).
  2. **In practice** — 6 clean borderless soft cards sourced from Gustav's live Notion `Resources` database (`resources-data.js`), using ONE uniform neutral stone cover (`--cov: #ece8e2` light / `#29231f` dark, no per-tag colour tinting; cover content preference: Notion cover image → Notion page icon in 72px white/cream tile → crisp `Kind` stroke glyph). Every card links directly to its own resource page (`/guide/?slug=<slug>`) → single pill CTA `See everything in practice >` (`/in-practice/`).
  3. **My data and context architecture** — ONE shared 3-layer asymmetric **Liquid Glass** architecture (`resources/operating-model.js`, mounted on both Home with `detail: false` and `/architecture/` with `detail: true` [retiring `/tools/`], footer link `Architecture`, using native brand SVGs with `.is-tile` for pre-framed square marks; placement rule: each tool has exactly one home card and appears elsewhere only as a 16px connection chip): *"The setup my own business runs on, in three layers: where my agents and I decide together, where the agents do the day-to-day work and where context from every tool comes together."*
     - **Collaboration Layer** (stone, *Where people and agents work and decide together*, 4-across compact `>960px` / 2×2 in `detail` & `<=960px`): **Notion**, **Slack**, **GrokBot** (*Personal assistant*, sitting right below Gustav in the hierarchy, reading/writing across everything and handing work down to T3 Code), **Zen Browser** (`zen-browser.app`).
     - **Agent Layer** (blue, *Where agents do the day-to-day work*): Full-width **T3 Code** orchestrator bar (`t3.codes`) with `In from GrokBot` intake chip on top, connected via a 1px `--rail` connector tree (2×2 in `detail` & `<=960px`, left spine + ticks `<720px`) into a **4-across row**: **Claude Code**, **Google Antigravity** (where Gustav runs Gemini), **Codex** (`openai.com/codex`), and **ROG Flow Z13** (*Local AI · Pi* — local AI model inference on ASUS ROG Flow Z13 via Pi coding agent, `logos/z13-local.svg`).
     - **Context Layer** (sage, *Where context from every tool comes together*, 3-tier sandwich synthesis):
       - Tier A (incoming feeds, 2-up, tinted with their source layer's stone/blue): **From the Collaboration Layer** (`GrokBot` read & write + `Slack` syncs → `↕ Notion MCP & Syncs`) and **From the Agent Layer** (`Claude Code · Google Antigravity · Codex · ROG Flow Z13` → `↕ Notion MCP`).
       - Tier B (center hub, split `1.25fr / 1fr` on desktop): **Notion** (`AI Operating Model`, the semantic model & shared home) + **Memory buckets** (`Decisions`, `Offers`, `Clients`, `Ways of working`, `Sources`).
       - Tier C (connected upward via `↑ Notion Syncs & MCP` / `Semantic model · Syncs & MCP` in detail, `1px dashed var(--rail)` container signaling *Outside both layers. Raw data stays at the source (e.g. Numina accounting); Notion holds the semantic model.*): **Operational systems** — **Accounting** (Numina `semantic model`, Revolut `read`), **Files & Code** (Google Drive, GitHub), **Notes** (Obsidian), **Communication** (Gmail), **Infrastructure** (Cloudflare). CTA `See the full setup >` (`/architecture/`).
  4. **Work with me** — Exact full-column live-animated Bay 3 (*The Fermentary*) & Bay 4 (*Complete Bakes*) slices straight from `scene.mjs` (`bays-live.mjs`, lazy-initialised on `IntersectionObserver` `rootMargin: 500px` + idle theme prebuild, `236×608` fine px, `y=0..304`, `slices: true, cards: true, noMelt: true`, `border-radius: 18px`) with HTML `.label` + transparent `.card` overlaid at exact `page.html` percentages (`left: 4.237%; top: 60.197%; width: 91.525%; height: 33.553%`) and exact `page.html` column-wide `mix-blend-mode: overlay` `--lit` + `--lit-card` + `--plate-lit` hover lighting (`max-width: 624px`; no `z-index` on `.bay` so overlay blend hits the canvas directly).
  5. **Small on purpose.** — Identical portrait (`gustav-orange-2x.webp`) and copy to `onlinesourdough.com` (`padding-bottom: 0` so footer spacing never double-stacks).
- **Subpages:** `/the-method/` (zero jump pills, versionless OSM; **Three ingredients for your starter** in CSS `subgrid`-aligned 4-row cards with `align-self: start` on `.starter-def` so all horizontal dividers align pixel-perfectly — `01 · Flour / Data`, `02 · Water / Context` defining **memory bucket**, `03 · Care / Working with AI` defining **context rot** — followed by **Five steps** where every row links cleanly to its guide via `methodStep` lookup, with Step 05 standardised as **Keep it useful** across all pages), `/in-practice/` (`aimanual.app`-style dynamic tag filter bar built from published Notion `Tags`, scaling cleanly from 6 → 12+ tags via desktop `+N more`/`Show less` toggle and mobile swipeable fade, plus mono resource count + pagination), `/architecture/` (`My data and context architecture` shared component in `detail: true` mode + compact inline `Last updated · No sponsors or affiliate links` meta, footer link `Architecture`; `/tools/` retired with local redirect), `/free-course/` (`3-day course` breakdown + signup, feeding into the global weekly newsletter after Day 3), `/guide/?slug=...` (minimal `aimanual.app` + Notion-native reading view: Back link → **date only**, no kicker → Title → Standfirst → `--cov` cover with optional caption → Notion blocks including quotes, neutral callouts, dividers, inline code, standalone CTA links; zero hardcoded bottom CTA card so Gustav writes per-resource CTAs directly in Notion), `/signin/` (borderless Liquid Glass card over soft radial lamp pool, borderless 44px pill email input matching newsletter pill, `?mode=create` toggle). All non-guide subpage bottom offer bands carry **one single CTA** (`Explore The Fermentary >`).

## Components and states

- **Calm liquid glass (floating chrome & offer bands):** `background: var(--glass)`, `backdrop-filter: blur(14px) saturate(1.4)`, `1px solid var(--glass-line)`, `box-shadow: inset 0 1px 0 var(--glass-hi), var(--shadow)` for nav capsule, theme toggle, pill buttons, and offer bands. **Never** layer an artificial top linear gradient over `--band`.
- **Borderless soft cards (Resources content cards):** Content cards on Resources (`.guide-card`, `.use-card`, `.build-row`, `.chapter-card`, `.note-card`, `.course-plan li`) use clean borderless `--surface` (`#fffdf9` light / `#231a14` dark) with soft elevation (`--card-shadow`), keeping the editorial `aimanual.app` warmth without heavy glass outlines.
- **Unified grounded hover (Round 14 / 17 / 18):**
  - Nav links & active page pill: `background: var(--glass-hover); color: var(--text)`.
  - Theme button (`.tbtn`), action pills (`.btn`, `.link`), and jump pills (`.jump-pill`): `background: color-mix(in srgb, var(--glass) 93%, var(--text))`.
  - Bare wordmark (`.brand`) & text CTAs (`.card-cta`, `.text-cta`): dim to `opacity: .72`; text CTAs slide `.25em` right.
- **Header on scroll (soft shadow, no bottom border):** Full-width `92%` `--bg` frosted bar (`blur(16px)`) fades in seamlessly with a subtle ambient elevation shadow (`0 8px 26px -12px rgba(43,27,18,.18)` light / `0 10px 30px -10px rgba(0,0,0,.58)` dark) and **no `border-bottom` line** across both `onlinesourdough.com` and Resources; the nav capsule and theme button drop their glass borders/shadows and sit calmly on the bar.
- **Slim 44px email pill (`.field` / `.signup-pill`):** Borderless white pill (`#fff` light / `#251b15` dark), `44px` height, flush full-height solid dark button (`background: var(--text); color: var(--bg)`), stacks cleanly on `<480px`. Identical across Fermentary, Fermentary brochure, Newsletter, Resources home and Free 3-day course.
- **Chevron:** One icon everywhere: `M6.5 3.5 11 8l-4.5 4.5`, stroke `--accent`, `1.9`. External links add screen-reader-only `(opens in a new tab)`.
- **No meta kickers:** Zero small uppercase labels above headings on any page. Information labels stay (`03 · Done with you`, `DAY 01`, `CHAPTER 01`, tool role tags, Old way / New way headers).

## Imagery, live bakery slices & performance

- **Scene (`scene.mjs`):** Fine-grid `1104×630` pure-code 42-colour 4×4 ordered-dither Walk-In Counter (cropped symmetrically on desktop to `24,0,504,304` inside a sharp `border-radius: 24px` frame, `noMelt: true`), featuring one wide arched window left (`cx=100, hw=28`), wall shelf (`x=168`), one framed wall print (The Fermentary, clear of Gustav's hair), natural non-quantized skin/knit shading on Gustav (`zb === 12`) and brushed Apple MacBook Pro Silver laptop (`zb === 28`), and a glowing brick oven with live flickering fire and oven clock on the right. Exports `renderProp()` for canonical shared props and `ditherPrint(src, out, w, h)` for consistent Pair 1 vignettes.
- **Live full-column bay slices (`sub/bay-live.mjs`, `resources/bays-live.mjs`, and `page.html` mobile):** Reuse `final/page/scene.mjs` (`slices: true, cards: true, noMelt: true`) and pre-baked `final/page/codex.json` (**15.7 kB** RLE) to render full-column live-animated vertical bakery slices (`y=0..304` → `236×608` fine px, `aspect-ratio: 236/608`, sharp `border-radius: 18px`) including the real pixel-dithered oak base, nameplate, and paper card recess (cleaning the 2 fine-px neighbour-bay recess sliver along the inner stile). HTML overlays `.label` + transparent `.card` at exact `page.html` percentages and uses the exact `page.html` column-wide `mix-blend-mode: overlay` `--lit` + `--lit-card` + `--plate-lit` hover light. React instantly to `osm:theme` custom event and pause when hidden or under `prefers-reduced-motion`.
- **Optimised static media:** Portrait served as `shared/gustav-orange-2x.webp` (**28 kB**, `loading="lazy" decoding="async"`); Fermentary/About table-for-two vignette served as theme-swapped baked Pair 1 PNGs `sub/art/table-vignette-light.png` (**9.8 kB**) & `sub/art/table-vignette-dark.png` (**8.3 kB**, `236×176` fine px in exact 42-colour `PAL` + 4×4 Bayer dither, `image-rendering: pixelated`, `border-radius: 18px`). Zero external network requests.

## Words & IP vocabulary

- **Core IP terms:** *The Onlinesourdough Method*, *AI Operating Model*, *the starter*, *data and context architecture*, *memory buckets* (one named place in your context home for one kind of knowledge, such as Decisions, Offers, Clients or Ways of working), *context rot*, *Resources*, *The Fermentary*, *Complete Bakes*.
- **Avoid:** generic *"foundation"* (use *starter* / *data and context architecture*), *"Skills"* on public pages, *"Notes from the work"* (dropped), em-dashes (`—`), contractions (`don't`, `it's`, `I'm`), and stacking *"AI"* repeatedly in adjacent lines.
- **Slogan:** *"Stop starting from zero. Own the starter."*
- **Footer credit (`onlinesourdough.com`):** *"Inspired by Frederik Pahuus’ menu card"*.
