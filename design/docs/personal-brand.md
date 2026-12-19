# Werner Bisschoff personal brand specification

Status: design-phase proposal, derived from the **Cambium brand package** as the shared foundation. This document is the reference future agents should read before adding a page, component, résumé section or Cambium graphic to this repository. It does not modify Cambium's approved identity.

## 1. Foundation and relationship to Cambium

**Shared foundation (do not fork):**

- Typefaces: **Lora** (display/titles), **IBM Plex Sans** (body and UI), **DM Mono** (labels, dates, metadata, code). Source copies live in `/Users/werner/Projects/tools/cambium/assets/brand/fonts/` with their SIL OFL licence files; the prototype copies are in `design/assets/fonts/`.
- Type scale and rhythm: Lora Bold display and section headings; IBM Plex Sans 18/28 prose and 16/24 navigation; DM Mono 15/24 for commands/output, kept selectable in documentation. Labels are small, uppercase/letter-spaced mono, not body copy.
- Design principles: editorial restraint, clear hierarchy, 2px stroke icon language on a 24px grid (when icons are needed), flat surfaces, no decorative gradients, no shadow-heavy card grids, fine rules, generous but functional whitespace, strong contrast, consistent focus treatment, reduced-motion respect, and documentation that distinguishes facts from interpretation.
- Component primitives: links, buttons, form fields, section headers, labels, attribution/evidence blocks and responsive layout rules. Shared components use CSS custom properties; themes change tokens, not class names or structure.
- Cambium-specific identity (unchanged): Splice Signature symbol and supplied logos; petrol `#082f2c`, parchment `#fbf6e9`, brass `#95600b` on light, gold `#f5bc56` on dark; supplied logo clear space and minimum sizes; tagline "Seed. Grow. Verify. Learn."; approved Cambium wording and the current in-development status. Never re-draw, recolour, crop or attach new marks to Cambium. Use the supplied SVGs from `/Users/werner/Projects/tools/cambium/assets/brand/logos/` (copied snapshots in `design/assets/logos/`): `horizontal-light.svg` on pale backgrounds, `horizontal-dark.svg` on dark backgrounds, inline `symbol-currentColor.svg` only where a CSS-colour symbol is explicitly intended, and the dedicated favicon at 16px.
- Source references used for this design: `website/Bisschoff-Design-Brief.md` (brief), `website/Bisschoff-Home.png` (directional homepage mockup, not a layout to trace), and `/Users/werner/Projects/tools/cambium/assets/brand/` (tokens, logos, fonts, guide, examples). Those files remain the authority; this spec records how the personal identity complements them.

**Personal brand (complement, not a second system):** warm paper, charcoal and copper; an editorial engineering-journal voice; asymmetric, evidence-first layouts; a typeset name wordmark instead of a personal logo. It shares Cambium's typefaces and design principles so both identities can live in one codebase and one person's site while remaining visually distinct.

## 2. Personal logo policy and typeset wordmark

Werner Bisschoff does **not** have a separate logo, monogram, symbol or custom drawn mark. Do not create, commission, generate or add one.

The wordmark is the name typeset in the brand typeface:

