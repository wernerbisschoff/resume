# bisschoff.dev redesign — design-phase workspace

This directory is an isolated design prototype and evidence package. **The production website (`../website/`), résumé sources and deployment are untouched.** Nothing in this directory is wired into the live site yet.

Start with `design-review.html` (open locally in a browser) for a visual index of routes, screenshots, PDFs and decisions. The written proposals are in `docs/`.

## What is here

```text
design/
  design-review.html       visual review index: routes, previews, PDFs, docs, open decisions
  index.html               prototype home
  work/                    work index + 5 linked studies
  notes/                   notes index + both preserved published articles
  cambium/                 Cambium in-development page
  cv/                      website CV mockup
  contact/                 redesigned contact page (disconnected prototype form)
  design-system.html       shared tokens, specimens, components, headline comparison
  print/                   print HTML outputs generated from shared career data
  rendered/
    previews/              desktop (1440) + mobile (390) screenshots, PDF previews, interaction/zoom shots
    checks.json            recorded layout/link/name/interaction/PDF check results
    W_Bisschoff_Resume_Two_Page.pdf   professional two-page A4 résumé mockup
    W_Bisschoff_Resume_ATS.pdf        single-column ATS résumé mockup
  content/
    career.json            structured facts for experience, education, projects, skills, writing
    views.json             editorial selections per output (website, professional PDF, ATS PDF)
    studies.json           linked work studies and diagram metadata
  scripts/
    build.mjs              builds prototype pages
    build-print.mjs        builds print/professional.html and print/ats.html
    render.py              renders PDFs, screenshots, interaction checks and rendered/checks.json
    contrast.mjs           computed contrast ratios for token pairs
  assets/
    styles.css             shared design system (personal identity + scoped Cambium tokens)
    print.css              print/PDF rules
    scripts.js             progressive interactions (tabs, illustrative decision, form guard, scroll regions)
    fonts/                 copied Cambium brand fonts (Lora, IBM Plex Sans, DM Mono + OFL licences)
    logos/                 copied Cambium brand SVGs (unchanged)
    img/                   pixel portrait
    notes-fragments/       pandoc-converted copies of the two existing published notes
  docs/
    personal-brand.md      personal brand specification derived from Cambium's design system
    implementation-spec.md proposed production architecture, routes, accessibility and PDF pipeline
    content-model.md       shared structured content model for website and résumé outputs
    resume-audit.md        résumé audit, missing information and decisions
    authored-copy.md       commissioning checklist for all new/proposed public prose
    checks.md              what was tested, results, and what remains unverified
```

## Rebuild

Requires Node, Python 3 with Playwright and pypdf installed, `pdftoppm`, and Google Chrome. These were already available in the design environment; no production dependencies or lockfile changes were made.

```sh
cd design
node scripts/build.mjs
node scripts/build-print.mjs
python3 scripts/render.py
node scripts/contrast.mjs
```

Generated HTML, PDFs and screenshots are outputs — edit `scripts/` and `content/`, not generated pages. The prototype form sends nothing and makes no external network requests.

## References and source authority

This work was designed from:

- `../website/Bisschoff-Design-Brief.md` — full design brief.
- `../website/Bisschoff-Home.png` — homepage mockup used as directional inspiration, not traced literally.
- `/Users/werner/Projects/tools/cambium/assets/brand/` — Cambium brand package: tokens, fonts (with OFL licences), logos and guide. The Cambium page uses the supplied logo SVGs unchanged and only links to confirmed status; the repository currently contains a design and runnable example, not a runner or hosted release.
- `/Users/werner/Projects/personal/resume/content/*.yaml`, `website/src/data/post/*.md` and existing live routes — source of preserved career history and published writing.
- `../AGENTS.md` (authoring section) — Werner owns public prose, claims and creative direction; AI may research, suggest structure, critique drafts, lightly edit and handle formatting/verification, but never ghostwrite voice or invent facts. Design moves freely; proposed copy is labelled for review. See `docs/authored-copy.md` and `docs/content-model.md`.

## Status

Design phase only; ready for review. Key decisions, open questions and required owner input are collected in `design-review.html` and `docs/`. Do not deploy or implement production changes until the review decisions are resolved.
