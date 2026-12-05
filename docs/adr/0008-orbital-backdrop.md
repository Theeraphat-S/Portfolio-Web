# 0008. Orbital Backdrop

## Status

Accepted. Amends the WebGL rejection in ADR 0004 and ADR 0005 under the conditions below.

## Context

The owner asked for a 3D space theme. Two earlier decisions stood in the way: ADR 0004 and ADR 0005 rejected Three.js and shader canvases for bundle size, mobile frame rate and battery, and a Space theme added in d3fe80a (a 2.09 MB Earth photo, a visitor theme switch, 298 lines of theme CSS) was reverted four minutes later in 639442f.

Measured on 2026-11-26 before the change: initial JS was 152.41 KB gzip, and `three` alone is 186 KB gzip before tree-shaking (Bundlephobia). The goal agreed in issue #8 was to make the page memorable in the first seconds without competing with the case studies, under every DESIGN.md rule (No Glow, 80 / 15 / 5, existing tokens only).

## Decision

1. **Instrument-drawn, not photographic.** Stars are `ink` points; Earth is a `void` body with a graticule, the Natural Earth 110m coastline and one crisp limb line grading to `primary`. No halo, no blur, no visitor switch, and no restyling of cards, type or copy.
2. **Hand-written WebGL, no dependency.** Three small programs (points, lines, the limb ring), colors read from the CSS tokens. The coastline is converted once by `scripts/build-coastline.mjs` into a 10.7 KB varint binary in `public/orbital/`.
3. **Loaded last.** `OrbitalBackdrop` mounts after the load event and an idle callback, then lazy-loads `OrbitalScene`; the résumé and contact paths never wait on it.
4. **Driven by Story Position only.** The camera makes one orbital pass (Hero limb, faint stars mid-story, Earth and the Chiang Mai pin in Contact) and renders only on scroll, resize and a one-off entrance. It is still when the page is still, so the backdrop-blur panels above it never re-blur on idle frames.
5. **A degrade ladder that ends at today's page.** Below LG: stars only, no coastline. Reduced motion: one still frame at 35%. Save-Data: not loaded. No WebGL or a lost context: no canvas. Slow scroll frames (mean over 20ms across 30 frames): half the stars at DPR 1, then frozen. DPR is capped at 2, and `ORBITAL_BACKDROP_ENABLED` turns it off in one line.

Rejected: Three.js or React Three Fiber (bundle, ADR 0004), OGL (34 KB gzip for features this scene does not use), a photo or video backdrop (the reverted d3fe80a approach), and a 2D canvas (no cheap depth for the limb and coastline).

## Consequences

- Scene chunk 5.98 KB gzip plus the 10.7 KB coastline (LG+ only); initial JS grew 0.24 KB gzip (152.41 → 152.65).
- Page length is unchanged at 1440, 768 and 375 in both languages; the canvas is fixed and adds no scroll distance.
- Lighthouse 13.6 mobile, 8 interleaved runs per production build on one machine: performance median 91.5 before and 89 after, mean 89.4 before and 90.4 after. Both builds swing between about 85 and 97 from run to run, so the difference sits inside the noise. The scene chunk's script costs 52–61ms under the simulated throttle with no long task, and CLS is unchanged (at most 0.009 on both, from the existing page).
- Frame time while scrolling, measured on 2026-12-05 in headed Chrome at 1440×900 (DPR 1, 144 Hz display) with the same script on both production builds (Lenis linear scroll top → bottom → top, 12 s each way, 6 interleaved runs each, b05c2d5 vs 3429278): unthrottled, the median of per-run mean frame time is 7.11ms before and 7.10ms after, both pinned to vsync. With 4× CPU throttling it is 9.73ms before and 10.18ms after (+4.6%), and frames over 20ms rise from 5.9% to 7.5% (medians); p50, p95 and p99 are unchanged. Both are inside the 10% budget from issue #8.
- In Contact, Earth's `void` body reads darker than the lifted Atmosphere behind it: a dark disc with a lit edge, by design.
