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

## Shared layout · 12 December 2026

Use the same action hierarchy on both sites. Keep the header independent of the content max-width, with stable scrollbar space, a centred capsule and the brand and theme switch at opposite edges. On phones use the bread mark when the wordmark would crowd navigation.

### onlinesourdough.com · local review, 15 December 2026

- Give major sections 100–128 px on phones and up to 180 px on desktop. Group actions with their copy. Let the personal examples sit on the page with small pixel illustrations. Keep the table vignette on the dedicated Fermentary page.
- Use the same inset around the hero. Centre the headline independently of the portrait. On phones the portrait sits on the lower right edge of the scene so the headline can use the full width. Stack the two hero actions without arrows.
- Show the same bakery twice with a wider first scene. Use the full 504 × 180 scene in both places. The first is a continuous loop. Gustav stays at the desk. In a 26-second loop he reads a card, sets it down, types, watches Loom draft a plan and presses return after reviewing it. The desk pose replaces the upright sleeves with two articulated arms. Keep walking, crouching and carrying out of the scene. Loom has a white round face and two blue eyes, repeated beside the story about sharing a publishing plan. Keep the first frame meaningful for reduced motion. Pause the renderer offscreen.
- The second scene welcomes the visitor to the counter. Use “Start here” in navigation, “Explore” for the secondary hero link, “Welcome” on the board and “Ways to start” in the footer. The counter is a setting. The four choices are independent and have no collective product name. Use #start and keep #menu working for existing links.
- Give Videos, Resources, The Fermentary and Complete Bakes one continuous sheet of paper, four across from 720 px and two by two below. Keep the four modes in Geist Mono and the pill actions aligned. Retain the portrait slice on brochure signup.
- Keep the art in steps 01 and 03. Step 02 uses the shared ArchitectureLayers component. Use the stone, blue and sage layer colours from Resources in both themes. Set Collaboration Layer, Agent Layer and Context Layer in live text over the same pixel wall and counter as the adjacent steps. Explain the layers in the copy below. Keep tool marks and implementation detail on the linked Resources page.
- Keep gustavonline as the personal entry point. Complete Bakes belongs to onlinesourdough. The primary hero action “Work with me 1:1” leads to The Fermentary. Follow this section with the newsletter. Keep Complete Bakes as a scoped project option at the counter and in the footer.
- Both /fermentary/details/ and /fermentary/brochure/ render the same signup component. Only the Notion brochure holds commercial details, including prices, time commitments and terms. Keep subscription and delivery logic separate from presentation.

### resources.onlinesourdough.com

- Follow the course hero with the latest guides, a compact diagram generated from the same model as /architecture/, two Work with me portraits cropped at the sill and the Gustav portrait.
- Keep filter order, card width and guide positions stable as results change. Use small icons on cards. Guide pages go straight to their own content after the introduction.

## Components and states

- **Calm liquid glass (floating chrome & offer bands):** `background: var(--glass)`, `backdrop-filter: blur(14px) saturate(1.4)`, `1px solid var(--glass-line)`, `box-shadow: inset 0 1px 0 var(--glass-hi), var(--shadow)` for the nav capsule, theme toggle and offer bands. **Never** layer an artificial top linear gradient over `--band`.
- **Borderless soft cards (Resources content cards):** Content cards on Resources (`.guide-card`, `.use-card`, `.build-row`, `.chapter-card`, `.note-card`, `.course-plan li`) use clean borderless `--surface` (`#fffdf9` light / `#231a14` dark) with soft elevation (`--card-shadow`), with no heavy outlines.
- **Unified grounded hover (Round 14 / 17 / 18):**
  - Nav links & active page pill: `background: var(--glass-hover); color: var(--text)`.
  - Action pills (`.btn`, `.link`, `.hero-cta-primary`, `.hero-cta-secondary`, `.menu-action`): calm Liquid Glass with top specular highlight (`inset 0 1px 0`), `backdrop-filter: blur(14px) saturate(1.4)`, GPU compositing (`transform: translateZ(0)` to prevent flicker over animated bakery canvases), and **no trailing arrows or chevrons**. Primary actions use espresso glass in light mode and warm paper glass in dark mode; secondary actions use frosted warm glass.
  - Theme button and jump pills use `background: color-mix(in srgb, var(--glass) 93%, var(--text))`.
  - Bare wordmark (`.brand`) & text CTAs (`.card-cta`, `.text-cta`): dim to `opacity: .72`; text CTAs slide `.25em` right.
