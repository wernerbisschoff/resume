# Shared career content model — proposal

Status: implemented for the website CV and both PDF outputs. Canonical facts live in `content/career.json`; editorial selections live in `content/views.json` (`website`, `professional`, `ats`). The prototype-only `studies.json` and `design/` directory were removed once the production design was adopted. `content/work.yaml` is the approved public selected work; `content/star-stories.yaml` is a private raw archive.

## Why a shared model

The repository previously kept résumé data in separate YAML files (`content/config.yaml`, `experience.yaml`, `education.yaml`, `skills.yaml`, `projects.yaml`, `star-stories.yaml`) and duplicated facts in templates and CV variants. The redesign consolidated career facts into `content/career.json` and editorial selections into `content/views.json` for three outputs — website CV, professional two-page PDF and ATS single-column PDF — while keeping `star-stories.yaml` as the private source for work case studies.

The model separates three concerns:

| Concern | File | Owns | Must not own |
| --- | --- | --- | --- |
| Career facts | `career.json` | Who Werner is, where he worked, what he did, when, sources, relationships between entries | Page layout, PDF column order, headline campaigns |
| Editorial views | `views.json` | Which entries/highlights appear in each output, the order of skill groups, display flags, summary selection | New facts or claims not traceable to `career.json` |
| Long-form evidence | `content/work.yaml` (public selection) + private `content/star-stories.yaml` archive + preserved note Markdown + website case-study templates | Case-study narrative, attribution between Werner and the team, limits, published writing | Invented metrics, fake diagrams, ghostwritten posts |

If a fact changes, edit `career.json`. If a recruiter-facing emphasis changes, edit `views.json`. Never copy facts into a view.

## Entity model

### `person`

Public identity: name, location, timezone, public email, legacy CV email/phone, website, GitHub, LinkedIn, X.

Rules:
- `email_public` (`contact@bisschoff.dev`) is the default public address. The legacy address and phone are stored only because the existing résumé contains them; rendering is opt-in through `showPhone` and `email_cv_legacy`.
- A contact value may be withheld in one output and shown in another, but the value itself lives here.
- Do not add availability, visa status, salary expectations or other unverified claims to `person` without owner sign-off.

### `positioning`

Short positioning metadata (`discipline`, `headline`, `focus`) used as editorial reference, not as pre-baked paragraph copy. The narrative summaries live in `views.json` so the website, professional PDF and ATS PDF can choose different lengths without changing facts.

### `employment[]` and `independent[]`

Both use the same highlight shape so rendering components can be shared, but `kind` keeps meaning explicit:

- `kind: "employment"` — paid roles: FiveWest, FARO Africa, Ingenics Digital GmbH (through ViVa Outsourcing), UMAN Technologies, North-West University.
- `kind: "independent_project"` — self-directed projects, separated editorially:
  - DeviaTDD: published open-source project (MIT, PyPI `deviatdd`, GitHub repository).
  - Buildbard: in development; repository contains a design and a runnable check example, not a working runner. No public URL and no start date are asserted in the prototype.
- `kind: "community_leadership"` — Divergent Tabletop, founded by Werner (role: Founder), including Gremoire, the community's collaborative wiki and knowledge base. Kept distinct from employment and from product work.

Common fields: `id`, `kind`, `organization` (or `name` for independent entries), optional `organization_note`, `role`, `category_label`, `employment_type`, `location`, `start`, `end` (ISO-like `YYYY-MM` or `null` for ongoing/unknown), `start_label`, `end_label`, `summary`, `highlights[]`, optional `url`, `status`, `status_note`, `aliases`.

Highlight fields: `id`, `text`, optional `source`. `source` is a provenance reference to the original YAML/STAR story where the fact came from; it is not rendered publicly. An ID is the stable key used by views; never renumber IDs casually.

For unconfirmed entries:
- Buildbard has `start: null`, `end: null`, `status: in_development`, `url: null`. Do not render a date range or working link unless Werner supplies one.
- `status_note` explains uncertainty in plain language where an output needs it.

