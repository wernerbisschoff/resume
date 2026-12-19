# Résumé audit and missing-information register

Scope: résumé sources at the start of the redesign (legacy `content/*.yaml`, since replaced by `content/career.json` + `content/views.json`; `website/src/data/post/*.md`; rendered CV and PDFs), compared with the approved design positioned as a systems engineer who applies verification discipline to AI-assisted engineering. This audit never invents accomplishments, metrics, responsibilities or proficiency levels.

## 1. Positioning

**What the existing material proves:** Werner has depth across embedded firmware (C/C++, FreeRTOS, ESP32/ESP-IDF, I2C, BLE, NFC APDUs), automotive networking (SOME/IP, Cap'n Proto IPC, hardware mocks), backend/platform work (Python, Elixir/OTP, PostgreSQL, Docker, AWS/Pulumi, ERPNext), performance investigation (perf, flamegraphs, logging and serialization bottlenecks), teaching, and developer tooling (DeviaTDD, Cambium). The strongest differentiator is not "AI engineer"; it is **a systems engineer who brings measurement, constraints and verification discipline to teams using AI-assisted development**.

**Recommendation:** lead with "Systems engineer · firmware, backend systems & developer tooling" (or Werner's own wording in that direction). Retire the three overlapping labels in `config.yaml` ("Hybrid Systems & Platform Engineer", "Hybrid Edge/Systems Engineer", "Cloud Infrastructure Engineer / Platform Developer") as public headlines; they fragment the story and "Hybrid" is not self-explanatory. Keep the three role-specific summary variants internally if useful, but derive public summaries from one structured fact set (see `content-model.md`).

**AI framing:** present AI-assisted work as an engineering discipline with boundaries, evidence and human decisions — never as an identity label or a promise of autonomy. DeviaTDD and Cambium are independent projects demonstrating this; UMAN/FARO/Ingenics demonstrate the underlying engineering judgement.

**Voice and evidence:** the new positioning copy in the prototype is proposed scaffolding only. Werner must write or rewrite the core statements (see `authored-copy.md`).

## 2. Structural findings

### Professional experience

| Role | Audit finding | Proposed editorial treatment (preview only) |
| --- | --- | --- |
| **FiveWest** — Software Engineer, Aug 2026–present | Current role (four months as of 19 Dec 2026). Two bullets: dedicated outbox for durable webhook delivery; bringing a dedicated AI workflow for spec-and-test-driven development into the team. Second is in progress — do not state an outcome that has not happened. | Keep at top; confirm whether there are delivered outcomes or whether current wording is the honest extent. Present tense only for current work. |
| **FARO Africa** — Full-Stack Software Engineer, Aug 2024–Nov 2025 | Strong breadth but eleven bullets in the professional CV including ERPNext extensions, NFC/Expo app, e-ink reverse engineering, AWS/Pulumi, Retool migration, testing framework, UX pushback, LLM workflows, device services, NFC architecture and hardware simulators. This flattens the strongest evidence through volume. Source YAML also carries multiple role titles (Full-Stack / Embedded Systems & Integration / Full-Stack ERPNext & Automation). | Website CV can keep a broad selection; professional two-page PDF and ATS should each keep the six or seven strongest bullets (webhook/outbox excluded — not FARO). Lead with the highest-evidence engineering outcomes: testing framework and CI despite no allocated time; NFC/Expo + reverse engineering; AWS/Pulumi and Retool migration; fewer-tap UX finding. Group ERPNext detail into one bullet. Confirm canonical role title for public outputs. |
| **Ingenics Digital GmbH** (through ViVa Outsourcing) — Embedded Software Engineer, Mar 2023–May 2024 | Contract engagement; source lists alternative titles (Embedded Software Engineer / Firmware Engineer (Contract) / Enterprise Infrastructure & Tooling Engineer). Use one canonical title and mark "Contract · through ViVa Outsourcing" without implying direct employment. Seven bullets are credible and specific (FSM, ESP32, WBUS3, Cap'n Proto, tooling, pipelines, active object). | Keep contract distinction; choose canonical role title; trim to the strongest six bullets in the PDFs if space is needed. Check "sub-millisecond serialization latency" context (see gaps below). |
| **UMAN Technologies** — Software Developer, Mar 2021–Dec 2022 | The existing CV already splits the latency work into two bullets: profiling → logging toggle ≈80% on some request calls, and participation in the JSON-removal redesign. This split is important; keep it. Six bullets cover profiling, redesign, IPC ownership, CI hardware mocks, Docker dev container and Cap'n Proto/Agile team lead. | Keep the attribution boundary explicit in all three outputs. Qualify the 80% figure as "on some request calls" and do not present it as an all-traffic benchmark. The prototype identifies "led a small team using Agile practices" — confirm whether this was formal line leadership, technical coordination or team ceremony ownership. |
| **North-West University** — Junior Lecturer, Feb–Dec 2020 | One bullet: lectured introductory Python and C++ to first-year IT students, remote and in person. Valuable communication and mentoring evidence; demonstrates breadth before industry. | Keep as an employment entry, clearly before industry roles; do not inflate into a senior academic claim. |

**Consolidation:** the source YAML repeats the same UMAN/FARO/Ingenics facts across experience entries, STAR stories and variant summaries. The prototype's shared `career.json` already consolidates these into one highlight per fact. Continue in production with one canonical bullet per highlight and views that select IDs, rather than maintaining three summaries by copy-paste.

### Independent and community work (separate from employment)

- **DeviaTDD** — Author and maintainer, May 2026–present, independent open-source project. MIT-licensed Python CLI; PyPI package `deviatdd`, CLI `deviate`. Separation of generation from verification (Judge isolated from Green; failed verification rolls Git back to red commit) and combination of ATDD, TDD and test-driven agentic development. This is the clearest working predecessor to Cambium. Do not claim adoption, users or performance without evidence.
- **Cambium** — independent project, **in development as of 19 Dec 2026**, no confirmed public URL or start date, model and runnable example only; no runner yet. It should be clearly labelled as a WIP independent project, not an employer product or released tool. Once Cambium is fleshed out over the coming month, add canonical public link and an owner-approved one-line description; do not invent dates or adoption.
- **Divergent Tabletop** — community leadership, Founder and Host, Jul 2025–present. Source title varies ("Founder and Host" vs "Principal Systems Architect" in systems/infrastructure variants). The primary identity is a neurodivergent-focused peer community; the Elixir/OTP + CRDT + Rust `y_ex`, BEAM supervision, PostgreSQL RLS, Ecto/Oban and Universal Design details demonstrate practical systems architecture inside community work. Keep this clearly under independent/community, not professional employment, and use the confirmed role title. Avoid burying the community purpose beneath a technology list.

### Education and credentials

- **B.Eng. Computer and Electronic Engineering**, North-West University, Potchefstroom, 2016–2020. Keep. No honours/awards are present in the source; do not add.
- **AWS Certified Solutions Architect – Associate (In Progress — Target: 6 Weeks)** appears in `config.yaml`. This wording is dated and unverified; "target: 6 weeks" becomes stale immediately and is not evidence of progress. The prototype omits it from public outputs (`render: false`) except in the raw facts. Werner must confirm current status/date or remove it from all public outputs; do not carry the old phrasing forward.
- No other certifications or licences are present in the sources; do not infer any.

### Skills

- Keep grouped capability labels without proficiency levels, tenure bars or invented mastery rankings. The prototype uses four groups (languages; embedded & protocols; systems & infrastructure; practices). That is an editorial presentation choice to approve.
- Remove "(Solutions Architect – In Progress)" and any stale certification references from skills.
- Review whether each listed item is evidenced and current — e.g. `Assembly` appears in the old secondary skills list; confirm evidence. React/Phoenix and SQL are present in source skills; keep only if Werner is comfortable defending them in interview.
- Existing source variants use "Primary / Secondary / Foundational" tiers; these imply proficiency levels and should not be shown publicly. They can be reduced to flat category lists.

### Writing

- Two published articles by Werner: *Why DeviaTDD's micro-loop is Red → Green → Judge/Train → Refactor* (9 July 2026) and *DeviaTDD's SDD layers: claims, ledgers, and merges* (15 July 2026). Both are preserved verbatim in the prototype; only presentation and a proposed contextual link to Cambium change.
- Do not invent new articles or ghostwrite future ones. Include only working links in production; both are currently at `/notes/...` (and legacy `/blog/...`).
- The notes-index line "Writing from the build" and the DeviaTDD → Cambium context note are proposed editorial framing for owner approval.

## 3. Technical credibility: qualifiers, repetition and evidence gaps

### Metrics and claims requiring care

| Existing claim | Risk / required qualifier | Missing information to request |
| --- | --- | --- |
| "~80% lower latency on some request calls" after disabling verbose logging (UMAN) | Directionally strong and already qualified; must not become "80% faster system" or a chart without raw data. | What was measured (request type, hardware, workload, sample size, before/after, tool), and whether any raw perf data/flamegraph survives. If yes, add a labelled artifact; if no, keep the qualifier and no chart. |
| Docker dev container reduced setup from "hours to under an hour" for remote teams | Useful concrete outcome; needs context of task scope and whether it was measured or observed. | How the time was measured, which environment/team setup was compared, and whether any setup notes exist. |
| Cap'n Proto IPC over serial "sub-millisecond serialization latency" (Ingenics) | Potentially impressive but unqualified; could refer to serialization only or end-to-end. | What was measured, message size, hardware/serial speed, and whether serialization excludes transport time. Qualify or drop if unrecoverable. |
| "Led a small team using Agile practices" (UMAN) | Ambiguous responsibility level. | Team size, whether formal line manager/tech lead or sprint/ceremony coordination, and whether this belongs in the selected highlights. |
| "sub-50ms convergence latency across distributed editing sessions" (Divergent Tabletop CRDT, `divergent-crdt`) | Appears flat in the CV/PDF highlight while the CRDT study itself notes no preserved benchmark, concurrency figures or load test. | Evidence/measurement context for the sub-50ms figure, or agree to qualify it as reported/observed in development or drop it from CV outputs. |
| "Architected migration of internal Retool workflows to Expo/React Native to reduce vendor licensing overhead" (FARO) | "Architected" and reduction claim need precision; did the migration ship and did licensing overhead actually drop? | Status of migration, whether it shipped, quantifiable licensing outcome or qualitative description. |
| UX "fewer-tap changes the team adopted" / errors reduced (FARO) | Prototype says fewer-tap and adopted; source story says error drop but no metric. | Any measured tap/error data; otherwise keep qualitative and attributed as team outcome. |
| Testing framework "backfilled regression and integration tests on GitHub CI every PR" (FARO) | Strong evidence; no counts or impact stats currently. | Number of tests/PR coverage or time saved if recorded; otherwise keep as described. |
| FSM "customer built its customer-facing products on it" (Ingenics) | Good qualitative outcome; okay if source-supported. | If Werner can name product class (not confidential customer) or describe adoption scale without breaching confidentiality, add; otherwise keep generic. |
| Cambium "turns a software request into a change you can verify in one command" | Tagline/vision, not a present capability; prototype explicitly says no runner yet. | Launch/status wording for coming month; avoid "turns" in present tense as if shipped. Prototype labels current design/example status. |
| DeviaTDD tool description | Published package; avoid user/adoption claims. | Confirm current PyPI/GitHub status and canonical project URL so links are accurate. |

### Repetition and length

- The website CV duplicates FARO/UMAN/Ingenics details that also live in notes and studies; that is acceptable because they are different editorial contexts, but each output should select rather than copy every bullet. For the professional PDF keep page 1 readable: profile + professional experience; move independent/community, competencies, education and writing to page 2.
- Avoid repeating the same FARO sentence across two bullets (ERPNext and SQL reporting appear together in source). One bullet per outcome.
- The source `cover_letter` sections and three summary variants are not reused in the prototype. Keep them in the content migration if still useful privately, but do not let five copies of factual claims drift in production.
- Existing live site has unverified availability/hero claims ("Available for Contract" observed on current site; `config.yaml` contains an `ai_policy` and availability not confirmed for this redesign). The prototype omits availability. Do not restore availability language without Werner's current confirmation.

## 4. Missing information requiring Werner's input

### Must answer before any public implementation

1. **Core positioning in your own words:** What do you want an engineering manager to understand in the first ten seconds? Which of the two prototype headlines (or your rewrite) do you stand behind? Your differentiator statement (systems engineer applying engineering discipline to AI-assisted development) is currently AI-drafted scaffolding.
2. **FiveWest current scope:** Confirm title, permitted public description of the work, whether the outbox shipped or is in progress, and whether the AI workflow has an observable status you can state publicly. Are you open to new roles / available for contract work now? The live site's availability claim is unverified and was omitted.
3. **AWS certification:** Current status and date, or remove it. If removed, should education be the only credential?
4. **Contact details:** Is `contact@bisschoff.dev` the canonical public email? Should `werner@bisschoff.dev` and phone `071 826 2066` appear on PDFs/website at all? The prototype hides phone on the website and currently shows phone + legacy email on professional/ATS CVs — confirm or change (`views.json` `showPhone`).
5. **Role titles and scope:** Canonical title for FARO Africa (three variants in source); Ingenics Digital contract title; whether UMAN team leadership was formal; Divergent Tabletop canonical title ("Founder and Host" vs "Principal Systems Architect") and whether to describe it as community leadership only.
6. **Quantified claims:** Provide context or agree to drop/qualify the 80% latency, hours-to-under-an-hour, sub-millisecond, Retool licensing, fewer-tap/errors and CI testing claims in section 3. If old artifacts (flamegraph, benchmark, commit diff, issue link, test logs) still exist and are approved public, say which; if not, do not fabricate new visuals.
7. **Cambium:** Confirm public status wording, whether a repository/demo URL can be linked, start date (if public), whether "Seed. Grow. Verify. Learn." and "The living engineering layer for your codebase." are approved for your site, and how much of the WIP should be mentioned in the CV before launch.
8. **DeviaTDD:** Confirm canonical GitHub/PyPI URLs and whether current descriptions/claims are still accurate.
9. **Legacy content:** How should the four legacy `/work` study anchors without a new equivalent be preserved — migrate them into notes, keep archive sections at their old anchors on `/work`, or retire with redirects to `/work`? The original content exists in old source and should not be silently lost.
10. **Résumé logistics:** Preferred PDF file names and distribution path; whether to keep/update the existing GitHub release asset `W_Bisschoff_CV.pdf` (currently linked as `https://github.com/wernerbisschoff/resume/releases/latest/download/W_Bisschoff_CV.pdf`); preferred portrait treatment on CV (pixel portrait currently website-only; professional/ATS currently plain); and whether a headshot/photo should ever appear (it is not in the prototype PDFs).
11. **Writing and notes:** Approve or cut the notes-index context line linking the two DeviaTDD articles to Cambium. Confirm that no other notes exist in production beyond the two files supplied, and that existing titles/dates/authors/tags should remain exactly as-is.
12. **Community specifics:** Any public, independently verifiable information about Divergent Tabletop (what it runs, member/event details, whether it is a legal entity or informal group) that you want included — or keep it intentionally high level.
13. **Education:** Any honours, awards, thesis/project specifics or languages worth adding? The prototype only names the degree, institution, years and two course-area details. Do not add unless true.

## 5. What the prototype deliberately does not do

- It does not rewrite or replace the two published articles.
- It does not add availability, salary expectations or geographic relocation preferences.
- It does not add metrics, proficiency levels, client names for Ingenics/FARO beyond those in the supplied sources, or adoption claims for DeviaTDD/Cambium.
- It does not use the existing live site's unverified marketing copy.
- It does not put the old GitHub release PDF URL into production; implementation must preserve that link or provide an explicit redirect once new PDFs are published.

See `docs/content-model.md` for the structure that prevents these facts from drifting again, and `docs/authored-copy.md` for the prose commissioning list.
