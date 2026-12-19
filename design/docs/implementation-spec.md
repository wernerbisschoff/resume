# Implementation specification — design phase proposal

Status: proposed after review of the prototype in `design/`. The production site (`website/`) and the existing résumé sources are unmodified. Implementation waits for Werner's decisions in the review and the copy/fact sign-off recorded in `docs/authored-copy.md` and `docs/resume-audit.md`.

## 1. Design challenges and decisions

These are deliberate departures from the supplied mockup and brief, kept defensible and reversible:

1. **Positioning leads with engineering judgement, not "AI engineer".** The chosen homepage headline is **"How do I know a change is safe?"** with a direct alternative **"I make software changes checkable."** in the design-system page. The copy and work evidence frame Werner as a systems engineer applying verification discipline to AI-assisted work. Cambium is a project, not the personal brand.
2. **Evidence comes before adjectives.** The first viewport contains an engineering question, a concrete background sentence, a currently list with honest project status, and a visible route to work; the Cambium panel follows immediately in Selected Work with its in-development status stated. No availability or adoption claims are made.
3. **Studies distinguish people and limits.** The SOME/IP investigation keeps the attribution boundary explicit (reversible logging toggle owned by Werner; JSON-elimination redesign driven by the team with Werner participating) and states what records do not survive. The request-handler diagram is labelled as explanatory, not a reconstructed profile or flamegraph.
4. **Cambium is presented as a design with a runnable check example, not a released product.** The page explains the intended Seed → Grow → Verify → Learn loop with clearly labelled illustrative examples, shows the actual `examples/check.py` output with its limit, and says the runner does not exist yet. No download, adoption or hosted-service link is implied.
5. **One design system, two identities, no component fork.** Personal paper/charcoal/copper typography and Cambium's petrol/parchment/brass/gold tokens share the same typefaces, spacing, focus rules, link and button primitives. Cambium is scoped through theme tokens (`.theme-cambium*`) so its page can be moved behind its own domain later.
6. **Résumé outputs are one content model with three editorial selections.** Website CV, designed two-page PDF and ATS PDF share facts and provenance; only emphasis, layout and output format differ.
7. **Field notes are framed as evidence, not ghostwritten thought leadership.** Only the two published DeviaTDD articles are included; the notes index adds a short contextual note linking to Cambium and explicitly says original articles and authorship are unchanged. No new article is generated.

## 2. Sitemap and route plan

Production route | Action | Notes
--- | --- | ---
`/` | Redesign | New home composition; home is not copied from mockup pixel-for-pixel.
`/work` | Redesign | Concise index of 5 studies; legacy hash anchors preserved where possible (see below).
`/work/someip-latency` | New page | Full investigation with attribution boundary and limits.
`/work/testing-framework` | New page | FARO test suite / CI study.
`/work/wbus3-mocks` | New page | Ingenics WBUS3 protocol and hardware mocks.
`/work/docker-dev-container` | New page | UMAN Docker development environment.
`/work/crdt-editing` | New page | Divergent Tabletop editing and CRDT design.
`/notes` | Redesign | Preserved published writing index; no new notes in this phase.
`/notes/deviatdd-micro-tdd-loop` | Preserved | Existing article Markdown, typography restyled, links/citations retained.
`/notes/deviatdd-sdd-layers-intro` | Preserved | Same.
`/notes/<other published slugs>` | Preserved | All existing notes remain reachable; prototype only renders the two supplied articles.
`/cambium` | New page | Explicitly in-development; links back to Werner by name.
`/resume` | Redesign | Canonical website CV; nav label "CV" links here. `/cv` 301 → `/resume`.
`/contact` | Redesign | Retains Formspree + Cloudflare Turnstile workflow; prototype form is disconnected and sends nothing.
`/privacy`, `/terms` | Preserve | Review text only to reflect any actual analytics/form changes; no analytics were added to the prototype.
`/blog`, `/blog/<slug>` | 301 | Redirect to `/notes` and `/notes/<slug>` to avoid two canonical article URLs.
`/tag/<tag>` | 301 → `/notes` | Preserve old inbound links; full tag pages can be added later if wanted.
`/cv` | 301 → `/resume` | Convenience alias only.
`bisschoff.dev/*` | Preserve | Existing root-to-`werner.bisschoff.dev` redirect remains unchanged.