### `education[]`

Institution, degree, location, year labels, details. Keep only what exists in the source. Do not add a classification, thesis or module list unless Werner supplies it.

### `credentials[]`

The AWS Solutions Architect – Associate entry was removed from public outputs after Werner confirmed it was behind schedule. `credentials[]` is currently empty; add credentials only when confirmed.

### `skills[]`

Groups with `id`, `label`, `items[]`. The source YAML currently contains no proficiency levels; this model intentionally has no proficiency field. Ordering and group inclusion are view decisions. Skills should be evidenced by the roles/studies above, not inflated with unproven tools.

### `writing[]`

Published notes with title, date, canonical URL and prototype URL. The two DeviaTDD notes are preserved original articles. The prototype links to local copies; production must keep the existing canonical `/notes/...` routes. No new/ghostwritten article is created in this design phase.

## Editorial views

`views.json` currently declares `website`, `professional` and `ats`, each with:
- display labels (`eyebrow`, `title`, `subtitle`/`headline`)
- a summary written for that surface
- selected employment IDs and highlight IDs
- selected independent IDs and highlight IDs
- skill group IDs
- render flags: `showWriting`, `showPhone`, `showPortrait`

A view has no authority to add claims. It can omit detail for space. The professional PDF and ATS PDF may choose different highlight sets and skill groups from `career.json`; the website CV can show more context and links.

Proposed output formats:
- **Website CV** — editorial, scannable, portrait optional, links active, same design system as the personal site.
- **Professional PDF** — two pages A4, designed typography and colour, no interactive affordances; dates/roles readable without a screen reader.
- **ATS PDF** — single-column Letter, plain sans-serif, no columns/tables/icons/graphics, standard section headings, text selectable, no header/footer overlays that interrupt parsing.

## Validation rules (proposed for implementation)

1. Unique IDs within `employment[]`, `independent[]`, `highlights[]`, `education[]`, `skills[]`, `writing[]` and `studies[]`.
2. Every ID referenced by `views.json` exists in `career.json`; unknown IDs fail the build rather than silently disappearing.
3. Every highlight references an existing source record or is explicitly flagged as owner-approved authored copy; the build can emit a warnings list for unapproved copy during migration.
4. Dates parse as `YYYY-MM` or are `null`; `start <= end` when both exist; ongoing entries render an agreed label (`Present`) from the source or view, not invented.
5. `kind` controls which section an entry renders in; a `community_leadership` entry can never appear under Professional Experience.
6. Credentials with stale/undated status are excluded by an explicit flag until confirmed.
7. No phone/legacy email is rendered unless the specific view sets `showPhone`/contact opt-in.
8. Studies must carry limits. Any numeric claim must match a source field; prototype explains limits as well as results.
9. Build fails if a required contact email, name, title, canonical URL or PDF output is missing.

## Migration from the current repository

Production now reads `content/career.json` and `content/views.json` from both the Astro website CV and the PDF builder. Remaining content work is editorial rather than structural:

1. Werner writes or explicitly approves every public passage before the content overhaul launches; see `docs/authored-copy.md` and `docs/content-overhaul-audit.md`.
2. Keep published note Markdown as the source for `/notes/...` articles.
3. Keep the work overview and its legacy anchors intact; `content/work.yaml` is the public source for selected work studies and supporting entries.
4. Before publication, run a fact check against `docs/resume-audit.md` and the owner approvals in `docs/authored-copy.md`.

## Ownership boundaries

- **Werner** supplies or approves every public prose passage, claim, metric, availability statement, contact preference and credential status.
- **Buildbard** maintains its own brand assets and, later, its product site; this personal repository consumes copies scoped to the shared design system until a domain split is justified.
- **AI** can structure data, render, validate, draft options and surface gaps. It must not invent accomplishments, metrics, responsibilities or proficiency levels, and proposed editorial lines must be labelled until Werner rewrites or approves them.
