# Repository Guide

This repository holds Werner Bisschoff's professional website, CV pipeline, shared career data and job-search tooling.

## Authorship

Follow `AGENTS.md` [AUTHORSHIP]: Werner is the author of public prose, claims and creative direction. AI may research, suggest structure, critique and edit lightly, but must not ghostwrite or publish generated copy as his voice. Treat existing website copy as provisional until Werner's content pass; do not introduce new unapproved marketing copy.

## Commands

Run from the repository root unless noted.

```bash
mise run check            # Validate career data and render resume print HTML to build/cv/print
mise run resume-pdf       # Build production PDFs into build/cv/
mise run website-check    # Astro check, ESLint, Prettier
mise run website-build    # Production Astro build
mise run website-dev      # Astro dev server
mise run fix              # Resume check + website check
mise run build-all        # Resume PDFs + website build
mise run hooks            # Install .githooks into .git/hooks
mise run publish          # Build PDFs, create date tag and push (CI publishes release)
```

Generated output lives in `build/` (ignored): `build/cv/print/{professional,ats}.html` and `build/cv/W_Bisschoff_CV.pdf`, `W_Bisschoff_CV_ATS.pdf`.

## Structure

- `content/career.json` — canonical career facts: person, positioning, employment, independent/community work, skills, education, writing, credentials.
- `content/views.json` — per-output editorial views (`website`, `professional`, `ats`): selected entry and highlight IDs, summary/bio, skills groups, display flags. Facts stay in `career.json`.
- `content/work.yaml` — public selected work (lead studies and supporting entries) rendered by the website work page and homepage.
- `content/star-stories.yaml` — private raw STAR interview archive. It contains unverified claims and is not rendered directly; do not publish wholesale.
- `resume/build-print.mjs` — renders the professional two-page A4 and ATS single-column Letter HTML from `content/`; validates view IDs.
- `resume/print.css` — print styles, including `@font-face` paths into `website/public/brand/fonts/`.
- `resume/export-resume.py` — Playwright export of both PDFs.
- `website/` — Astro 5 + Tailwind 4 + DaisyUI site. Shared design tokens/components live in `src/assets/styles/site.css`; fonts, logos and portrait live in `public/brand/`. Pages: `/`, `/work`, `/notes` (and note detail), `/buildbard`, `/resume`, `/contact`, `/privacy`, `/terms`.
- `website/src/pages/resume.astro` consumes `content/career.json` + `content/views.json` (`website` view) and links to the two PDFs via `src/config/contact.ts`.
- `website/src/pages/buildbard.astro` — standalone Buildbard-branded WIP page; uses scoped `.buildbard-*` styles and its own chrome/theme.
- `docs/` — content and résumé audits, authored-copy commissioning checklist, content model. These are working documents, not public copy.
- `jobs/` — local job-scraping/matching tools. Profile input is `content/career.json`.

## Rules

- Do not duplicate career facts between `content/career.json`, templates or generated files.
- Never render `content/star-stories.yaml` directly or copy its unverified claims; public selected work belongs in `content/work.yaml`. Preserve published note Markdown as the source for `/notes/...` articles.
- Keep the Buildbard page in its own brand theme while sharing fonts/assets; the personal site uses paper/charcoal/copper, Lora/IBM Plex Sans/DM Mono.
- Do not change the contact form's Formspree endpoint or Turnstile site key; do not submit forms during tests.
- Website deploy is a manual Cloudflare Pages upload of `website/dist`; see `website/DEPLOYMENT.md`. Do not deploy without an explicit request.
- Release tags are pushed with `mise run publish`; the GitHub Actions workflow builds and attaches `W_Bisschoff_CV.pdf` and `W_Bisschoff_CV_ATS.pdf`. Old Typst CV sources have been removed.
- Check test/build output before committing; hooks run resume and website checks.