### Legacy `/work` fragment URLs

Old hash targets cannot be redirected server-side. Preserve the anchor IDs on the `/work` index or a small inline hash handler, landing visitors on the relevant row when the study has a successor:

- `#study-some-ip-performance-investigation` → someip-latency row (`/work/someip-latency`)
- `#study-docker-development-container` → docker-dev-container row (`/work/docker-dev-container`)
- `#study-kintree-crdt-architecture` → crdt-editing row (`/work/crdt-editing`)

Four legacy anchors have no direct equivalent in the five-study prototype and must not silently disappear: `#study-finite-state-machine-framework`, `#study-nfc-e-ink-label-app`, `#study-deviatdd`, `#study-astro-website-accessibility`. Proposed implementation: keep those stories available either as short archive sections at their original anchors on `/work` or as migrated notes before launch, and preserve the IDs in either case. This is an explicit open decision for Werner; the existing career facts for these remain in the source YAML/STAR stories.

## 3. Architecture and component plan

Stay on the existing Astro 5 + Tailwind/DaisyUI stack; do not introduce a framework or design system dependency for this change. The prototype's semantic HTML/CSS maps directly to Astro components.

Proposed source layout when implementation begins:

- `src/styles/tokens.css` — personal and Cambium custom properties, font-face declarations, base typography.
- `src/styles/components/*.css` or scoped Astro `<style>` — shared component rules; no duplicated Cambium component sets.
- `src/components/` — `BaseLayout`, `SiteHeader`, `SiteFooter`, `Eyebrow`, `TextLink`, `Button`, `Attribution`, `CambiumPanel`, `StudyRow`, `NoteRow`, `DiagramFlow`, `LimitsBox`, `CvSection`, `CvEntry`, `ContactForm`, plus print-only templates under `src/pdf/`.
- `src/data/` or `content/` — `career.json` (typed with Zod/Astro content schema), `views.json`, `studies.json`, note collection. If JSON is retained, add a small validation script; TypeScript typed modules are acceptable if they load the same single documents.
- `src/pages/` — existing Astro route files adapted; notes route keeps Markdown content.

Reuse existing site features: Formspree endpoint and Turnstile site key, GA4 only if its privacy copy is kept, `_redirects` rules, `_headers`, sitemap, trailing-slash policy (`trailingSlash: false` currently). Avoid adding a client script unless interaction requires it; the prototype uses one small progressive script for tabs, prototype-only decision feedback, and field-note scroll containers.

### Content and state contracts

- Navigation order: **Work, Notes, Cambium, CV, Contact**; the current page gets `aria-current="page"`. Wordmark is the typeset name and links home.
- `Attribution` takes explicitly labelled items and tags; on study pages it appears before the narrative and never collapses team work into Werner's first-person account.
- `CambiumPanel` is a link target to `/cambium`, not an announcement of availability. Status text is driven by data, e.g. "Cambium is in development: the current repository contains a design and a runnable check example, not a runner yet."
- `DiagramFlow` renders labelled explanatory nodes only; active nodes must be identified by text and visual treatment, with legend explanation. It is never presented as measured output.
- `LimitsBox` requires a title and at least one limit. Study data fails validation if `limits` is empty.
- `Loop tabs` on `/cambium`: ARIA tablist pattern with roving tabindex, ArrowLeft/Right/Home/End, one visible panel at a time; content readable without JavaScript? Implementation requirement: render all four panels in document order in the no-JS fallback, then progressively enhance to tabs. Prototype depends on JS for tabs, so this is a production enhancement.
- `Decision card`: illustrative buttons only; production page should not pretend to be an application. Their result text is prototype explanatory feedback, not a state change. Add `aria-live="polite"` to feedback status when implemented; prototype currently updates text without live-region semantics (documented limitation).
- `Contact form`: production keeps Formspree + Turnstile. Prototype has native labels and required attributes but no full validation state set; implementation needs visible inline error text, a persistent privacy note, and no success message until the provider confirms delivery.

