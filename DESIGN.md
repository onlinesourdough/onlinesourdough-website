# onlinesourdough · Walk-In Counter & Resources design guide

Approved 12 December 2026. This is the reference for the React site and its shared visual language with [Resources](https://github.com/onlinesourdough/Resources/blob/main/docs/DESIGN.md).

## Purpose

- **`onlinesourdough.com`:** For founders and small teams on their first visit. Understand the four ways to work with Gustav in under 10 seconds, and know where to click.
- **`resources.onlinesourdough.com`** teaches people how to do it themselves. Keep the same fonts, colour tokens, light and dark themes, action buttons and pixel artwork.

## Browser icons

Use the pixel loaf from the header, with solid cells so the cuts stay visible in small tabs. The main site uses espresso on warm paper. Resources uses light ink on espresso.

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
| `--paper` / `--wood` | `#fbf3e2` / `#844824` | `#281d17` / `#6c3c24` | paper menu and oak sill |

Orange is an accent, never a button fill. `--accent` is for large display pixel words and icons; small text uses `--accent-ink`.

## Type & font loading

| Role | Font | Size and weight |
|---|---|---|
| Hero title | Geist Sans 590 | `clamp(34px, 4.15vw, 60px)` (Resources: `56px`), one line from 1024px |
| Accent words | Geist Pixel, `--accent` | Short accent only ("for AI", "put to work"); never a whole line |
| Lede | Geist Sans 400, `--soft` | 16–18px, never wider than the title |
| Section heading | Geist Sans 600 | 24–32px, `letter-spacing: -.028em` |
| Body | Geist Sans 400 | 15–17px, line-height 1.5–1.7 |
| Labels, card meta | Geist Mono 500 | 12px; column/role/badge labels uppercase with `.04–.06em` tracking |
| Board chalk | Geist Pixel | ≥12px |

- **Zero FOUT:** Every page preloads all three local woff2 files (`geist-sans-variable.woff2`, `geist-mono-variable.woff2`, `geist-pixel-square.woff2`) with `<link rel="preload" as="font" type="font/woff2" crossorigin>` and declares `font-display: block` on `@font-face`. Static fonts and images are served with long cache headers (`public, max-age=3600` locally, immutable in production).

## Approved layout · 12 December 2026

Use the same action hierarchy on both sites. Keep the header independent of the content max-width, with stable scrollbar space, a centred capsule and the brand and theme switch at opposite edges. On phones use the bread mark when the wordmark would crowd navigation.

### onlinesourdough.com

- At 1024 px and above, crop the bakery at the oak sill (504 × 180). Set a continuous warm paper menu flush against the sill. Use fine rules to separate four equal columns. Keep one outer radius and one shadow for the entire counter. Put Follow along, Do it yourself, Done with you and Done for you in Geist Mono above the titles. Follow with short descriptions and aligned pill actions. Use the same 180-pixel cutoff for the portrait crops on the brochure signup and Resources. Extend the hit area over the display case. From 720 to 1023 px use a two-column grid with bottom-aligned crops. Below 720 px use one row per choice. Take a separate 118 × 180 slice per case from the top of the bakery, align it to the bottom and preserve its proportions. The camera, book, starter jar and oven should be visible even at 320 px.
- The three Fermentary illustrations share the same 240 × 128 pixel scene and continuous countertop at y = 84. In step 02 the three layers appear as physical recipe trays with tool marks. Keep the full Resources diagram linked from the copy below.
- The four choices are independent. Reserve numbers for actual sequences.
- Use Gustav in public copy. About tells the personal story. Resources owns the practical method. Lead with the data and context behind software, tools and agents.
- Both /fermentary/details/ and /fermentary/brochure/ render the same signup component. Only the Notion brochure holds commercial details, including prices, time commitments and terms. Keep subscription and delivery logic separate from presentation.

### resources.onlinesourdough.com

- Follow the course hero with the latest guides, a compact diagram generated from the same model as /architecture/, two Work with me portraits cropped at the sill and the Gustav portrait.
- Keep filter order, card width and guide positions stable as results change. Use small icons on cards. Guide pages go straight to their own content after the introduction.

## Components and states

- **Calm liquid glass (floating chrome & offer bands):** `background: var(--glass)`, `backdrop-filter: blur(14px) saturate(1.4)`, `1px solid var(--glass-line)`, `box-shadow: inset 0 1px 0 var(--glass-hi), var(--shadow)` for the nav capsule, theme toggle and offer bands. **Never** layer an artificial top linear gradient over `--band`.
- **Borderless soft cards (Resources content cards):** Content cards on Resources (`.guide-card`, `.use-card`, `.build-row`, `.chapter-card`, `.note-card`, `.course-plan li`) use clean borderless `--surface` (`#fffdf9` light / `#231a14` dark) with soft elevation (`--card-shadow`), with no heavy outlines.
- **Unified grounded hover (Round 14 / 17 / 18):**
  - Nav links & active page pill: `background: var(--glass-hover); color: var(--text)`.
  - Action pills use espresso ink on daylight paper and light paper in evening mode. Keep a subtle inner highlight and a matching chevron.
  - Theme button and jump pills use `background: color-mix(in srgb, var(--glass) 93%, var(--text))`.
  - Bare wordmark (`.brand`) & text CTAs (`.card-cta`, `.text-cta`): dim to `opacity: .72`; text CTAs slide `.25em` right.
- **Header on scroll (soft shadow, no bottom border):** Full-width `92%` `--bg` frosted bar (`blur(16px)`) fades in seamlessly with a subtle ambient elevation shadow (`0 8px 26px -12px rgba(43,27,18,.18)` light / `0 10px 30px -10px rgba(0,0,0,.58)` dark) and **no `border-bottom` line** across both `onlinesourdough.com` and Resources; the nav capsule and theme button drop their glass borders/shadows and sit calmly on the bar.
- **Slim 44px email pill (`.field` / `.signup-pill`):** Borderless white pill (`#fff` light / `#251b15` dark), `44px` height, flush full-height solid dark button (`background: var(--text); color: var(--bg)`), stacks cleanly on `<480px`. Identical across Fermentary, Fermentary brochure, Newsletter, Resources home and Free 3-day course.
- **Chevron:** One icon everywhere: `M6.5 3.5 11 8l-4.5 4.5`, stroke `--accent`, `1.9`. External links add screen-reader-only `(opens in a new tab)`.
- **No meta kickers:** Zero small uppercase labels above headings on any page. Information labels stay (`Done with you`, `DAY 01`, `CHAPTER 01`, tool role tags, Old way / New way headers).

## Imagery, live bakery slices & performance

- **Scene (`scene.mjs`):** Fine-grid `1104×630` pure-code 42-colour 4×4 ordered-dither Walk-In Counter (cropped symmetrically on desktop to `24,0,504,180` with `border-radius: 20px 20px 4px 4px`, `noMelt: true`), featuring one wide arched window left (`cx=100, hw=28`), wall shelf (`x=168`), one framed wall print (The Fermentary, clear of Gustav's hair), natural non-quantized skin/knit shading on Gustav (`zb === 12`) and brushed Apple MacBook Pro Silver laptop (`zb === 28`), and a glowing brick oven with live flickering fire and oven clock on the right. Exports `renderProp()` for canonical shared props and `ditherPrint(src, out, w, h)` for consistent Pair 1 vignettes.
- **Live portrait slices** use `FermentaryBayCanvas.tsx` and Resources’ `bays-live.mjs`. Crop the scene at 118 × 180 logical pixels (236 × 360 canvas pixels). Join the paper and the oak sill edge to edge, with the title directly on the paper. Respect reduced motion.
- The main counter and brochure use one animation controller per mounted scene. Render the active theme in a worker and transfer a single buffer. Fall back to the same renderer on the main thread if workers are unavailable. Pause when hidden or offscreen and show a still frame for reduced motion.
- Use the local WebP portrait and matched light and dark bakery artwork. Reserve image dimensions before the first paint. Test 320, 354, 390, 720, 1024 and wide desktop layouts with both themes and keyboard navigation.

## Words & IP vocabulary

- Keep the headline “Build what your business needs for AI”. Explain what founders and small teams can do with their data and context. Examples span building internal tools and software products, automating workflows and delegating work to AI agents. The hiring analogy explains access, responsibility and review.
- *The Onlinesourdough Method (OSM)* is how you build and maintain your *AI Operating Model*. The model belongs to the business. The *starter* is what carries over from one project to the next. Use *data and context architecture* when explaining how the systems connect. Define *memory buckets* and *context rot* where they help a reader on Resources.
- Write *Gustav*, *Resources*, *The Fermentary* and *Complete Bakes*. Use **1:1** everywhere for the collaboration, including metadata. Keep copy conversational and avoid generic claims, jargon and version numbers.
- Credit Frederik Pahuus for the menu card inspiration and Andreas Elmstrøm on The Fermentary.
