# Catacomb Trail design spec

Status: Phase 1 implemented 22 Dec 2026 (home, work, Buildbard) — pending Werner's visual review. Tile hiding/revealing was removed the same day at Werner's request; tiles are static and always visible. `mise run website-check` and `mise run website-build` pass; contrast measured AA-or-better for all trail text pairs.
Prototype: `thoughts/catacomb-trail-prototype.html` (ignored scratch file; copy in it is scaffolding, not approved website text).

## 1. Why this direction

Catacomb Trail was selected over Regulars’ Table and Scaffolding Ledger after comparing three prototypes built from the same identity evidence:

- chunked revelation and control over pace (Clank! Catacombs, spreading work over days);
- functional hierarchy — information-rich is welcome, equal-weight clutter is not;
- replayable continuity: where I was, what was decided, what happens next;
- low friction for a neurodivergent audience: no locks, gates, or forced order;
- honest incompleteness: purpose, ideal role, and lessons to teach remain uncertain;
- letting the work speak without requiring personal explanation at work.

Anti-goals: no generic fantasy dressing, dungeon clip-art, skeuomorphism, locked content,
confident expert/visionary positioning, or polished surfaces that hide process.

## 2. Tokens

Reuse the site’s existing font variables; do not add webfonts for this direction.

| Token | Value | Use |
| --- | --- | --- |
| `--trail-ground` | `#161d1a` | Page ground (top) |
| `--trail-ground-2` | `#202923` | Page ground (bottom) |
| `--trail-bone` | `#ece5d3` | Primary text |
| `--trail-bone-dim` | `#c9c0aa` | Secondary text |
| `--trail-route` | `#7fb3a3` | Route, in-progress/unmapped nodes, waypoint labels |
| `--trail-decided` | `#d29a45` | Lead case studies (decided border), paired with visible tier text |
| `--trail-focus` | `#ffd88a` | Focus outline |

Colour rules:

- Ochre marks lead case studies and text selection; lead tiles also carry visible tier text, so state is never colour alone.
- Verdigris marks the route and work in progress.
- State is always carried by text (“Decision kept”, “Next step”, “Open route”), never colour alone.
- Before shipping, verify every text/background pairing meets WCAG AA; adjust bone-dim or tile values if it fails.

## 3. Typography

Use the existing site stacks in `website/src/assets/styles/site.css`:

- Display: `--font-display` (Lora, Georgia, serif) — trailhead title and tile headings.
- Body: `--font-body` (IBM Plex Sans) — tile body, next-step line, footer.
- Labels: `--font-mono` (DM Mono) — eyebrows and waypoint labels.

Scale (from the tightened prototype):

- Trailhead H1: existing `.home-hero h1` scale (`clamp(2.65rem, 6.4vw, 5rem)`, max-width `15ch`).
- Tile headings: existing component scales (no trail-specific type sizes).
- Waypoint label: existing `.eyebrow` (mono, `0.72rem`, `letter-spacing: 0.085em`).
- Body copy: inherited site size/line-height; secondary copy uses bone-dim.

## 4. Layout

- Measure: existing `.wrap` (`--content` + gutters) on all pages; no separate trail column.
- Route: 3px verdigris left border on tiles (6px ochre for lead/decided tiles, which also carry visible tier text); work-page tiles are indented to the content column edge.
- Tiles: existing site card layouts with the route border above.
- Homepage index box: removed at Werner's request.

## 5. Interaction

Tiles are static: every tile body is always visible, with or without JavaScript.
There is no hide/reveal behaviour, no toggle buttons, and no trail JavaScript.
The work index is plain in-page anchors.
Focus shows a 3px `--trail-focus` outline with 3px offset.

## 6. Page mapping

Canonical facts stay in `content/career.json`, editorial selection in `content/views.json`, and case-study data in `content/work.yaml`. This spec introduces no new facts and duplicates none in templates.

Phase 1 (scope of first implementation, decided 22 Dec 2026):

- `website/src/pages/index.astro` — preserve the existing section order and copy: hero becomes the trailhead with “Currently” as the opening waypoints; Currently, lead-study cards, notes and contact carry tile borders (studies in `work.yaml` order); notes and contact remain the final stretch and map exit. Supporting entries stay on `/work` only.
- `website/src/pages/work.astro` — each study is a tile; index anchors land on the matching tile; category in crumbs plus a visible tier label in the header.
- `website/src/pages/buildbard.astro` — fully trail-themed dark page: trail colours, waypoint styling, and the dark-background logo, while keeping the existing Buildbard logo, tagline (“Specify. Build. Verify. Learn.”), and honest current-state facts (“design + runnable example; no runner yet”) unchanged. Its existing dark theme (`theme-buildbard`) converges on the tokens above rather than inventing a second dark scheme.

All chrome pages are styled (scope superseded 22 Dec 2026 at Werner's request): resume/CV web page, notes/blog, contact, category/tag listings, and 404 included, via the `Layout.astro` default. PDF print output unchanged. Buildbard (`chrome={false}`) is fully dark with its dark-background logo.

Implementation files: `website/src/assets/styles/site.css` (scoped `.trail-page` / `.trail-brand` rules)
`website/src/layouts/Layout.astro` (trail default), `website/src/pages/index.astro`,
`website/src/pages/work.astro`, and `website/src/pages/buildbard.astro`.

## 7. Copy governance

Prototype passages are scaffolding for Werner to write, rewrite, or approve before implementation.
In particular, none of these may ship without his approval: the trailhead heading and lede,
tile headings (“Mundane work, less autonomy”, “Games first, then community”, “The CRDT fork”, “A regulars’ table”, “Buildbard: decisions that survive”, “Still exploring”), and footer lines.
Existing positioning decisions remain governed by `docs/content-direction-proposal.md`.

Decisions resolved 22 Dec 2026:

1. Scope: core pages only — homepage, work, and Buildbard. Resume, blog body, notes, and contact form stay unchanged in phase 1 (superseded by decision 5).
2. Homepage tile order: preserve existing sections and copy (trailhead + Currently, lead studies, notes, contact).
3. Buildbard: converge tokens only; keep logo, tagline, and facts as they are.
4. Interaction: no tile hiding/revealing (Werner, 22 Dec 2026) — tiles are static and always visible.
5. Scope: all chrome pages styled, not only core pages (Werner, 22 Dec 2026); contrast verified AA-or-better on every page at desktop and mobile sizes, including the `--paper`-as-text band/footer surfaces and hardcoded `.prose` colour.
6. Buildbard: fully dark mode (Werner, 22 Dec 2026) — `trail-page` added, dark-background logo swapped in, light-section focus override removed.

## 8. Accessibility and print

- Skip link and main landmarks from `website/src/layouts/Layout.astro` stay intact.
- All links are native anchors with visible focus; state is text, not colour alone.
- No content is hidden behind interaction or JavaScript.
- Print: drop dark grounds/tile fills and keep black-on-white text (override tile backgrounds under `@media print`).

## 9. Acceptance checks

- No JavaScript needed: all tile content readable; index anchors land on tiles.
- Keyboard-only: logical order through index and links; focus always visible.
- No reveal/fold controls exist; nothing is hidden at any viewport.
- Reduced motion: no new motion added by the trail theme; pre-existing site handling unchanged.
- Desktop and mobile screenshots inspected; no equal-weight clutter, route never overlaps text.
- Contrast measured for bone/bone-dim on both grounds, form-status colours, and print resets.
- `mise run website-check` passes. If implementation touches `content/career.json` or `content/views.json`, also run `mise run resume-pdf` and visually check both PDFs per `AGENTS.md`.
