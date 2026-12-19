# Design-phase checks, evidence and limitations

Run date: 19 Dec 2026. All checks were run against the isolated `design/` prototype with system Chrome (`/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`) through Python Playwright. No production page was modified or deployed.

## Commands run

```sh
cd design
node scripts/build.mjs
node scripts/build-print.mjs
python3 scripts/render.py
node scripts/contrast.mjs
```

`scripts/render.py` writes screenshots to `rendered/previews/`, PDFs to `rendered/`, and machine-readable results to `rendered/checks.json`.

## Results recorded in `rendered/checks.json`

**Pages checked:** `home`, `work`, `study` (`work/someip-latency.html`), `notes`, `note` (`deviatdd-micro-tdd-loop`), `note-sdd` (`deviatdd-sdd-layers-intro`), `cambium`, `cv`, `contact`, `design-system` and `design-review` (11 pages).

| Check | Result |
| --- | --- |
| Broken local links (`brokenLocalLinks`) | `[]` |
| Layout overflow at 1440, 720, 390 and 320 px for all pages | No horizontal page overflow; `overflowElements: []` everywhere; document widths equal viewport. Wide note tables/code use inner scroll regions (7 at 320 on micro note, 8 on SDD note; 6–8 at 390; 0 at 720/1440). Cambium check example has one inner scroll at 320/390. |
| Accessibility heuristic: interactive elements without an accessible name | `[]` for all pages |
| Images with missing/broken source | `[]` for all pages |
| Broken requests and page errors | `[]` for all pages |
| Keyboard stops on home: first 7 tabbable links | Skip to main content → Werner Bisschoff → Work → Notes → Cambium → CV → Contact; every stop computed `outline: solid 2px rgb(149, 67, 35)`, offset `3px` |
| Cambium loop tabs | Initial selected `tab-seed` with only `panel-seed` visible; ArrowRight focused/selected `tab-grow` and showed only `panel-grow`; clicking Verify selected `tab-verify` and showed only `panel-verify` |
| Illustrative decision feedback | Choosing "Ask a question" wrote: "Prototype only — nothing was sent. Asking a question pauses the decision; a question never authorizes delivery." |
| Disconnected contact form | Status displayed the not-sent message; URL unchanged (`urlUnchanged: true`); no extra network requests |
| PDF — professional two-page | `rendered/W_Bisschoff_Resume_Two_Page.pdf`: 2 pages, both 596×843 pt (A4), extractable characters per page 3396 / 3142 |
| PDF — ATS single-column | `rendered/W_Bisschoff_Resume_ATS.pdf`: 2 pages, both 612×792 pt (Letter), extractable characters per page 3574 / 2653 |
| Contrast script | Charcoal/paper 14.15; ink-soft/paper 8.03; muted/paper 6.13; copper/paper 6.26; copper-dark/paper 8.47; copper/paper-2 5.79; charcoal/paper-2 13.09; copper-light/charcoal 4.02 (not used for body text); parchment/petrol 13.39; Cambium dark muted/petrol 8.75; gold/petrol 8.40; brass/parchment 4.92; Cambium light muted/parchment 6.97; petrol/parchment 13.39; manual composite clay cover with 4% ink gridline (`#e7dacb`): ink-soft 6.32, ink 11.14, copper-dark 6.66, muted 4.82 |

The layout check excludes elements overflowing inside a scroll/clip ancestor and reports them separately as `scrollableElements`. Wide code blocks in notes and the check example in the Cambium page are deliberately scrollable at narrow widths; they are reported there, not treated as page overflow.

## Visual review performed

Screenshots and PDF previews in `rendered/previews/` were opened and checked for hierarchy, legibility and major layout faults: desktop and mobile home, work, study, notes, note articles, Cambium, CV, contact, design system, 320px home/CV/Cambium, 200%-proxy home, Cambium tab/decision interaction shots, and both pages of both PDFs. The PDFs were also checked for readable two-page composition and selectable/extractable text. The design review page embeds links to these previews.

## What was not verified (and must be checked before launch)

- **No full automated accessibility audit (axe/Lighthouse)** was run; accessible-name presence, tab order and contrast tokens are only a heuristic subset.
- **No screen-reader pass** (VoiceOver/Safari, NVDA/Chrome) was performed. The Cambium tab pattern uses roving tabindex and Arrow keys; verify announcement of panel changes. The prototype's illustrative decision feedback and disconnected form status update visually but do not yet have `aria-live` semantics; add live regions in production.
- **200% zoom was approximated**, not tested with actual browser zoom. `zoom-200-home.png` is a 720px CSS viewport capture; run real Ctrl/Cmd+ zoom at 200% in Chromium, Safari and Firefox before launch.
- **Only Chromium was tested**. No Firefox or Safari rendering, touch target or font-loading verification.
- **Native contact form validation states** exist but there is no production Formspree/Turnstile integration or full custom error/success-state design in the prototype; the form is intentionally disconnected and tested not to send.
- **Cambium tab content depends on JavaScript** in the prototype. Production needs a no-JS fallback (all panels in document order) or clear noscript behaviour.
- **PDF accessibility tagging/reading order** was not tested; Chromium-generated PDFs are not guaranteed tagged. ATS suitability was checked visually and by text extraction only, not by running a real ATS parser.
- **Contrast script checks token pairs**, not every rendered element, hover state, opacity state or composite background. A second contrast tool on rendered pages is required.
- **Screen-reader names and decorative Pandoc anchors**: the name heuristic skips `aria-hidden="true"` and hidden elements, including Pandoc's decorative code-line anchors; confirm they remain unreachable in a screen-reader pass.
- **Content and copy are not approved**. All proposed new prose requires Werner's authorship/rewrite or explicit approval (see `docs/authored-copy.md` once complete and the review page).
- **Legacy content extraction and migration** cannot be verified in this isolated prototype: old `/work` hashes, all existing notes, tags and production redirects are specified in `implementation-spec.md` but not yet implemented. Confirm no existing engineering history or published article is dropped before launch.
- **Email discrepancy and personal details** (phone, legacy email, AWS certification) remain owner decisions; see review and résumé audit.