## 4. Typography, colour and tokens

- Fonts: Lora 400/700, IBM Plex Sans 400/700, DM Mono 400, self-hosted from the Cambium brand font set (OFL files included alongside the prototype fonts). Do not ship Geist alongside them.
- Personal identity: paper `#f8f6f0`, recessed paper `#f1ede4`, charcoal/ink `#272521`, ink-soft `#4f4b43`, muted `#625c52`, copper `#954323`, hover `#76351b`, rules `#cfc7b7` / `#b3aa98`.
- Cambium identity: petrol `#082f2c`, parchment `#fbf6e9`, brass `#95600b` on light, gold `#f5bc56` on dark, muted text `#3d5a55` on parchment and `#b9cec7` on petrol.
- Measured contrast ratios in `scripts/contrast.mjs`: charcoal/paper 14.15; ink-soft/paper 8.03; muted/paper 6.13; copper/paper 6.26; copper-dark/paper 8.47; parchment/petrol 13.39; Cambium dark muted/petrol 8.75; gold/petrol 8.40; brass/parchment 4.92; Cambium light muted/parchment 6.97. Don't use copper-light on dark for body text.
- Layout: max content width 1060px plus responsive gutters; 65ch article measure; Lora display scale from ~36–40px mobile to 64–80px desktop hero; body 18px/1.6 (brief's 1.55 is approximated for article paragraphs, 1.6 for hero lead); DM Mono confined to labels, dates, metadata and code; 2px corners on controls only; flat tonal fields (clay cover, recessed notes band, charcoal contact/footer close) and hard-lined drafting-grid rules replace the plain-paper-only background, with no decorative cards, blurred shadows or smooth gradients.
- Cambium logo usage follows its brand guide: horizontal light on parchment, dark/white on petrol, symbol currentColor inline in the hero card, minimum sizes respected, clear space retained. `assets/logos/*` are copied unchanged from Cambium's brand folder.

## 5. Accessibility, reflow and verification plan

Prototype checks (details and limitations in `docs/checks.md`):

- No horizontal document overflow at 1440, 720, 390 or 320 px across the ten prototype pages (source checks include `rendered/checks.json`).
- Keyboard traversal shows visible copper 2px focus ring; skip link is first stop; primary navigation and links are reachable in order.
- Cambium tab pattern responds to ArrowRight and click; one panel visible; hidden panels are removed from layout.
- Contact prototype submission makes no extra network requests and keeps the URL unchanged.
- Notes wrap wide tables/code in focusable scroll regions; decorative Pandoc line anchors are `aria-hidden` and excluded from name checks.
- Reduced-motion media query disables transitions/smooth scroll.
- PDFs: professional 2 pages A4 (596×843 pt each); ATS 2 pages Letter (612×792 pt each).

Production requirements before launch:

1. Run an automated accessibility audit (axe or equivalent) plus manual screen-reader pass (VoiceOver/Safari and NVDA/Chrome if available) on home, a study, both notes, Cambium tabs, CV and contact form error/success states.
2. Test real browser zoom at 200% and reflow at 320px in Safari and Firefox in addition to Chromium; prototype's "zoom-200-home" is a 720px CSS viewport proxy, not actual Ctrl/Cmd+ zoom.
3. Verify focus order after tab activation; add live-region announcements for tab panel changes if needed; ensure illustrative decision feedback is announced (not just visual text change) when implemented.
4. Check target sizes and touch spacing on physical mobile devices; current prototype has 44px minimum on primary controls but small inline text links remain normal inline links.
5. Validate colour contrast in both themes with a second tool; computed ratio script is evidence of token pairs, not a full rendered-page audit.
6. Test print CSS and PDFs with fonts embedded, links preserved where appropriate, selectable text, tagged structure/reading order for the professional PDF (Chromium PDFs are not automatically tagged; if accessibility tagging is required, consider a different PDF tool), and verify ATS parsing with at least one common parser in addition to visual inspection.

## 6. PDF generation and distribution

Proposed pipeline: generate two standalone HTML documents from `career.json` + `views.json` using the same renderer/validation as the website, then print to PDF in CI with Chromium/Playwright (already available in the prototype) or an approved equivalent. The professional PDF uses A4 fixed pages with page-break control and a reusable print stylesheet; the ATS PDF uses Letter single-column flow with standard headings and system sans-serif fallback. Add a build check that asserts exact page counts (2 professional, 2 ATS) and non-empty text extraction; fail CI on overflow beyond page count.

Existing public links: `https://github.com/wernerbisschoff/resume/releases/latest/download/W_Bisschoff_CV.pdf` is referenced by the live site. Before changing filenames, either keep that release asset updated with the generated professional PDF or add a redirect/release alias; do not break existing downloads. Publish both PDFs as build artifacts/release assets; keep the prototype files in `design/rendered/` out of production deploys.

## 7. Cambium separability and brand governance

Cambium's source of truth remains `/Users/werner/Projects/tools/cambium/assets/brand` (WIP). The prototype imports snapshots into `design/assets/logos` and `design/assets/fonts`; copy only assets allowed for the personal site and keep their provenance documented in the implementation PR. Shared typefaces and token names are the coupling; no JavaScript/CSS component from Cambium's repo is vendored.

For production, place Cambium-specific content and theme overrides behind `/cambium` routes and a `cambium/` content folder/components. If Cambium later launches on its own domain, move that folder and its assets, keep a link back to Werner by name and a reciprocal "Personal site" link, and leave only the homepage panel/anchor behind. Re-check Cambium brand guide before any new Cambium graphic: never alter the supplied Splice Signature SVG, never claim adoption/release/hosted service, and label illustrative examples until real runs exist.

## 8. Maintainability and cleanup

- The prototype is intentionally isolated under `design/` and can be deleted or kept as a reference without touching the live site; production implementation should port components rather than copy the generated HTML wholesale.
- Generated files (`index.html` etc.) are outputs of `scripts/build.mjs` / `scripts/build-print.mjs`; edit source scripts and JSON, not the generated pages. Review scripts are read-only checks.
- `design/` contains only the prototype, its outputs, checks and design documents. No production dependencies or lockfile changes were introduced.
- Prefer plain semantic HTML and CSS custom properties; no component framework is added for a five-page editorial site. Avoid one-off classes when an existing component class fits.
- Keep owner approval explicit: any new prose added after this phase should update `docs/authored-copy.md` status rather than quietly entering the data files.

## 9. Open decisions for Werner before implementation

1. Approve or rewrite every proposed copy passage listed in `docs/authored-copy.md`; confirm the chosen headline or pick the alternative.
2. Confirm the AWS certification status/date; remove the stale "In Progress — Target: 6 Weeks" text from public outputs until then.
3. Decide whether the phone number and legacy `werner@bisschoff.dev` address should remain public; prototype website hides phone, while the professional/ATS views currently set `showPhone: true` and include the legacy contact details.
4. Confirm Cambium's public status, whether its repository/URL can be linked, and whether any start date or adoption claim can be made.
5. Decide how to preserve the four legacy `/work` study anchors listed in section 2.
6. Confirm the preferred title for the Divergent Tabletop role and whether the `/resume` route stays canonical (with `/cv` redirect) or vice versa.
7. Approve the production contact form states and email destination after reviewing the Formspree/Turnstile handoff.