- Text: `Werner Bisschoff` (initial capitals, space, no abbreviation in primary placement).
- Typeface: **Lora Bold (700)**, tight editorial tracking (`-0.01em` to `-0.02em` for hero/large, default 1.18rem in the site header and footer). Use real text, never an outlined SVG image, so it remains selectable, accessible and sharp at every size.
- Primary placement (header): top-left, links to `/`; clear space at least the cap height around it; baseline aligned with the primary navigation. On mobile it sits on its own row above the wrapped navigation.
- Secondary placement (footer, author byline, PDF contact header): smaller Lora Bold or body bold depending on hierarchy; no badge or container.
- Do not place the typeset name beside a generated icon, initial, camera avatar or the Cambium symbol as a compound lockup. The supplied Cambium logo always appears as its own asset, with clear space, never paired with the personal name into a new mark.
- Portrait: the pixel portrait (`assets/img/pixel-profile.png`, from the existing site's `pixel-profile` asset) is a small personal detail at CV/author-bio scale (84px in the website CV, optional; currently not in primary site chrome). It is not a logo, favicon mark, avatar button or brand symbol. Use only at documented uses; do not enlarge, trace, recolour or turn it into grain/texture.
- Cambium's Splice Signature is owned by Cambium and must not be used as a personal icon or recoloured outside its brand rules.

## 3. Design tokens

Tokens live in `design/assets/styles.css` under `:root` (personal defaults) and `.cambium-page` / `.theme-cambium*` (Cambium scopes). Production implementation should move them to a shared `tokens.css` and keep the same names; do not hardcode hex values in components.

### 3.1 Personal identity (warm paper / charcoal / copper)

| Token | Value | Role | Notes |
| --- | --- | --- | --- |
| `--paper` | `#f8f6f0` | Page surface | Warm off-white; never pure white for long reading surfaces |
| `--paper-2` | `#f1ede4` | Recessed surface | Evidence notes, code blocks, form fields, selected work boxes |
| `--ink` / `--charcoal` | `#272521` | Primary text, rules | Contrast on paper 14.15:1 |
| `--ink-soft` | `#4f4b43` | Secondary prose | 8.03:1 on paper |
| `--muted` | `#625c52` | Metadata, captions | 6.13:1 on paper; not for disabled-only indicators |
| `--copper` | `#954323` | Eyebrows, links, accent rules | 6.26:1 on paper, 5.79:1 on `--paper-2` |
| `--copper-dark` | `#76351b` | Link hover, emphasis | 8.47:1 on paper |
| `--clay` | `#efe2d2` | Personal page covers (including home) | Ink on clay 12.00:1; copper on clay 5.31:1 |
| `--copper-pale` | `#e8c4a8` | Accent text/links on charcoal | 9.39:1 on charcoal |
| `--rule` | `#cfc7b7` | Hairline dividers, field borders | Decorative; do not use for essential text contrast |
| `--rule-strong` | `#b3aa98` | Stronger borders | Use with text labels; non-text contrast 3:1 target when interactive |
| `--charcoal` surface (`.cambium-panel`, footer) | `#272521` or petrol for Cambium | Dark inverse panels | Personal dark panel uses charcoal/petrol from the shared palette; white text only by token |

Personal page background is paper; overlays and code/evidence boxes use paper-2. Every personal page opens on a pale clay drafting-grid cover, with a 3px copper top rule on the site header. Page headers lead directly with the title; detail pages carry a bold IBM Plex Sans breadcrumb and no kicker eyebrow. The home page adds flat tonal fields for additional rhythm: a copper offset behind the Currently card, numbered section heads, and a clay-topped recessed notes band, before the charcoal contact/footer close. Every non-Cambium page closes on the charcoal footer with copper-pale links; the Cambium page keeps its own petrol theme and footer. The drafting grid is a hard-lined hairline pattern (no smooth gradient). Copper still does not fill large text-bearing areas. When more contrast is needed for small type, use `--ink` or `--copper-dark`, not `--copper-light` (the old copper-light on charcoal measured 4.02:1 and is forbidden for body copy). On covers, the drafting grid is 4% ink over clay (`#e7dacb` where a line passes); cover breadcrumbs use `--ink-soft`/`--ink` in bold sans at 0.94rem and cover metadata labels use `--copper-dark`, keeping 6.32:1–11.14:1 against the gridline composite.

### 3.2 Cambium scopes (preserve approved identity)

| Token | Value | Role | Contrast evidence |
| --- | --- | --- | --- |
| `--petrol` | `#082f2c` | Cambium dark surface, hero, panel | Parchment/petrol 13.39:1 |
| `--parchment` | `#fbf6e9` | Cambium light surface/text on dark | — |
| `--brass` | `#95600b` | Cambium accent on light | Brass/parchment 4.92:1 |
| `--gold` | `#f5bc56` | Cambium accent on dark | Gold/petrol 8.40:1 |
| `--cb-ink` | `#1d2a28` | Text on parchment | — |
| `--cb-muted` | `#3d5a55` | Secondary text on parchment | 6.97:1 |
| `--cb-dark-muted` | `#b9cec7` | Secondary text on petrol | 8.75:1 on petrol |

`.cambium-page` switches computation tokens (`--paper`, `--ink`, `--copper` etc.) to parchment/brass values; `.theme-cambium` does so for a light Cambium island; `.theme-cambium-dark` does so for a dark petrol panel/card. Components must consume tokens, never hardcode personal hexes inside a Cambium scope. Any change to Cambium values requires updating the Cambium brand source first, not this document.

### 3.3 Typography tokens

```
--font-display: "Lora", Georgia, "Times New Roman", serif;
--font-body: "IBM Plex Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
--font-mono: "DM Mono", ui-monospace, "SFMono-Regular", Consolas, monospace;
```

- Display/hero H1: Lora Bold 700, desktop `clamp(2.65rem, 6.4vw, 5rem)` on the home hero; interior page H1 `clamp(2.35rem, 5.6vw, 4rem)`; line-height 1.03–1.08, tracking `-0.02em` to `-0.025em`.
- Section headings H2: Lora Bold `clamp(1.65rem, 3.1vw, 2.25rem)` for section heads; article/prose H2 `clamp(1.48rem, 2.5vw, 1.85rem)`; card titles `clamp(1.3rem, 2.35vw, 1.72rem)`.
- H3: Lora Bold ~1.14–1.42rem depending on component.
- Body/prose: IBM Plex Sans 18px base, 1.6 line-height in prototype; article measure 65ch; secondary text uses `--ink-soft`. The brief's 1.55 line-height is honoured as an approximation in article paragraphs, 1.6 in the hero lead. Do not introduce a fourth font family.
- Lead/introduction: `clamp(1.14rem, 1.55vw, 1.3rem)`, 1.55 line-height, max 58–64ch.
- Labels/eyebrows: DM Mono 400, 0.63–0.72rem, letter-spacing 0.055–0.095em, uppercase. Never use mono for long body paragraphs; command examples stay selectable.
- Tokens may be adjusted only with a rendered check at 1440/390/320 and contrast calculation.

### 3.4 Spacing, layout and shape tokens

```
--content: 1060px;                    /* max content width */
--gutter: clamp(18px, 5vw, 40px);     /* outer padding */
--measure: 65ch;                      /* long-form reading measure */
--section-gap: clamp(48px, 7vw, 86px);/* vertical rhythm between page sections */
--radius: 2px;                        /* controls only; editorial surfaces stay square */
```

- Max page box: `max-width: calc(1060px + 2 * gutter)` with centered margins. Home hero uses a 1.42fr / 0.58fr two-column grid (copy left, "Currently" rail right); Selected Work uses 1.15fr / 0.85fr (feature left, Cambium panel right); study/note pages combine a 65ch reading column with a 190–220px sticky aside that becomes single-column at ≤960px. The Cambium page uses a full-bleed petrol hero whose content aligns to the 1060px content edge, then returns to the same centered editorial grid.
- Section grammar: a hairline top rule in ink (`1px solid var(--ink)`)—not a boxed card—with eyebrow above a Lora heading, optional right-aligned link, then content. Recessed boxes (`plain-note`, `attribution--compact`, `limits-box`, `diagram`, `aside-context`) use paper-2 or hairline borders for evidence/limits only; do not turn every list item into a card.
- Lists of studies and notes are ruled rows with a 190px metadata column, content column and decorative arrow; they stack to one column at ≤720px. Notes/code/tables must scroll within their own region at 320px rather than cause page overflow.
- Radius stays 2px on inputs/buttons, 0–2px on surfaces. Borders are 1px hairlines; accent emphasis uses a 2px copper or Cambium-coloured top/left border. The home cover uses a hard-edged 9px offset copper block behind the Currently card as a printed-page device; otherwise no blurred drop shadows, glassmorphism, decorative gradients, stock imagery or invented terminal chrome.
- Spacing uses the clamp scale above; do not add one-off margins between sections. Mobile breakpoints are 1020px (dense specimen grids), 960px (two-column to single-column), 720px (navigation/hero/list density) and 420px (tight small-screen wrapping).

## 4. Layout principles and editorial patterns

1. **Question/evidence first, claims after.** Home opens with a genuine engineering question ("How do I know a change is safe?") and a first-person, concrete background statement. Avoid slogans or "AI engineer" identity labels; AI work appears as part of a systems-engineering story.
2. **Asymmetry with a clear reading order.** Copy column on the left is primary; rail/sidebars on the right or reading aside offer current status, metadata, contents or limits. Rails never compete with the main heading at the same type scale.
3. **Every study shows ownership and limits.** Reuse the attribution block (`Ownership boundary` compact on home; explicit "My change" / "Team change" items on study pages) and `LimitsBox` ("What remains uncertain" / "Evidence limits"). The diagram figure must be labelled as explanatory, never degraded into a fake terminal, fabricated flamegraph or performance screenshot. Use petals/petrol for unchanged context and copper/brass for the active change only when a diagram needs to mark it; always include text labels and a legend.
4. **Cambium is a scoped guest, not the personal theme.** Use the dark petrol panel on the home Selected Work column and the full-bleed petrol hero on `/cambium`. On those surfaces use Cambium typography/logo/button rules; return to paper as soon as the section ends. On the Cambium page include the back-link to Werner by name and the plain statement of current status (design + runnable check example; no runner yet). Do not imply release, adoption or hosted availability.
5. **Writing is preserved as originally authored.** Notes keep their original article text, dates, author, citations and links; only presentation and contextual chrome (series info, context note linking to Cambium) change pending owner approval. The notes index uses ruled rows, not cards.
6. **CV as editorial document.** The website CV has a paper surface, summary, portrait as a small personal detail (84px, pixel portrait), ruled sections, role metadata dates in DM Mono, independent/community entries visually grouped apart from employment, skills as labelled groups without tenure bars or proficiency meters. The professional PDF shares this language in two A4 pages; ATS PDF is deliberately plain and unstyled.
7. **Forms and interactive prototypes stay honest.** In prototypes, disconnected forms state "Prototype only — not sent"; illustrative Cambium decision controls label themselves illustrative. No dark patterns, fake success states, fake counts, auto-focused fields or network calls without explicit scope.
8. **Accessibility is part of the layout.** Visible `:focus-visible` copper 2px outline with 3px offset (gold on dark Cambium surfaces), skip link first, 44px minimum primary control height, no colour-only meaning, readable at 320px without horizontal page scroll, reduced-motion support. Empty/long content should wrap or scroll inside its region, not push the page.

## 5. Reusable components and states

Use the classes documented in the prototype and production component names when porting. This is the minimum set future pages should reuse rather than re-invent:

| Component | Class / selector in prototype | Variants and rules |
| --- | --- | --- |
| Site header | `.site-header`, `.site-header__inner`, `.site-name`, `.site-nav` | Typeset name wordmark links home; nav order Work, Notes, Cambium, CV, Contact; `aria-current="page"` gets underline + bold. Wrap nav below name at small widths. |
| Site footer | `.site-footer`, `.footer-links`, `.site-footer__bottom`, `.prototype-chip` | Name/role, links (GitHub, LinkedIn, CV, Email), bottom line copyright and prototype disclosure. Cambium footer swaps tokens inside `.cambium-footer` on petrol. |
| Eyebrow / lead | `.eyebrow`, `.lead` | Mono uppercase labels; lead 1.14–1.3rem, 58–64ch; never substitute for headings. |
| Text link | `.text-link` | Inline underlined link with optional mono arrow span; color/underline tokens; hover darkens to `--copper-dark`; focus-visible ring. Inline prose links inherit standard anchor rules. |
| Button | `.btn`, `.btn--primary`, `.cb-btn`, `.cb-btn--ghost` | Minimum height 44px, 2px radius, text + optional icon; primary charcoal on paper or gold on petrol (Cambium hero); hover darkens/lightens by tokens; disabled lowers opacity and disables pointer; never icon-only without an accessible name. |
| Section head | `.section-head` | Ruled top, eyebrow, Lora H2, optional `.text-link` right; wraps below at ≤720px. |
| Recessed note / limit | `.plain-note`, `.limits-box`, `.evidence-note`, `.aside-context` | Paper-2 background, hairline border and 2px copper/rule accent; used for evidence/limits/context, not general callouts. |
| Attribution | `.attribution` (study), `.attribution--compact` (home) | Compact uses `<dl>` rows My change / Team change; study uses labelled items with `attribution__tag` evidence basis. Never mix ownership. |
| Cambium teaser panel | `.cambium-panel.theme-cambium-dark` | Petrol panel with supplied horizontal-dark logo (unchanged), tagline, Lora heading, short prose, status line and gold Cambium link. Keep its 214px logo within clear space rules. |
| Research/study row | `.study-list`, `.study-row` | Ruled row, 190px metadata (kind, number, org), Lora title link, dek, decorative arrow hidden on mobile; focus goes to title link. |
| Note row | `.note-list`, `.note-row`, `.tag-list` | Ruled index; optional tags; dates via `<time>`; hover only adds copper title/arrow, no lift or shadow. |
| Study article | `.study-header`, `.meta-list`, `.study-layout`, `.prose`, `.study-aside`, `.toc`, `.study-next` | Crumbs, title, lead, metadata `<dl>`; ruled layout; sticky aside at desktop (toc, evidence basis, attribution) collapses at 960; max 65ch prose; next-study link at end. |
| Diagram figure | `.diagram`, `.diagram__head`, `.diagram__flow`, `.diagram__node`, `.diagram__step`, `.diagram__legend`, `.legend-swatch` | Explanatory figure only, with labelled steps, active node via text + copper top rule, legend key, figcaption. Collapses to vertical stack with ↓ connectors at ≤720px. Never fake measured screenshots. |
| Note article | `.note-header`, `.note-layout`, `.note-rail`, `.note-body`, `.table-scroll`, `.note-next` | Preserves authored Markdown; 65ch body; responsive scroll containers for `pre`/`table`; aside sticky at desktop; no generated article body. |
| CV document | `.cv-header`, `.pixel-portrait`, `.cv-layout`, `.cv-section`, `.cv-entry`, `.cv-skills`, `.cv-skill-row`, `.cv-writing`, `.cv-main`, `.cv-aside` | Header with optional 84px pixel portrait, Lora name, subtitle, summary, download/contact links. Ruled sections; `.cv-entry__dates` mono; `.cv-entry__type` distinguishes employment vs independent vs community; skills rows without proficiency levels; aside with contact/focus/links; single-column ≤720px. |
| Contact form | `.contact-layout`, `.contact-details`, `.contact-form`, `.field`, `.form-actions`, `.form-note`, `.form-status` | Labels visible above fields, required marked; native validation; prototype disconnects submit and states not sent. Production keeps Formspree/Turnstile and adds explicit error/success states. |
| Cambium page primitives | `.cambium-header`, `.cambium-hero`, `.cambium-honesty`, `.cambium-facts`, `.cambium-section`, `.check-example`, `.loop-tabs`, `[role="tabpanel"]`, `.decision-card`, `.decision-actions`, `.decision-status`, `.cb-link`, `.cambium-status`, `.cambium-footer` | Scoped Cambium identity; honest status copy; check example with selectable code/output side-by-side; tabs implement roving tabindex + ArrowLeft/Right/Home/End; decision card explicitly illustrative and non-submitting; footer links back to personal site. |
| Design system page | `.swatch-grid`, `.specimen-grid`, `.component-grid`, `.hero-compare`, `.ds-section` | Internal documentation: palette, typography specimens, component/state samples, headline comparison. Update when tokens/components change. |

### Component rules for future maintenance

- New components must reuse an existing token and, where visually similar, an existing primitive class. If a Cambium page needs the same component, change tokens/scope rather than cloning markup and CSS.
- Keep semantic HTML first: headings in order, lists as lists, metadata in `<dl>`, dates in `<time>`, buttons as `<button>` unless navigation, one `<main id="main">` per page.
- Interactive states required for anything new: default, hover, focus-visible, active/pressed, disabled (where applicable), loading/empty/error/success for asynchronous UI. Current prototype covers hover/focus/disabled/tabs/decision feedback and disconnected contact submission; production must add full form validation/error and live-region states.
- All images need meaningful alt text or empty alt when decorative; logos use the supplied SVG with descriptive alt when they communicate the product (Cambium header logo uses `alt=""` only because adjacent text names Cambium; home panel logo uses `alt="Cambium"`). New decorative icons should be inline SVG with `aria-hidden="true"` and 2px strokes on a 24px grid.
- Reduced motion: honour `prefers-reduced-motion`; transitions are small colour/opacity changes only. Don't animate layout.
- Wordmark and Cambium logo rules in §1–2 are mandatory. A PR that introduces a new personal mark should be rejected.

## 6. Change checklist for future agents

1. Read this spec, the design brief/mockup and the Cambium brand guide before editing visuals.
2. Change a token once in `tokens.css`/`styles.css`, not per component. For Cambium colours or assets, update the Cambium brand package first and refresh copied assets with provenance.
3. For public copy or claims: check `docs/content-model.md` and `docs/authored-copy.md`; Werner owns prose, metrics, availability, credential status and approvals. Do not invent or silently rewrite.
4. Add/adjust component states and responsive checks; run `node scripts/build.mjs && node scripts/build-print.mjs && python3 scripts/render.py` in `design/` (or the production equivalents) and inspect screenshots at desktop/mobile plus the stated accessibility checklist.
5. Run contrast checks for any new token pair; run rendered checks at 1440/390/320 for overflow; verify PDFs stay exact page counts and text remains selectable.
6. Update `design-system.html`/spec docs when reusing or extending a component so the next agent finds the pattern.
