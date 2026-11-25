---
name: Theeraphat Srimontha Portfolio
description: High-performance mobile systems engineering showcase
colors:
  primary: "#5a86ff"
  signal: "#40dcff"
  status-emerald: "#10b981"
  bg-void: "#060a12"
  surface: "#0f192c"
  surface-raised: "#17233b"
  text-primary: "#f3f6fc"
  text-secondary: "#bdc7d8"
  text-muted: "#94a1b9"
  border-line: "#2d3b57"
typography:
  display:
    fontFamily: "Outfit, IBM Plex Sans Thai, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(2.5rem, 7vw, 6.5rem)"
    fontWeight: 600
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Outfit, IBM Plex Sans Thai, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(1.5rem, 4vw, 2.65rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Outfit, IBM Plex Sans Thai, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Outfit, IBM Plex Sans Thai, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  sm: "4px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.bg-void}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.bg-void}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-outline-hover:
    backgroundColor: "rgba(64, 220, 255, 0.05)"
    textColor: "{colors.signal}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  card-editorial:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.xl}"
    padding: "20px 24px"
---

# Design System: Theeraphat Srimontha Portfolio

## Overview

**Creative North Star: "The Avionics Instrument Deck"**

The visual language of Theeraphat Srimontha's portfolio functions as an advanced flight deck for high-reliability mobile engineering, organized as a **scroll-led narrative journey**. Rather than treating software as abstract styling, the interface mirrors the precision, predictability, and tactile certainty of avionics instrumentation: deep blue-black backgrounds (`#060a12`), layered midnight surfaces (`#0f192c`/80%), 1px laser-etched borders, and razor-sharp typographic telemetry. Every element conveys intentional control—deterministic states, measured frame budgets, and zero unnecessary visual noise.

Primary Blue (`#5a86ff`) carries actions and key text, while Electric Cyan (`#40dcff`) is the signal color for motion and live state across the dark expanse, highlighting system vitals, active state channels, and verified metrics. Typography balances geometric authority with technical clarity: bold, monumental display headlines (`Outfit`) paired seamlessly with Thai humanism (`IBM Plex Sans Thai`) and unyielding monospace data streams (`JetBrains Mono`). Micro-interactions—from Lenis smooth scrolling and pill buttons to sticky multi-beat mobile simulations with live DevTools—are engineered with custom cubic-bezier easing (`0.16, 1, 0.3, 1`) to deliver a true 60–120 FPS feel.

**Key Characteristics:**

- **Obsidian Dark Void**: Total immersion in deep slate-black surfaces (`#060a12` to `#17233b`) that direct immediate focus to project artifacts.
- **Scroll-Led Story Progression**: Continuous narrative journey where technical depth unfolds naturally through scroll-linked sticky runways and live BLoC stream mutations.
- **Laser-Etched Precision**: Restrained 1px borders with subtle linear gradient transitions that outline containers without visual weight.
- **Instrument Telemetry**: Monospace timestamps, sub-millisecond ping metrics, and status pulse indicators that ground claims in living system truth.
- **Slab Rule**: The slab means "you can press this". Only controls (buttons, chips, jump links, form fields, linked contact tiles) have a drawn 1.5px `edge` outline (`#5a6d96`, 3:1 or better on void, surface and raised) and sit on a solid offset block in `slab` (`#2b4275`, `--shadow-hard-*`, no blur). Controls use an 8px radius, not pills. Hover lifts the control off its slab by 1–2px, and press sinks it into the slab (`translate(2px, 2px)`, shadow removed). Neither moves under reduced motion. Content containers (cards, tiles, panels, the case-study bezel) never carry a slab: they are a 1px `line` hairline on `surface`, so a block that casts a shadow is always clickable. Use `.chip` for toggles, tags and jump links, and `.badge-live` (emerald outline on a faintly tinted fill, no slab) for availability status. The structure is borrowed from neo-brutalist UI, but the colors stay Midnight Circuit.

## Colors

**Theme: Midnight Circuit.** A blue-black canvas cut with Primary Blue and Electric Cyan. Tokens live in the `@theme` block of `src/index.css` (`void`, `surface`, `surface-raised`, `primary`, `signal`, `ink`, `muted`, `line`); the Tailwind `zinc`, `cyan`, `sky` and `blue` ramps and `white` are re-tuned to the same blue-slate family, so stock utilities inherit the theme.

### Primary

- **Primary Blue** (`#5a86ff`, `primary`): Primary buttons, links, section eyebrows, key metric values and the hero accent line. Buttons use `void` text on blue (≈5:1).

### Secondary

- **Electric Cyan** (`#40dcff`, `signal`): Motion and live state only — hover and focus states, pulsing indicators (including the DevTools dock heartbeat), the active chapter dot, every progress fill (scroll bar, story rail, beat rail and beat stepper) and the beat-commit light in the case-study runway. A control that is blue at rest turns cyan as a whole on hover: text, border and tint together.

### Tertiary

- **Telemetry Emerald** (`#10b981`): Availability status only — the "Open for Roles" pills in the hero and contact. It does not mark live streams, metrics or outcomes.
- **Rose**: Form validation errors and failed actions only (the contact form, a failed copy). Destructive controls stay neutral.
- **Categories** (e.g. the case study analysis cards) are told apart by label, icon and position, never by extra hues; there is no per-project accent color.

### Neutral

- **Void** (`#060a12`, `void`): Global canvas.
- **Surface** (`#0f192c`, `surface`): Sections and cards; glass cards use it at 80% with 20px blur.
- **Surface Raised** (`#17233b`): Popovers, modals, drawers, nested elements.
- **Deck aliases**: `deck` and `deck-head` alias `surface`; `deck-bar`, `deck-well`, `dock` and `hud` alias `void`. They exist as names only, so the canvas keeps three steps (void, surface, surface-raised) plus translucent white overlays. `device-glass` (`#05060a`) belongs to the device hardware.
- **Ink** (`#f3f6fc`, `ink`): Headlines and primary text.
- **Secondary Text** (`#bdc7d8`, `zinc-300`): Supporting narrative copy.
- **Muted** (`#94a1b9`, `muted` / `zinc-400`): Descriptions and secondary data.
- **Line** (`#2d3b57`, `line`): Card borders and section dividers.

### Named Rules

**The 80 / 15 / 5 Rule.** Roughly 80% dark canvas and space, 15% surfaces and gray text, 5% blue and cyan. Accent color that spreads past that loses its pull.
**The Blue Acts, Cyan Moves Rule.** Blue marks what is important or clickable at rest; cyan appears only when something moves, is hovered, or is live. Never set long body copy in either.
**The No Glow Rule.** Nothing glows: no text-shadow, colored box-shadow or colored drop-shadow on headlines, buttons, dots or cards. Depth comes from the void, surface and surface-raised steps plus hairlines. The case-study beat commit is the one lit moment, and it lights with opacity, not a halo.
**The Telemetry Heartbeat Rule.** Emerald (`#10b981`) is reserved for the availability status, never decorative text, metrics or live streams (those are cyan).
**The Zero-Shift Bilingual Rule.** All text containers supporting Thai and English apply balanced line-heights, flex alignment, and explicit min-heights so toggling languages causes no layout shift.
**The Sticky Viewport Budget Rule.** Pinned demonstration viewports never exceed `calc(100vh - 6rem)`.

## Typography

**Display Font:** Outfit, with IBM Plex Sans Thai and sans-serif fallback  
**Body Font:** Outfit, with IBM Plex Sans Thai and sans-serif fallback  
**Label/Mono Font:** JetBrains Mono, monospace

**Character:** Technical elegance meets geometric structure. Clean Latin letterforms harmonize naturally with IBM Plex Sans Thai for bilingual recruiter readability, while JetBrains Mono provides surgical engineering accuracy.

### Hierarchy

- **Display** (600 SemiBold, sentence case, no trailing period, `clamp(2.5rem, 7vw, 6.5rem)`, line-height `1.2`, letter-spacing `-0.035em`): Monumental hero statement and headline anchors. The leading is set for Thai (stacked vowels and tone marks need it) and used for both languages, so toggling never changes the headline's height.
- **Headline** (600 SemiBold, sentence case, `clamp(1.5rem, 4vw, 2.65rem)`, line-height `1.15`, letter-spacing `-0.025em`): Section titles and philosophical declarations.
- **Title** (600 SemiBold, `1.125rem` / `18px`, line-height `1.3`, letter-spacing `-0.015em`): Card titles, project titles, and modal headers.
- **Body** (400 Regular, `1rem` / `16px`, line-height `1.6`, letter-spacing `normal`, max-width `65-75ch`): Narrative descriptions, case study explanations, and career history.
- **Label** (500 Medium mono, `0.75rem`–`0.8125rem`, letter-spacing `0.02em`, sentence case): Section eyebrows, system specs and telemetry labels. Only literal code tokens (BLoC event names such as `FORM_VALIDATED`) stay in capitals.

Weights stop at 600. Hierarchy comes from size and color, not from heavier weights or capitals.

### Named Rules

**The Technical Eyebrow Rule.** Every chapter after the hero begins with a sentence-case monospace eyebrow, a muted number then the label in Primary Blue (`02 Approach` … `06 Contact`), rendered by `ChapterEyebrow`, which takes both number and label from `src/data/chapters.ts` so they match the StoryProgress tracker (Intro is 01). Sub-headings inside a chapter carry no number; only the 3 scrollytelling beats keep theirs (`01 Form & BLoC intake`), because the sequence is the story.  
**The Mono Is For Data Rule.** JetBrains Mono sets short tokens: eyebrows, labels, numbers, dates, code and event names, and form values such as the email address. Anything with a verb (descriptions, notices, helper text, subtitles) is set in Outfit, so mono keeps meaning "this came from the system".  
**The Dual-Script Baseline Rule.** Thai and Latin typefaces must share proportional leading and word-break rules (`overflow-wrap: break-word`, `word-break: break-word`) to prevent jagged layout shifts when switching languages.

## Layout & Spatial System

The spatial model employs an asymmetric 12-column responsive grid framed within centered containers:

- **Maximum Content Width:** `max-w-5xl` (1024px) for reading sections, navigation, and bento grids; `max-w-6xl` (1152px) for the main application shell; `max-w-7xl` (1280px) for wide telemetry decks and editorial hero headers.
- **Section Spacing Rhythm:** Standard vertical rhythm is `py-16` (64px) on mobile scaling to `py-24` (96px) on desktop viewports.
- **Dividing Boundaries:** Sections are demarcated by a still `border-b border-line`.
- **Grid Background:** Ultra-subtle 56px technical grid lines (`rgba(90, 134, 255, 0.05)`) provide depth behind transparent containers.

## Elevation & Depth

Surfaces rely on glassmorphism and edge reflection rather than deep opaque drop-shadows. Surfaces feel laser-machined from tinted dark quartz.

### Shadow Vocabulary

- **Overlay Shadow** (`--shadow-modal`, `--shadow-drawer`): Neutral black only, for the modal and the DevTools drawer that float above the page.
- **Dock Elevation** (`0 12px 32px rgba(0, 0, 0, 0.65)`): Deep shadow applied to floating telemetry and chapter indicators.

### Named Rules

**The Glass Before Blur Rule.** Transparent containers must always combine translucent dark backgrounds (`rgba(15, 25, 44, 0.8)` or `void/85` for compact floating pills) with `backdrop-filter: blur(16px–20px)` and a `1px` `line` (`#2d3b57`) border. Blur without border definition is prohibited.  
**The Neutral Shadow Rule.** Floating things (modal, drawer, dock) take a black shadow. Content cards take none. The only other shadow is a control's slab, which is a solid block, not a blur.

## Shapes

- **Interactive Controls:** 8px radius (`rounded-lg`) slab for action buttons, chips and jump links; status badges use 6px. No pills.
- **Structural Containers:** Smooth rounded rectangle (`rounded-xl` / `12px` to `rounded-2xl` / `16px`) for case study cards, telemetry decks, and modal sheets.
- **Micro Badges:** Subtle `rounded` (4px to 6px) for metric tags, architecture chips, and date markers.

## Components

### Buttons

- **Shape:** 8px radius slab (see the Slab Rule), not a pill.
- **Primary:** Background `#5a86ff`, text `#060a12`, font `Outfit` 500 (`14px`), padding `12px 24px`, sentence case (`Explore work`).
- **Hover / Focus:** Shifts background to Electric Cyan `#40dcff` and lifts 1px off its slab; nothing glows.
- **Outline / Ghost:** Background `transparent`, border `1px solid #2d3b57`, text `#f3f6fc`. On hover, border shifts to `rgba(64, 220, 255, 0.45)` and text shifts to `#40dcff`.
- **Tonal:** Background `#17233b` (surface-raised), border `1px solid #2d3b57`, text `#f3f6fc`; hover turns border and text cyan. For secondary actions inside a card (Copy email).
- **Sizes & state:** `btn-sm` (13px label, 44px minimum height) for footers and inline actions; a disabled button drops to 50% opacity and does not lift or press.

### Cards & Containers

- **Corner Style:** Rounded 12px (`rounded-xl`) or 16px (`rounded-2xl`).
- **Background:** `rgba(15, 25, 44, 0.8)` with `backdrop-blur(20px)`.
- **Border:** `1px solid #2d3b57`.
- **Hover Treatment:** Border shifts to `rgba(64, 220, 255, 0.35)`; nothing moves or glows. A card that is itself a link is the exception and becomes a control (Slab Rule).
- **Internal Padding:** `p-5 sm:p-6` for bento cards; `p-6 sm:p-8` for flagship case study containers.

### Bezel Container (`.bezel` / `.bezel-core`)

- **Use:** Key containers only: the hero "What I built" card, the contact email card and form panel, each case-study card and the project modal. Never a bezel inside a bezel, and never on ordinary bento cards or tiles.
- **Structure:** The tray (`.bezel`) is a 1px `white/6%` hairline over a `white/2%` fill with 6px padding; the card inside (`.bezel-core`) keeps its `surface` fill and `line` border and adds a `white/6%` inset top highlight. Set the tray radius with `[--bezel-radius:1.5rem]` (default 1.25rem); the core radius follows it (tray minus 7px), so the curves stay concentric.
- **Size:** The tray adds 7px per side, so trim the core's padding by about 6px to keep the container's footprint and the page length unchanged.

### Nested CTA Icon (`.cta-icon`)

- **Use:** The trailing arrow of a primary CTA (hero Explore work and Resume, View case study, Open email draft). Leading icons stay bare.
- **Structure:** A 28px circle wrapping the icon (`aria-hidden`), `bg-void/15` on filled buttons and `bg-white/[0.06]` on outline ones, flush with a reduced right padding (`pr-1.5`–`pr-2`). On a full-width button it sits absolutely at `right-2` so the label stays centred.
- **Motion:** On hover or keyboard focus the circle nudges toward its arrow (2px right, 1px up; `.cta-icon-down` moves 2px down) and scales to 1.05 on `--dur-fast` / `--ease-out-expo`, on top of the button's own lift. Under reduced motion it holds still.
- **Strokes:** Lucide icons in the site chrome draw at 1.5 (1.75 for 12–14px icons) from one rule in `src/index.css`; icons inside `[data-app-screen]` (the in-phone apps) keep Lucide's default.

### Avionics Story Progress Indicator (`StoryProgress`)

- **Desktop (2XL+):** Fixed vertical tracking rail at `fixed left-8 top-1/2 -translate-y-1/2 z-30`. Features vertical connecting rail (`story-progress-line`) and 6 illuminated progress dots (`story-progress-dot`):
  - Inactive state: 6px muted zinc ring.
  - Passed state (`is-passed`): illuminated cyan core.
  - Active state (`is-active`): still cyan beacon, scaled 1.45×, no halo. It does not pulse; the dot eases between states on `--dur-fast`.
  - Telemetry label readout: `01 / 06` chapter index and sentence-case monospace title (`Intro`, `Approach`, `Selected work`, `Capabilities`, `Experience`, `Contact`).
- **Rail fill:** A `story-progress-fill` line over the rail fills one segment per chapter (dot to dot, with an end cap after the last), so it reads as chapter progress rather than a second whole-page bar.
- **Top bar (<2XL only):** A 1px `signal/70` line across the top tracks the whole page with no spring, since below 2XL the pill shows only the current chapter. At 2XL+ it is hidden because the rail already covers the whole story.
- **Mobile & Tablet (<2XL):** Floating pill capsule at `fixed bottom-4 right-4 z-30` with `bg-void/90`, `backdrop-blur`, and border `line`, hidden on the intro. It opens the chapter menu and carries a 1px signal line along its bottom that fills with the current chapter's progress.

### Chapter Atmosphere (`Atmosphere`)

- **Layer:** Fixed behind the content: one `surface`-tone lift layer whose opacity changes. No colored light: radial blue or cyan washes behind content are not used.
- **Per-chapter lift:** Intro stays on the void; Approach lifts to 45%; Selected work 20%; Capabilities 50%; Experience 22%; Contact 75%. Each value holds through its chapter and blends across the boundary (±0.2 chapter).
- **Restraint:** The lift tops out near `surface` (`#0f192c`), a tone step inside one neutral. Reduced motion holds the intro value.

### Orbital Backdrop (`OrbitalBackdrop`)

- **Layer:** A fixed WebGL canvas above Atmosphere and the grid, below the content: seeded `ink` stars and a hairline Earth (graticule in `line`, Natural Earth 110m coastline in `muted`, body filled with `void`). Backdrop only; no card, type or copy changes with it.
- **Limb:** One crisp line, about 1.2px, grading from `line` to `primary` on the lit side. No halo, no blur. It catches `signal` only while Earth comes into view, and fades back within about 200ms.
- **Stars:** 1–1.75px, never above 50% opacity, most under 25%. No blue or cyan stars. Below LG the faint ones are lifted (still capped at 50%) because a portrait phone sees a narrow slice of the sky.
- **Story:** One orbital pass on **Story Position**: the limb at the Hero's lower right, faint stars from Approach to Experience, and Earth back on the right in Contact with the Chiang Mai pin and one mono data label (`CNX · 18.79°N 98.99°E`, `muted`, LG+ only). Intensity per chapter: Intro 100%, Approach 50%, Selected work 15%, Capabilities 35%, Experience 30%, Contact 100%, blended ±0.2 chapter like Atmosphere.
- **Motion:** Still when the page is still; it renders only on scroll, resize and its one entrance (stars fade in, the limb draws in, on `--dur-slow`). Reduced motion holds one frame at the opening pose at 35% intensity.
- **Degrade ladder:** Below LG, stars only and no coastline download. Save-Data never loads it. No WebGL or a lost context leaves no canvas. Scroll frames averaging over 20ms step down to half the stars at DPR 1, then freeze. DPR is capped at 2. The `ORBITAL_BACKDROP_ENABLED` flag turns it off.

### Chapter Bridge (`ChapterBridge`)

- **Role:** The lead line under each chapter heading after the intro, written to pick up from the chapter before it (copy in `src/data/chapters.ts`).
- **Motion:** Words light from 28% to full opacity as the line scrolls from 95% to its end at 80% of the viewport, so a chapter jump always lands on fully lit text. Thai is segmented with `Intl.Segmenter`; without it the line lights as one piece.
- **Layout:** Both languages share one grid cell like `BilingualStack`; only the visible language is split into word spans.

### Hero Eyebrow & Language Control Deck

- **Location:** Header eyebrow row within `Hero.tsx`.
- **Composition:** Combines the developer name badge (`THEERAPHAT SRIMONTHA • OVEN`), engineering pill (`FLUTTER & BLoC`), and instant language toggle button (`toggleLang`).
- **Language Button:** Pill badge with `bg-white/[0.04] hover:bg-white/[0.08]`, border `white/[0.08]`, displaying active language indicator with fixed widths to guarantee zero layout shifts.

### Signature Component: Sticky Scrollytelling Runway & DevTools Dock

- **Sticky Viewport:** High-fidelity smartphone shell pinned at `sticky top-16` on desktop (`lg+`, motion allowed), scaled down to fit short viewports. It holds still: the beat commit is its only motion.
- **Scrub:** `useBeatScrub` maps the beat list to scroll. The HUD above the device carries a three-segment rail that fills continuously; beat cards ease from 55% to full opacity under the reading line (50% of the viewport); the device screen changes only after the reading line clears a beat boundary by 32px. Clicking a beat scrolls to it.
- **Beat Commit (the authored moment):** Each emitted beat change plays one coordinated 520ms sequence on `EASE_OUT_EXPO` (`BEAT_COMMIT` in `src/lib/motion.ts`): the aluminium band catches a cyan edge light (opacity), a single signal line crosses the screen in the scroll's direction (down for a later beat, up for an earlier one; one translate, clipped by the screen), a signal hairline draws across the new beat's top rule and cools to blue, and the dock's new event row streams in left to right (clip-path) with a cyan edge that fades out. It runs in the pinned and stacked layouts. Under reduced motion none of it renders: the state changes instantly.
- **Stacked Runway:** Below `lg`, and with reduced motion, nothing pins: the stage text and a 3-step stepper sit above the device. Each step carries a bottom fill that tracks the scroll (reading line at 60%), and the steps advance as the device scrolls past unless motion is reduced.
- **Jump Nav:** The Selected Work header links to each case study (`NCDs Screening`, `Pinto App`, `Retail POS`) in place of a filter, so the page length under the runways never changes.
- **Device Shell:** Laser-beveled smartphone frame with acoustic speaker, dynamic island pill, and simulated mobile OS status bar.
- **Interactive State Switcher:** Tabbed screen toggles swapping between simulated native Flutter screens (NCDs Screening, Pinto Logistics, POS System).
- **Live Event Dock (`LiveEventDock`):** Attached immediately beneath the phone frame, streaming live BLoC events (`tag`, `stateName`, `details`, `latencyMs`) reactively as beats trigger or user clicks buttons inside the simulated app.
- **DevTools Drawer (`DevToolsDrawer`):** Slide-out avionics drawer containing 3 interactive engineering tabs:
  1. _State Stream_: Living event history log with JSON payloads.
  2. _Code Viewer_: Real-world Dart BLoC and Clean Architecture code snippets.
  3. _Widget Tree_: Interactive tree visualization of the Flutter widget hierarchy.
- **The 3-Beat Visual Cadence:** Each case study unfolds across 3 scroll-scrubbed beat milestones mapped to simulated device screens, emitting one stream event per beat change:
  - **NCDs Risk Screening App**:
    - _Beat 1 (Presentation & Intake)_: `NcdsScreen` vitals validation sliders emit `UpdateVitalsEvent` with zero network latency.
    - _Beat 2 (Deterministic Engine)_: Automated risk calculation engine transitions to `RiskEvaluatedState` and highlights low/moderate/high tier cards.
    - _Beat 3 (Persistence & Infrastructure)_: REST API record submission to MySQL and PDF report export dispatch (`RecordSubmittedState`).
  - **Pinto Logistics Commercial App**:
    - _Beat 1 (Presentation & Intake)_: `PintoScreen` hybrid WebView menu inside the native shell (`WebViewMenuLoadedState`).
    - _Beat 2 (Deterministic Engine)_: Gamified chat streaks interaction with daily flame counter and reward multiplier calculation (`StreakCountState`).
    - _Beat 3 (Persistence & Infrastructure)_: Profile API sync of streak points shared across native and WebView screens (`ProfileSyncedState`).
  - **Retail POS Module**:
    - _Beat 1 (Presentation & Intake)_: `PosScreen` cart mutation and tax/total calculation (`CartUpdatedState`).
    - _Beat 2 (Deterministic Engine)_: Network disconnection simulation writing transactions to a local SQLite queue (`OfflineModeActiveState`).
    - _Beat 3 (Persistence & Infrastructure)_: Reconnect replays the queue with idempotency keys (`TransactionsSyncedState`).

## Motion

- **Tokens:** One curve, `--ease-out-expo` (`cubic-bezier(0.16, 1, 0.3, 1)`, `EASE_OUT_EXPO` in JS). Three durations: `--dur-fast` 160ms (hover, press, feedback), `--dur-base` 250ms (screen swaps, snackbars, routine state), `--dur-slow` 500ms (section entrances). Tailwind's bare `transition` utilities default to 160ms on the same curve; longer ones use `duration-(--dur-base)` / `duration-(--dur-slow)`. Exits run faster than entrances (`EXIT_FADE`).
- **Entrances:** Every section uses `FADE_UP` with `IN_VIEW` (`once`, `-60px`), and the hero's load sequence uses `STAGGER` around it. `FADE_UP` starts at 20% opacity and 18px down, so a fast jump never lands on a blank chapter. No scroll-linked entrances.
- **Scroll layers, in order of voice:** the case-study runway (beat scrub, beat commit) leads; Atmosphere (chapter light), the Orbital Backdrop (camera on the story) and ChapterBridge (word lighting) stay quiet underneath; progress belongs to one family: the story rail at 2XL+, the chapter pill and the 1px top bar below it. Nothing else moves with the scroll.
- **Hover and press:** Buttons lift 1px on hover and settle with `scale(0.98)` when pressed (`.btn-editorial`, `btn-lift` for custom pills, `btn-press` for toggles that do not lift). Arrow icons nudge only on link CTAs. Cards change their border only. Other controls dim to 80% while pressed.
- **Reduced motion:** No travel, no pinning, no beat commit, no scrub; states change instantly and meaningful colour/opacity changes remain.

## Do's and Don'ts

### Do:

- **Do** anchor every claim with verified metrics (e.g. `100% Accuracy`, `60-120 FPS`, `4 Semesters`).
- **Do** wrap code terms, architecture patterns, and technical keywords in monospace styling (`font-mono`).
- **Do** respect `prefers-reduced-motion` across all spring physics, particle systems, and 3D tilts.
- **Do** maintain bilingual typography balance, ensuring line wraps and heights look natural in both Thai and English.
- **Do** keep the device stage label in step with the active scroll beat (in flow, never sticky below `lg`).

### Don't:

- **Don't** use solid high-contrast borders (e.g., solid `#ffffff` or solid `#40dcff`); borders use the `line` token (`#2d3b57`).
- **Don't** flood screen backgrounds with bright or neon fills; background canvas remains Midnight void (`#060a12`).
- **Don't** apply cyan color to long body copy; reserve it exclusively for accents, active states, and key data.
- **Don't** introduce layout shifts when toggling languages or switching between scrollytelling beats.
- **Don't** resurrect obsolete navigation patterns (top floating navbar dock or preloader splash screen) in active components.