- **Header on scroll (soft shadow, no bottom border):** Full-width `92%` `--bg` frosted bar (`blur(16px)`) fades in seamlessly with a subtle ambient elevation shadow (`0 8px 26px -12px rgba(43,27,18,.18)` light / `0 10px 30px -10px rgba(0,0,0,.58)` dark) and **no `border-bottom` line** across both `onlinesourdough.com` and Resources; the nav capsule and theme button drop their glass borders/shadows and sit calmly on the bar.
- **Slim 44px email pill (`.field` / `.signup-pill`):** Frosted `44px` liquid-glass capsule (`padding: 3px`, `1px solid var(--glass-line)`, `inset 0 1px 0 var(--glass-hi)`, `backdrop-filter: blur(14px) saturate(1.4)`) with a nested **toasted-oat Liquid Glass** `Subscribe` pill (`linear-gradient(180deg, rgba(226,208,184,.88), rgba(206,182,150,.82))` light / `linear-gradient(180deg, rgba(224,190,152,.28), rgba(188,148,108,.20))` dark, `1px solid rgba(43,27,18,.16)` / `rgba(255,242,223,.22)`, top specular highlight, `--accent-ink` chevron) so newsletter signup has clear contrast against the input and shares the liquid-glass language while staying lighter than primary dark espresso `.btn` actions. Stacks cleanly on `<480px`. Identical across onlinesourdough, Fermentary brochure, Newsletter, Starters and Free 3-day course. Consent reads: *Personally written by Gustav and Loom. Unsubscribe anytime.*
- **Architecture layers & neutral callouts (light & dark mode, zero yellow `--paper`, zero neon green, zero reddish clay):** Consistent across `onlinesourdough.com`, `gustavonline.com`, and `starters.onlinesourdough.com`:
  - **Neutral callout boxes** (`.method-rows`, `.method-connector-badge`): crisp warm white (`rgba(255,253,249,.84)` / `rgba(43,27,18,.14)` light; `rgba(255,246,234,.04)` / `rgba(255,242,223,.14)` dark).
  - **Collaboration Layer** (`--lay-collab`): **Cool Pewter Grey** (`rgba(232,232,230,.62)` / `rgba(118,118,114,.26)` light; `rgba(210,214,218,.08)` / `rgba(210,214,218,.22)` dark).
  - **Agent Layer** (`--lay-agent`): **Soft Slate Blue** (`rgba(216,232,248,.54)` / `rgba(102,152,202,.30)` light; `rgba(104,168,224,.12)` / `rgba(130,188,240,.28)` dark).
  - **Context Layer & homepage `Your starter` callout** (`--lay-ctx`, `.method-starter-result`): **Warm Oat-Amber** (`rgba(226,208,184,.56)` / `rgba(150,108,66,.32)` light; `rgba(213,154,92,.14)` / `rgba(224,170,112,.32)` dark).
  - **Inner layer cards** (`.om-card`): translucent lift (`rgba(255,253,249,.70)` light / `rgba(20,15,12,.44)` dark) so each layer's hue reads cleanly in both themes.
- **Chevron:** One icon everywhere: `M6.5 3.5 11 8l-4.5 4.5`, stroke `--accent`, `1.9`. External links add screen-reader-only `(opens in a new tab)`.
- **No meta kickers:** Zero small uppercase labels above headings on any page. Information labels stay (`Done with you`, `DAY 01`, `CHAPTER 01`, tool role tags, Old way / New way headers).

## Imagery, live bakery slices & performance

- **Scene (`scene.mjs`):** Fine-grid `1104×630` pure-code 42-colour 4×4 ordered-dither Walk-In Counter (cropped symmetrically on desktop to `24,0,504,180` with `border-radius: 20px 20px 4px 4px`, `noMelt: true`), featuring one wide arched window left (`cx=100, hw=28`), wall shelf (`x=168`), one framed wall print (The Fermentary, clear of Gustav's hair), natural non-quantized skin/knit shading on Gustav (`zb === 12`) and brushed Apple MacBook Pro Silver laptop (`zb === 28`), and a glowing brick oven with live flickering fire and oven clock on the right. Exports `renderProp()` for canonical shared props and `ditherPrint(src, out, w, h)` for consistent Pair 1 vignettes.
- **Live portrait slices** use `FermentaryBayCanvas.tsx` and Resources’ `bays-live.mjs`. Crop the scene at 118 × 180 logical pixels (236 × 360 canvas pixels). Join the paper and the oak sill edge to edge, with the title directly on the paper. Respect reduced motion.
- The main counter and brochure use one animation controller per mounted scene. Render the active theme in a worker and transfer a single buffer. Fall back to the same renderer on the main thread if workers are unavailable. Pause when hidden or offscreen and show a still frame for reduced motion.
- Use the local WebP portrait and matched light and dark bakery artwork. Reserve image dimensions before the first paint. Test 320, 354, 390, 720, 1024 and wide desktop layouts with both themes and keyboard navigation.

## Words & IP vocabulary

- Open in Gustav’s voice with “I help founders and small teams” and name the work he does. Keep the bakery metaphor for the personal story. Cover both sides of the business opportunity. A team can automate work or cut costs, and it can also turn expertise into software or a service to sell. Use a real example to introduce the starter. Explain what founders and small teams can do with their data and context. Examples span building internal tools and software products, automating workflows and delegating work to AI agents. The starter belongs to the business. The oven is the model it can replace.
- *The Onlinesourdough Method (OSM)* is how you build and maintain your *AI Operating Model*. The model belongs to the business. The *starter* is what carries over from one project to the next. Use *data and context architecture* when explaining how the systems connect. Define *memory buckets* and *context rot* where they help a reader on Resources.
- Write *Gustav*, *Resources*, *The Fermentary* and *Complete Bakes*. Use **1:1** everywhere for the collaboration, including metadata. Keep copy conversational and avoid generic claims, jargon and version numbers.
- Keep the footer to the gustavonline link and social profiles.
