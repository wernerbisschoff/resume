# AGENTS.md

### [AUTHORSHIP]

- **Written by me, informed by AI.** Werner is the author of all public prose, claims and creative direction. AI may research, ask questions, suggest structure, critique drafts, edit lightly for clarity and consistency, and handle menial formatting, rendering and verification — never ghostwrite the voice or invent experiences, opinions or metrics.
- Public copy must trace to Werner's own written or explicitly approved words. Treat AI-assisted drafts as proposals until he rewrites or approves them; never publish or deploy generated copy as his voice.
- Design-phase prototype copy is scaffolding for review, not approved website content. Keep every new or proposed passage listed for Werner to write, rewrite or approve before implementation.

### [PRESENTATION]

- Canonical career facts live in `content/career.json`; editorial selections per output live in `content/views.json`
- Resume layouts live in `resume/`; website pages live in `website/src/`
- Never duplicate career facts in templates or generated files
- No `.tex`/Typst resume sources may be reintroduced

### [VERIFICATION]

- Always run `mise run check` before committing
- Run `mise run resume-pdf` after changing career data, `views.json`, `resume/print.css` or `resume/build-print.mjs`, then check both PDFs visually and verify page counts and page-1 fit
- Website check: `mise run website-check` (Astro check, ESLint, Prettier)
- Install git hooks via `mise run hooks` (run after clone/setup)

### [GIT_HOOKS]

- Pre-commit runs `mise run check` (resume print build) and website check/build
- Pre-push runs `mise run resume-pdf` and website build
- Install: `mise run hooks`
- Remove: `mise run uninstall-hooks`
- Bypass: `git commit --no-verify` or `git push --no-verify`

### [COMMIT]

- Convention: `type(scope): description`
