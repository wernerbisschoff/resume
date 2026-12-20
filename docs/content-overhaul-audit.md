# Content overhaul audit and first-release editorial plan

Date: 19 December 2026

Status: editorial audit and commissioning plan. **This document contains no approved public copy and no ghostwritten final prose.** Existing lines quoted below are evidence for the audit, not replacement copy. Werner is the author; see `AGENTS.md` `[AUTHORSHIP]`.

Sources reviewed:

- Production pages: `website/src/pages/{index,work,resume,contact,buildbard,404}.astro`, notes routes, `website/src/navigation.ts`, components and layouts
- Published writing: `website/src/data/post/deviatdd-micro-tdd-loop.md`, `website/src/data/post/deviatdd-sdd-layers-intro.md`
- Canonical career data after the design pass: `content/career.json` + `content/views.json`; private work case-study source: `content/star-stories.yaml` (legacy YAML profile files were removed when the new CV was adopted)
- Site metadata/chrome: `website/src/utils/structured-data.ts`, `website/src/config/contact.ts`, `website/public/llms.txt`, SEO/meta strings
- Working audit material: `docs/resume-audit.md`, `docs/authored-copy.md`, `docs/content-model.md`
- Buildbard repository files supplied earlier: README, constitution, first proof specification, runnable example, handoff notes

Related working documents:

- `docs/authored-copy.md` — passage-by-passage commissioning checklist for scaffolding
- `docs/resume-audit.md` — detailed résumé claims register
- `docs/content-model.md` — shared career-data model (implemented)
- `docs/editorial-questions.md` — targeted interview questions for Werner (to be written; not yet created)

---

## 1. Editorial rules for this overhaul

1. **Werner writes the words.** AI asks questions, supplies context and proof pointers, suggests structure, flags weak or unsupported claims, and copy-edits only with Werner's direction. No final public prose is generated on his behalf.
2. **Evidence before adjectives.** Prefer a specific action, constraint, decision, result and limitation over labels such as “enterprise-grade”, “production-grade”, “rigorous” or “proven”.
3. **Separate what happened from what was inferred.** Source YAML and STAR stories are working notes, not published facts. Missing measurements stay missing; no fabricated charts, logs, metrics or artefacts.
4. **Label ownership clearly.** Professional employment, contract work, independent projects, community leadership and in-progress work must not blur together.
5. **Preserve history.** The two DeviaTDD articles stay published as written with their original titles, dates, authorship and links. Old work anchors are not silently deleted without redirect decisions.
6. **Small first release.** Rewrite only what the first release needs; move everything else to the backlog.
7. **No deadline prose.** Remove dated statements such as “target: 6 weeks” and re-check any “currently” or availability claim before publishing.
8. **Status matters.** Buildbard is a work-in-progress design plus a runnable check example; there is no runner, no release and no confirmed public repository link yet.

### Where this brief is deliberately challenged

- **Buildbard as “flagship project” — qualify it.** It should be the lead *in-progress engineering project* because it shows how Werner thinks about verification and human decisions, but public copy must not imply a released product, adoption or a working runner. Credibility depends on stating plainly what exists today and what does not. Revisit “flagship” positioning once there is a usable artefact.
- **“Two excellent case studies” — choose by available evidence, not by ambition.** Existing case-study sources are short STAR narratives. SOME/IP is the strongest existing investigation account; a second study should be chosen from testing-framework, NFC reverse engineering or WBUS3/hardware mocks based on how much Werner can substantiate and how much public evidence can be attached. Do not promise detail the record cannot support.
- **Existing articles are not blocked work.** Keep both DeviaTDD notes as historical published writing and avoid adding an editorial context note unless Werner writes or explicitly approves it.
- **Professional biography need not become a new page.** Put the core biography on the homepage and in the CV profile first. Add a separate `/about` only if the first-release pages cannot carry it without bloat.
- **Future articles are backlog, not launch blockers.** The proposed article list in the brief includes assumed premises (for example, “abandoned my first AI engineering framework” and “building Buildbard with Buildbard”); confirm whether those are true before planning them.

---

## 2. Content inventory

Classification key:

- **Keep** — retain as published/source-of-truth; no rewrite needed
- **Update** — retain the subject and correct facts, links, qualifiers or framing
- **Rewrite** — needs Werner-authored new prose; existing material is insufficient or mispositioned
- **Consolidate** — merge duplicate or fragmented facts into one canonical place
- **Archive** — preserve internally or historically, remove from the main public surface
- **Remove** — stale, unsupported, contradictory or unwanted publicly

### 2.1 Pages, routes and global elements

| Item | Current state / editorial issue | Class | Next editorial action |
| --- | --- | --- | --- |
| `/` homepage | Old employer/role framing; “Embedded systems to full-stack infrastructure.” headline; generic lead; slogan “Spec-driven. Tested. Reliable.”; unverified availability metadata; static “Currently” list written from old data; “Ready to build something reliable?” closing. The design is new, the copy is legacy. | **Rewrite** | Replace hero, biography, selected-work placement, Buildbard block and contact invitation with Werner-authored first-person copy after interview. |
| `/work` index | Seven large STAR-style studies on one long page; labels like “Systems Performance” and “Development Infrastructure” are generic; not clearly separated by employment/independent/community; no evidence attachments. | **Rewrite** (index) / **Consolidate** (entries) | Keep as an archive index during first release; select two flagship studies, link old anchors, rewrite the index only enough to explain what is there. |
| `/resume` website CV | Driven by legacy YAML; repeats variant bullets; headline “Hybrid Systems & Platform Engineer”; stale AWS certification appears via older PDF/design not page; some bullets contain unmeasured claims; three role-summary variants exist in source. | **Rewrite** profile / **Consolidate** experience and skills | Use canonical confirmed facts; keep layout; produce approved profile and selected highlights; keep sections for employment, independent/community, skills, education and writing. |
| `/contact` | Headline “Tell me about your project.”; “I'll get back to you within 24 hours”; “Currently accepting new projects…”; availability claims repeated in metadata and `llms.txt`; form itself works and should stay. | **Rewrite** / **Update** | Simplify around confirmed contact purpose and email; remove or approve response-time/availability claims; retain Formspree + Turnstile workflow. |
| `/buildbard` | New design page using provisional brand copy and status wording from Buildbard assets, README and design prototype; clear WIP labels are good; no public links claim is correct. | **Update** after Werner interview | Replace provisional prose with Werner-authored explanation of the problem, what exists today, what is deliberately not done and how to contact him. Keep WIP honesty. |
| `/notes` index | Design layout fine; contextual/editorial wrapper around the two articles is prototype-level; no invented posts. | **Update** wrapper / **Keep** articles | Preserve the two articles and their metadata; only add an index framing/context note if Werner writes or approves it. |
| `/notes/deviatdd-micro-tdd-loop` | Originally published article; historical record; author byline, date, tags and references. | **Keep** | Preserve body, title, date, author, tags, links. Do not ghost-edit or update claims. |
| `/notes/deviatdd-sdd-layers-intro` | Originally published article; historical record. | **Keep** | Preserve verbatim; only site chrome around it may change. |
| `/privacy`, `/terms` | Legal/supporting pages; likely unaffected by layout-only implementation; analytics/contact form still active. | **Keep** with periodic legal review | Not part of first editorial release; review separately if tracking or form handling changes. |
| `/404` | Generic error page with short explanation. | **Keep** | Low priority; no editorial rewrite needed unless Werner wants his voice on it. |
| `/blog/*` legacy routes | Kept as redirects to `/notes/*`; old inbound links depend on them. | **Keep** | Do not remove without redirect/usage decision. |
| Site header/footer/navigation | New design labels: Work, Notes, Buildbard, CV, Contact; footer role string and links. | **Update** labels only if Werner chooses different names | Confirm labels, order, whether Buildbard stays top-level and canonical public role wording. |
| Meta titles, descriptions, Open Graph, JSON-LD structured data | Old marketing copy survives in metadata (for example “specializing in embedded systems, systems engineering…”, “Available for contract and remote work”, “agentic AI workflows”). | **Rewrite** | Update only after corresponding pages are approved; one consistent factual identity, no unverified availability. Check `structured-data.ts`, `config/contact.ts`, page frontmatter and `llms.txt`. |
| `website/public/llms.txt` | Stale LLM sitemap: old expertise lists, employment list missing FiveWest and teaching, old availability sentence, old case-study names including “Spec-Driven Development Framework”, “Kintree CRDT Architecture” and “Personal Portfolio Website”. | **Rewrite** or **Remove** | Decide whether to maintain it at all. If kept, derive from approved pages and update with each release. |
| Legacy `/work#study-*` anchors | Seven old anchors remain live; some details are unverified or named after old project identity (“Kintree”). | **Keep** anchors / **Rewrite** content | Preserve ids and either keep archive sections, redirect to successor pages or retire with explicit redirect plan. |
| Old photo assets (`website/public/images/werner-bisschoff-software-engineer.{webp,jpeg}`) | Legacy portrait no longer part of the approved design identity. | **Archive** if unused | Verify no page/meta references remain before removing from `public/`; do not delete without checking inbound usage/OG dependencies. |
| CV PDFs | The approved design is now the production CV: `resume/` builds `build/cv/W_Bisschoff_CV.pdf` (two-page A4) and `build/cv/W_Bisschoff_CV_ATS.pdf` (ATS), published as GitHub release assets; the website links to both via latest-release URLs. | **Update** after content approval | Content in the PDFs and website CV still needs Werner's co-authored review; the production pipeline and links are in place. |

### 2.2 Displayed work studies

Source of displayed studies: `website/src/pages/work.astro` mappings plus `content/star-stories.yaml`. No HTML redesign changed their underlying STAR source.

| Study | What exists in source | Audit finding | Class | Next move / evidence to extract |
| --- | --- | --- | --- | --- |
| SOME/IP Performance Investigation (`some-ip-performance-investigation`) | UMAN; C++ library; customer-blocking latency; perf/flamegraphs; traced bottleneck to JSON serialization and verbose logging; config toggle; participated in design discussion and helped drive redesign to phase out JSON; self-taught SOME/IP from specs; result says removing logging improved “some request calls” by 80%. | Strongest investigation story: measurement → diagnosis → attribution boundary between Werner's logging change and team's architecture work. Old work-page constraints include “without disrupting production traffic”, not present in STAR source; “80% latency improvement” needs qualifier and measurement context. No raw perf/flamegraph artifact found in the repository. | **Rewrite** (flagship #1) | Interview Werner on role, team, measurement, constraints, alternatives, what failed, remaining uncertainty and public artifact permission. Keep his change separate from team redesign. |
| Docker Development Container (`docker-development-container`) | Remote teams; manual environment setup inconsistent; Werner proactively created Dockerfile replicating hardware environment incl. VLAN/networking; convinced skeptical teammate preferring remote images; setup hours → under an hour; onboarding faster. | Concrete developer-experience outcome; “hours to under an hour” needs measurement context or qualifier. Good example of persuasion and local-first trade-off. | **Update** (potential supporting study) | Confirm how setup time was observed/measured; choose whether this stays a short study or merges into an engineering-infrastructure note. |
| Event-Driven FSM Framework (`finite-state-machine-framework`) | Ingenics; customer industrial IoT; existing C/QP-based approach not robust/memory-safe enough; Werner chose C++ (templates, RAII, smart pointers) and designed event handler registration, transitions, examples; customer built customer-facing products on it. | Good design-choice/learning story; current study lacks trade-offs and evidence of how framework was used. Check customer/confidentiality boundaries. | **Update** | Confirm customer context that can be public, what C++ features solved, alternatives, what he would change now, any artifact/spec allowed. |
| NFC E-Ink Label Application (`nfc-e-ink-label-app`) | Startup fashion retailer; e-paper price tags; partial APDU knowledge; reverse-engineered proprietary image format via trial and error/research; “binnng” process; built Expo Android app generating image and transmitting via APDU; solo; R&D viability study. | Distinctive hands-on embedded/NFC story; shows investigation under uncertainty. Current write-up is brief; no trade-off/detail on failures. Confidential/proprietary protocol limits likely. | **Rewrite** candidate for flagship #2 if Werner wants and can substantiate | Ask what exactly was unknown, experiments/failures, what “binnng” means at a public level, what shipped vs R&D viability result, what can be shared. |
| Kintree CRDT Architecture (`kintree-crdt-architecture`) | Collaborative wiki; rejected edit locking for UX; Elixir/Registry O(1) lookup; EditLock GenServer; CRDT via y_ex (Rust-backed); dual storage CRDT + raw text for FTS/future AI moderation; source claims “production-grade” engine and sub-50ms convergence in CV variants. | Project naming conflicts with current “Divergent Tabletop” identity; some source variants claim “sub-50ms convergence latency” with no preserved benchmark; “production-grade” unverified; technical detail is strong but may belong inside Divergent Tabletop story rather than a separate flagship. | **Consolidate** / **Rename** / **Archive** old slug with redirect | Confirm canonical project name and role; decide whether CRDT architecture is part of Divergent Tabletop community/engineering story; obtain measurement context or drop flat metric; preserve old anchor. |
| DeviaTDD (`deviatdd`) | Independent open-source Python CLI (PyPI `deviatdd`, CLI `deviate`); MIT; spec-and-test-driven agent loops with human gates; generation/verification separation; Judge isolated from Green; failed verification rolls Git back to red commit; combines ATDD/TDD/test-driven agentic development. | Directly relevant to AI-assisted engineering credibility; two published notes provide detail; keep separate from employer work. No adoption/users claims should be added. Verify current canonical GitHub/PyPI URLs and status. | **Update** | Confirm repo/package status/links and one-paragraph current description in Werner's words; decide how it relates to Buildbard without rewriting history. |
| Divergent Tabletop Community Website (`astro-website-accessibility`) | Astro website for community; vent/support group trigger warnings/spoilers; WCAG compliance target; keyboard navigation; forced-scroll read-more tool; invisible Unicode edge cases; Lighthouse performance target. | Shows accessibility craft and community context; claims “met accessibility standards” and Lighthouse need verification (no audit/report in repo). | **Update** | Confirm what shipped, what was tested/how, what accessibility outcome is defensible; connect to broader community leadership story separately. |

### 2.3 Additional source stories (not currently displayed on `/work`)

These live in `content/star-stories.yaml` and feed CV bullets or older material. They are not lost work; they are raw source.

| Source story | Audit finding | Class | Next move |
| --- | --- | --- | --- |
| `some-ip-hardware-mocks` | Python mocks of SOME/IP requests/responses integrated into CI; source says mocks were adopted by team. Strong verification/hardware-constraint evidence. Could strengthen SOME/IP story or stand as a short note. | **Consolidate** or **Update** | Ask Werner whether CI adoption/impact can be evidenced; decide whether to include inside flagship SOME/IP study as supporting practice or keep short case study. |
| `ipc-service-implementation` | Sole owner IPC layer; node schema/data contracts; early misunderstandings worked through; customer integrated service. Good ownership + learning story; less dramatic. | **Consolidate** / **Archive** | Fold into UMAN/SOME/IP tenure narrative or preserve as source. Do not prioritize first release. |
| `wbus3-protocol-implementation` | Ingenics ESP32; WBUS3 over I2C (flow control, interrupt line, reset) plus unit tests and hardware request mocks; manual testing previously. Strong embedded + testability evidence. | **Update** (short study candidate) | Keep as second-tier case study candidate; ask for technical specifics that can be public and what customer used. |
| `testing-framework` | FARO; no automated tests; Frappe/ERPNext suite modified DB causing non-reproducible results; Werner championed testing despite no allocated time; fixed CI; backfilled regression/integration tests; tests run on every PR. Strong initiative + engineering judgement under constraints. Potential flagship #2 candidate. | **Rewrite** / promote candidate | Ask about tests count/coverage, CI details, how he worked around Frappe, pushback, what broke, what persisted. |
| `ux-improvements` | Warehouse tools hard to use; team blamed “training gap”; Werner pushed back, proposed interviews, made fewer-tap UX changes during Retool→Expo migration; team adopted; errors/task time dropped. Strong product judgement and persuasion; metrics not recorded. | **Update** | Ask for migration status, exact UX changes, evidence of error/time improvement (or keep qualitative and attributed); decide whether to include in résumé or a future note. |
| `self-taught-elixir-phoenix` | Chose/learned Elixir/Phoenix/LiveView for collaborative wiki; source says “production-grade collaborative wiki engine”. | **Consolidate** / **Archive** | Fold relevant learning/architecture facts into Divergent Tabletop story; remove unverified “production-grade” label. |
| `events-rotation-system` | Community event hosting; card-dealing rotation; player aids for self-teaching; trained volunteers. Good teaching/operations/leadership evidence, not a software case study by itself. | **Keep** source; **Archive** from main work list | Use in Divergent Tabletop/biography if Werner wants leadership depth; otherwise preserve as interview material. |
| `divergent-crdt` (CV bullet group in `experience.yaml`) | Elixir/OTP + CRDTs; GenServer buffers threshold flush; y_ex Rust actor concurrency/binary deltas; BEAM supervision tree one_for_one; PostgreSQL RLS; Ecto.Multi + Oban; Universal Design/executive-function playbooks; sub-50ms claim in source. | Mix of strong architecture detail and unverified absolutes; duplicates star stories; project identity needs naming cleanup. | **Consolidate** into Divergent Tabletop project/leadership entry; qualify or drop metric; keep community purpose visible, not buried under tech list. |

### 2.4 Published writing

| Item | Audit finding | Class | Action |
| --- | --- | --- | --- |
| *Why DeviaTDD's micro-loop is Red → Green → Judge/Train → Refactor* (9 July 2026) | Original article; clearly authored; technical claims and references. | **Keep** | Preserve exactly; do not rewrite for new positioning or add AI-authored context inline. |
| *DeviaTDD's SDD layers: claims, ledgers, and merges* (15 July 2026) | Original article; technical references and examples. | **Keep** | Preserve exactly. |
| Notes index/context framing | Design prototype suggests connecting DeviaTDD to Buildbard; currently unapproved scaffolding. | **Update** wrapper only | Werner writes/approves any context sentence; otherwise list notes without editorial gloss. |
| Future articles | Only potential topics currently exist in the external brief and earlier notes; none drafted/authored. | **Backlog** | Plan only after Werner confirms personal experience and desired topics. See §7. |

### 2.5 Career data and résumé sources

| Source item | Current state / issue | Class | Next editorial action |
| --- | --- | --- | --- |
| `config.yaml` role titles | Three variant titles: “Hybrid Systems & Platform Engineer”, “Hybrid Edge/Systems Engineer”, “Cloud Infrastructure Engineer / Platform Developer”. Fragments public identity; “Hybrid” is unclear to readers. | **Rewrite** | Choose one public identity in Werner's words; keep variant-only labels private if needed for tailored CVs. |
| `config.yaml` summaries | Three variants contain unverified breadth claims (“5+ years”, “end-to-end telemetry systems”, “proven track record”, “high-availability infrastructure”), abstract AI phrasing (“audit-ready agentic AI workflows”). | **Consolidate** / **Rewrite** | Create one fact set; let Werner write approved short profile and optional role-tailored variants. |
| `config.yaml` `ai_policy` | Five bullets describing SDD, sandboxing, human-in-loop, privacy. Sounds like policy/marketing prose, not first-person evidence; possibly useful as a thinking prompt only. | **Archive** / **Consolidate** into interview source | Do not publish as-is. Extract actual practices Werner follows and specific examples with him. |
| `config.yaml` `job_target` | Private job-search preferences: mid-to-senior role, remote/hybrid preference, small teams, permanent/contract. Not website copy. | **Archive** (private) | Keep private for job search; do not publish unless Werner explicitly wants public preferences. |
| `config.yaml` certification | “AWS Certified Solutions Architect – Associate (In Progress — Target: 6 Weeks)” — dated and unverified; target wording expires. | **Remove** or **Update** | Ask current status/date. If not certified or no current date, omit from all public outputs and skills. |
| `config.yaml` cover letters | Multiple variants contain strong generic marketing (“force multiplier”, “move at the pace of a modern, high-impact environment, without incurring technical debt”, “impact over process philosophy”, “I don't just write code; I design systems that last”, “eliminating third-party licensing dependencies”). | **Archive** / **Rewrite** later | Remove from public content pipeline now; if cover letters are needed later, rewrite per application from canonical facts. |
| FiveWest entry | Software Engineer, Aug 2026–present; two bullets: dedicated outbox for durable webhook delivery; bringing dedicated AI workflow for spec-and-test-driven development. | **Update** | Confirm delivery status of outbox and workflow status (in progress vs adopted), public confidentiality limits, what Werner personally did, whether current-role detail can be shared. |
| FARO Africa entry | Full-Stack Software Engineer, Aug 2024–Nov 2025; three title variants in source; ~11 website bullets spanning ERPNext, NFC/Expo app, reverse engineering, Pulumi/AWS, Retool migration, testing framework, UX pushback, LLM workflows, device services, NFC architecture, hardware simulators. | **Consolidate** / **Rewrite** selected highlights | Pick canonical title; group ERPNext detail; choose 4–5 strongest evidence-backed stories; separate shipped outcomes from in-progress work; clarify metrics/claims. |
| Ingenics Digital GmbH entry | Contract through ViVa Outsourcing, Mar 2023–May 2024; multiple titles; 7 bullets including FSM, ESP32/ESP-IDF, BLE, TinyFrame, FOTA, WBUS3, Cap’n Proto, Python tooling/pipelines, active object/QSPY; “sub-millisecond serialization latency”. | **Consolidate** / **Update** | Keep explicit contract/ViVa distinction; pick canonical title; verify/qualify sub-ms claim; select strongest bullets for each output. |
| UMAN Technologies entry | Software Developer, Mar 2021–Dec 2022; six bullets: profiling/flamegraphs, logging toggle ~80% on some request calls, participated in architecture redesign to phase out JSON, sole owner IPC layer, Python hardware mocks in CI, Docker dev container, Cap’n Proto/Agile small team lead. | **Update** | Keep role boundary; qualify 80%; clarify “led a small team using Agile practices” (formal line lead vs coordination); keep split between personal fix and team redesign. |
| North-West University entry | Junior Lecturer, Feb 2020–Dec 2020; lectured introductory Python/C++ to first-year IT students, remote/in person. | **Keep** | Retain as employment; optional teaching emphasis if Werner wants it in biography. |
| DeviaTDD entry | Author/maintainer, May 2026–present; independent open source; MIT; PyPI `deviatdd`, CLI `deviate`; separation of generation/verification; human gates; git rollback to red commit. | **Update** | Confirm links/status; update description in Werner's words; distinguish from Buildbard. |
| Buildbard entry | Author; in development; design + runnable check example; no runner yet; no public URL/start date confirmed. | **Update** | Confirm status/date/public link and how much CV detail is appropriate before launch. |
| Divergent Tabletop entry | Founder and Host (general) vs Principal Systems Architect (systems/infra): Jul 2025–present; community leadership plus extensive engineering bullets and “Founder and Technical Lead” in old `llms.txt`. | **Rewrite** / **Consolidate** | Choose public title; lead with community purpose and leadership, put software architecture under project story; clarify what is built vs planned; qualify unverified metrics. |
| `skills.yaml` | Variant-specific groups with “Primary / Secondary / Foundational” tiers in systems/infra; includes stale “AWS (Solutions Architect – In Progress)”; includes “Assembly” without evidence; duplicated items across variants. | **Consolidate** / **Update** | One flat evidence-checked skills set; no proficiency levels; confirm each item is current enough to defend in interview; remove stale cert references. |
| `projects.yaml` | DeviaTDD project with GitHub URL; Divergent Tabletop Wiki (no URL); Ingenics Event-Driven FSM; likely old naming for wiki. | **Update** | Confirm working URLs and current names; align with curated case studies; mark private/no-URL projects appropriately. |
| `education.yaml` | B.Eng. Computer and Electronic Engineering, North-West University, Potchefstroom, 2016–2020; focus details; education projects. | **Keep** | Retain factual details; only add honours/awards if true. |
| `star-stories.yaml` | Fourteen raw STAR/context stories (some overlapping, some not on site); useful source but includes inferred constraints, unverified metrics and marketing phrasing. | **Consolidate** / **Rewrite** into canonical facts | Treat as private source; never publish raw as-is; convert only approved facts into case studies. |
| `master-list.md`, `website-rework-handover.md`, `yaml-content-migration-spec.md`, older handover docs | Internal working notes/specs; not public copy. | **Archive** internal | Keep for provenance; review only when migrating canonical model. Do not treat as author-approved content. |
| Design prototype copy (`design/`, since removed) and promoted career/views copy | Rich design-stage scaffolding with AI-proposed headlines, summaries, study narratives, diagrams and labels; explicitly unapproved. The approved layout now carries provisional copy in production pages, `content/career.json` and `content/views.json`. | **Rewrite with Werner; never promote wholesale** | Use structure/layout only. Every passage must be authored or explicitly approved by Werner; track via `docs/authored-copy.md`. |
| Old CV release asset (`W_Bisschoff_CV.pdf` on GitHub releases) | Currently linked from `/resume`; contains older summary/format/content. | **Update** at release | Decide new file name/distribution; update link only when replacement PDF is approved; keep historical release intact. |

### 2.6 Materials not found in the repository

No raw benchmark files, perf traces/flamegraphs, test-count reports, WCAG/Lighthouse reports or project screenshots were found in the repository or supplied design assets. The only runnable project artefact available in this workspace is the Buildbard example documented in its repo; its actual output was previously verified. Treat all other performance/quality claims as narrative-only until Werner supplies artifacts or confirms they are no longer recoverable.

---

## 3. Cross-cutting findings

### 3.1 Generic or AI-sounding language to remove or replace

These are quotes from existing public/source material for diagnosis; none are proposed replacement copy.

| Existing phrase | Where | Why it weakens credibility | Recommended editorial move |
| --- | --- | --- | --- |
| “Spec-driven. Tested. Reliable.” | Homepage | Three-word slogan; reads like a template promise and supplies no evidence. | Replace with a concrete first-person statement/extracted from Werner's answer to what he actually does. |
| “Hybrid Systems & Platform Engineer” / “Hybrid Edge/Systems Engineer” | `config.yaml` titles and current CV | “Hybrid” is not self-explanatory; multiple labels dilute identity. | Choose one plain public title (or a short approved descriptor) and use consistently. |
| “governed by Spec-Driven Development and audit-ready agentic AI workflows” | `config.yaml` summary | Abstract jargon and self-awarded quality label. | Replace with what Werner does in practice and one or two specific examples. |
| “force multiplier”, “move at the pace of a modern, high-impact environment”, “without incurring technical debt”, “impact over process philosophy”, “high-velocity” | Cover letters / old source | Generic consulting/marketing voice; absolutes impossible to prove. | Archive; do not use as source for site copy. |
| “I don't just write code; I design systems that last” | Cover letter | Cliché and unsupported as written. | Archive; replace with specific system example if Werner wants the point. |
| “Available for Contract”, “Currently accepting new projects… within 24 hours” | Metadata, contact page, `llms.txt` | Outdated/unverified service claims; “24 hours” creates a promise. | Remove until Werner confirms current availability and response expectation. |
| “proven track record”, “enterprise-grade documentation ecosystem”, “production-grade collaborative wiki engine”, “enterprise quality and compliance benchmarks” | CV/cover letter/star stories | Self-assessed labels without attached evidence; sound inflated. | Delete adjectives; describe what exists and what was tested/used. |
| “rigorous human-in-the-loop review” / “strictly prohibit” / “no standing credentials exposed to agents” | `ai_policy` | Policy language not demonstrated practice; “no” absolutes. | Use only as interview prompts; publish specific verified practices instead. |
| “Engineering that remembers.” / “Turn any repository into a self-improving software factory.” | Buildbard assets/README and homepage panel | Brand vision statement, not yet a runner-backed capability. It may be valid brand copy, but publication needs owner approval and immediate WIP qualification. | Confirm which Buildbard brand lines are approved and keep them beside explicit current-state limitations. |
| “Ready to build something reliable?” / “Let's discuss how I can help strengthen your engineering foundations.” | New homepage contact band (design/prototype wording) | Generic agency-style CTA; not Werner's voice. | Rewrite with Werner's own contact framing. |
| “What I changed, what the record supports…” / “No reconstructed flame graphs or invented metrics.” | Design prototype work pages | Internal QA/self-referential copy; overclaims quality by describing absence of fabrication. | Do not publish; replace with direct study content. |
| “Principal Systems Architect” (for community work) | Some CV variants / `llms.txt` | Inflates a community role relative to confirmed public title “Founder and Host”; may be inaccurate externally. | Keep “Founder and Host” unless Werner confirms a public technical-lead title. |

### 3.2 Repetition and drift

- `experience.yaml` repeats the same bullets across `variant` values and `website_show` flags; the CV and website select differently, so wording can diverge later.
- The same facts appear in `experience.yaml`, `star-stories.yaml`, cover letters and design `career.json`; without a single approved fact set they will drift.
- Three title/summary variants plus `cover_letter` sections contain overlapping and sometimes contradictory claims (for example “reduce licensing overhead” vs “eliminating third-party licensing dependencies”; “Principal Systems Architect” vs “Founder and Host”).
- Availability claims are repeated across page metadata, contact page, `config/contact.ts` and `llms.txt`.
- Project naming collides: “Kintree” in old star stories/anchors vs “Divergent Tabletop” in current entries and website; old `llms.txt` also lists “Spec-Driven Development Framework” and “Personal Portfolio Website” not present as current studies.
- Buildbard appears in navigation, homepage panel, CV and dedicated page; once Werner approves one canonical status/project paragraph, reuse it rather than writing variants.

### 3.3 Claims requiring evidence, qualification or removal

Detailed résumé audit: `docs/resume-audit.md` §3. High-priority register for the content pass:

| Claim | Source | Current status | Required evidence or editorial decision |
| --- | --- | --- | --- |
| “~80% lower latency on some request calls” (UMAN) | `experience.yaml`, star story | Strong but already needs qualifier; old work page also says “80% latency improvement” without qualifier. | Werner supplies what was measured / confirms the existing qualifier is accurate. Keep “on some request calls” everywhere or drop figure. No invented chart. |
| Docker setup “hours to under an hour” | star story, experience | No measurement basis recorded. | Ask how observed/measured and scope; otherwise phrase qualitatively without precise timeframe. |
| “sub-millisecond serialization latency” (Cap’n Proto over serial) | `experience.yaml` | Ambiguous: serialization only vs transport; no measurement context. | Werner confirms measurement context or drop/qualify. |
| “sub-50ms convergence latency” (CRDT) | `experience.yaml` highlight | No benchmark preserved in repo. | Werner supplies measurement/conditions or remove number; do not show flat metric in CV/PDF. |
| “without disrupting production traffic” (SOME/IP constraints) | `work.astro` mapping | Not in `star-stories.yaml`; appears inferred. | Confirm whether profiling was live/production or remove constraint. |
| “customers couldn't use the software at all” (SOME/IP) | STAR story | Strong absolute; confirm accuracy and confidentiality. | Werner confirms; otherwise soften only with his wording. |
| “Led a small team using Agile practices” (UMAN) | `experience.yaml` | Leadership level unclear. | Werner states formal role vs coordination/ceremonies; include only if defensible. |
| Retool→Expo migration “reduce vendor licensing overhead” / “eliminating third-party licensing dependencies” | `experience.yaml` / cover letter | Contradictory wording; migration status unclear. | Confirm shipped vs in progress and actual licensing outcome; state qualitatively if no numbers. |
| UX changes “error rates dropped” / “task completion time reduced” | star story / experience | No data recorded. | Werner confirms observed vs measured; otherwise say fewer taps and team adoption without quantified outcome. |
| Testing framework backfilled regression/integration tests on every PR | STAR story / experience | Factual account; impact not quantified. | Optional: test counts/coverage/CI details if Werner has them; strong even without counts. |
| “WCAG compliance” / Lighthouse optimization | star story / experience | Source says target vs met inconsistently; no audit report in repo. | Confirm what was tested/how and what standard level (if any); describe outcome honestly. |
| “5+ years of experience” | `config.yaml` summaries/cover letters | Dated and basis unclear (industry vs teaching?). | Werner confirms whether to keep; likely omit from core site copy or state only if accurate. |
| AWS certification in progress with six-week target | `config.yaml`, older CV outputs | Dated/unverified. | Confirm current status/date or remove from everything public. |
| FiveWest outbox & AI workflow | `experience.yaml` | Current role, two bullets; status of deliverables unclear. | Confirm what is complete, in progress or confidential; use present tense only for actual current work. |
| “production-grade”/“enterprise-grade” labels | star stories, experience, cover letter | Self-assessed and unsupported. | Remove unless specifically defined by external use; prefer concrete facts. |
| Buildbard capability/tagline in present tense | Homepage panel, `/buildbard` | Design/example only; no runner. | Werner approves status wording; always pair brand vision with “in development / no runner yet” until true. |
| Divergent Tabletop title and scale | CV variants, `llms.txt`, config | Multiple titles and no confirmed public scale. | Werner confirms canonical public title, founding description, what software is deployed/used, what may be shared. |
| Availability / response time | Metadata, contact page, config, `llms.txt` | Unverified and stale. | Remove until Werner confirms current job/contract status and whether to publish availability at all. |

### 3.4 Missed opportunities

- **Decisions and trade-offs are hidden.** The strongest source stories contain real choices: logging toggle first vs architecture redesign; local Docker vs remote images; C++ memory safety vs C; reverse-engineering trial and error; writing tests without allocated time; pushing back on “training gap”; rotation/player-aid system design. Current pages report outcomes, not the judgement behind them.
- **Evidence forms are absent.** There are no public artefacts for the investigations (no flamegraph, benchmark setup, test output, schema diagram, accessibility checklist). Even where raw data is gone, Werner can state measurement conditions and limits explicitly; where an artefact exists, link it.
- **Teaching ability is underused.** Two dense technical articles and a lecturer role are present, but the homepage/bio does not connect them to how Werner explains and mentors.
- **Ownership/attribution is only partially explicit.** SOME/IP distinguishes personal logging fix from team redesign; other studies blur team vs individual work.
- **Community leadership is buried.** Divergent Tabletop appears mostly as a technology list; the neurodivergent community purpose, event operations and leadership decisions need room, with the software architecture as supporting evidence.
- **WIP honesty can become a strength.** Clear statements about what Buildbard does not have yet (“no runner”) build more trust than present-tense grand claims.
- **Three audiences share one generic voice.** Hiring managers need defensible scope and impact; developers need technical decisions and constraints; Buildbard evaluators need to know what exists and who it is for. The first release can address them through clear sections rather than separate marketing pages.
- **Old `llms.txt` undermines accuracy.** It contains stale employment/case-study lists and should not remain inconsistent with the site.

---

## 4. First-release scope

Recommended first release (matches the brief's focus; no extra pages required):

1. Rewritten homepage (Werner-authored)
2. Updated résumé/website CV and profile (plus regenerated PDFs once approved)
3. Two engineering case studies chosen by evidence readiness; work index explained simply; other studies retained/archived
4. Buildbard introduction (WIP honest, Werner-authored)
5. Existing two DeviaTDD articles preserved and migrated; no new articles required
6. Simplified contact page with working form
7. Removal/approval of stale availability, certification, `llms.txt`, meta descriptions and title variants that contradict the chosen identity

Not in first release unless Werner chooses: separate `/about` page, rewriting all seven studies, new articles, expanded community site, cover letters, new case study page design.

---

## 5. Page briefs for the first release

These briefs define audience, purpose, evidence and structure. They intentionally do **not** contain final copy; “message to extract” is an editorial objective, not a drafted line.

### 5.1 Homepage `/`

| Field | Definition |
| --- | --- |
| Primary audience | Engineering managers/hiring reviewers; secondary: developers deciding whether to follow Werner's work; tertiary: businesses/partners evaluating Buildbard |
| Purpose | Establish credible systems-engineering identity within the first screen; show one concrete evidence path and point to work, Buildbard and notes |
| Key message to extract | Werner is an experienced engineer across embedded, backend and infrastructure work whose approach to AI-assisted development is grounded in verification and explicit human decisions; his published writing shows he can explain technical judgement |
| Required evidence | Werner's own positioning answer; confirmed current role/status; one flagship study with clear ownership and limits; approved Buildbard WIP status and problem statement; two existing articles; confirmed contact preference |
| Structure | 1) Identity + first-person introduction (who, what domain, what he is working on); 2) optional brief current-focus line (only confirmed facts); 3) one selected engineering study with context, action, result/limit; 4) Buildbard block labelled WIP with link; 5) notes list (preserve titles/excerpts); 6) short contact invitation |
| Acceptance checks | No generic slogan, no unstaked “available” claim, every claim traceable to approved fact/artifact, projects/employment not blurred, links working, no prototype scaffolding published |

### 5.2 Professional biography / CV (`/resume` and PDFs)

| Field | Definition |
| --- | --- |
| Primary audience | Hiring managers and recruiters reviewing experience; ATS for the single-column PDF |
| Purpose | Provide a factual, scannable professional record with clear scope, separate employment from independent/community work, and lead with Werner-authored profile |
| Key message to extract | A systems engineer with demonstrable embedded, backend/infrastructure and verification experience, plus independent tooling work and teaching; claims are precise and defensible |
| Required evidence | Confirmed canonical role titles/dates; confirmed status of FiveWest and Buildbard; measurement context or qualifiers for every metric; confirmed certification status; flat skills list; canonical contact details; decisions on PDF links/flags |
| Structure | Profile (Werner-authored, short); Professional experience (reverse chronological employment only, contract noted); Independent projects and community leadership (clearly separated); Skills (flat categories, no proficiency tiers); Education; Selected writing/links. Professional PDF: two pages with readable hierarchy; ATS PDF: single column, no graphics/columns/tables, standard headings |
| Acceptance checks | No invented facts; every bullet traceable to source/approved wording; no duplicated variant bullets; no stale cert/availability; titles/companies/years exact; ATS text extraction preserves order |

### 5.3 Work index `/work`

| Field | Definition |
| --- | --- |
| Audience | Hiring managers and developers looking for engineering evidence |
| Purpose | Orient readers to what work exists, distinguish employment/independent/community studies, and surface two flagship studies first |
| Key message to extract | Werner has done concrete systems work across embedded, backend and community software; the best two studies show how he investigates and makes decisions |
| Required evidence | Chosen flagship studies; mapping of old anchors; confirmed titles/names (Kintree vs Divergent Tabletop); clear labels (employment, independent project, community leadership) |
| Structure | Short first-person lead; two selected studies with one-line context and link; archive/list of remaining studies with years/context; link to notes if relevant |
| Acceptance checks | No invented claims in summaries; old anchors preserved or redirected; list does not imply all studies have equal depth |

### 5.4 Flagship case studies (two — likely SOME/IP + one of testing-framework / NFC / WBUS3)

| Field | Definition |
| --- | --- |
| Audience | Technical hiring managers and developers; evidence that Werner can investigate, make decisions and verify outcomes |
| Purpose | Show one engineering judgement story in enough depth that a reader could discuss it in an interview; state ownership and evidence limits honestly |
| Key message to extract | What was at stake, what Werner specifically did, what alternatives/trade-offs he weighed, what happened, what remains uncertain |
| Required evidence | Werner's interview answers; exact measurement conditions or agreement to qualify/drop figures; separation of Werner vs team work; public-safe artifact links (or explicit “no preserved artifact” statement); confidentiality review; what he would do differently |
| Structure | Context and constraints; my role (ownership boundaries); what I found/decided; alternatives/trade-offs; what changed; evidence (artifact or measured observation + limits); result and remaining uncertainty; what I would do differently; optional linked notes/artifacts |
| Acceptance checks | Every number has conditions or qualifier; no fabricated diagram/chart; reader can tell what Werner did vs team; no generic outcome adjectives; no confidential detail; article ≤ his comfort/interest and density |

Study-specific selection notes:

- **SOME/IP (recommended #1):** strongest investigation arc; ask about measurement setup, production vs test conditions, role boundary, whether flamegraph/perf output survives, what team did after.
- **Second study (choose after answers):** testing-framework if Werner has concrete details about the Frappe workaround, CI and pushback; NFC E-Ink if he wants a hardware/reverse-engineering story and can share technical detail; WBUS3 if testing/mocks are the focus. Docker container is a solid shorter developer-experience note if a second deep case study is not ready.

### 5.5 Buildbard introduction `/buildbard`

| Field | Definition |
| --- | --- |
| Audience | Businesses and engineering leaders evaluating Buildbard; developers interested in AI-assisted engineering; hiring managers assessing Werner's initiative |
| Purpose | Explain the problem Buildbard addresses and what exists today without overstating maturity; establish Werner's authorship and engineering judgement |
| Key message to extract | Buildbard is an in-development project by Werner tackling verification and human decisions in AI-assisted change; its current state and limitations are stated plainly |
| Required evidence | Confirmed current status/repository/demo links; approved brand copy (if used); approved one-paragraph problem and scope statements from Werner; verified facts about runnable example/no runner; no assumptions about adoption or launch |
| Structure | One-paragraph what/why in Werner's words; status box/statement (what exists today / what does not); what the human decides or how verification is intended to work (only as far as implementation supports); who it is for; clear contact/follow-up route; optional link to Werner's related writing |
| Acceptance checks | Present tense not used for runner capabilities that do not exist; “Work in progress” visible near top; brand tagline only if approved; no invented adoption/release/date claims; links verified |

### 5.6 Notes index and article wrapper

| Field | Definition |
| --- | --- |
| Audience | Developers and technical learners |
| Purpose | Preserve and present Werner's published writing as evidence of technical communication; do not rewrite history |
| Key message to extract | Werner writes clearly about specific engineering mechanisms and trade-offs, not generic AI commentary |
| Required evidence | Both source articles and their metadata; working links; any context note authored/approved by Werner |
| Structure | Short index heading; list of articles with category/date/excerpt; article layout preserving title, byline, date, tags, body and references; optional author bio linking to work/contact |
| Acceptance checks | Article bodies unchanged; attribution intact; no AI-drafted contextual framing published without approval |

### 5.7 Contact `/contact`

| Field | Definition |
| --- | --- |
| Audience | All three audiences: hiring managers, developers with technical questions, Buildbard enquiries |
| Purpose | Make it simple to contact Werner for the legitimate reasons he wants; preserve working Formspree + Turnstile flow |
| Key message to extract | Clear invitation in Werner's voice indicating what he is open to hearing about and how he responds; no outdated availability promise |
| Required evidence | Confirmed canonical email; whether to list availability/response time and exact wording if so; which enquiry types he welcomes (roles, Buildbard, technical, etc.); form fields needed; privacy considerations |
| Structure | Short heading + one/two-sentence invitation; direct public email; form (Name, Email, Message, Turnstile, submit + status); minimal supporting links (GitHub/LinkedIn); no sales/24-hour guarantee unless confirmed |
| Acceptance checks | No stale contract/availability/24h copy in page or metadata; form still works with Turnstile error states; accessible labels/errors; no unapproved promises |

### 5.8 Global chrome, metadata and `llms.txt`

| Field | Definition |
| --- | --- |
| Audience | Search/social/AI crawlers, screen-reader users, all visitors |
| Purpose | Present one consistent approved identity and accurate routing |
| Key message to extract | Same confirmed facts everywhere: name, role, location, links, project names and status |
| Required evidence | Approved title, approved short description, confirmed emails/links, updated certification/availability positions |
| Structure | Metadata per approved page; footer role string approved; nav labels confirmed; `llms.txt` regenerated from approved content or removed; structured data reflects same facts; privacy/terms reviewed separately |
| Acceptance checks | No stale “Available for contract”, no “Hybrid” if retired, no old project names, no stale email/URL, JSON-LD valid |

---

## 6. Proof and evidence register

### What the repository currently contains

- Original published articles (full text) — usable as preserved proof of writing.
- Canonical YAML and STAR stories — narrative career records, useful as source but not independently verified evidence.
- Buildbard design/specification/example files in its own repo — design and runnable check example only; no runner. Previous actual run showed a deliberately broken implementation caught by the test; no adoption/release evidence.
- No raw performance traces, benchmark outputs, test counts, accessibility reports, screenshots or artifact links found in this repository.
- Existing working links: `github.com/wernerbisschoff/deviatdd`; DeviaTDD PyPI package name/CLI in source; GitHub release CV URL currently linked from `/resume`; personal social links; Buildbard has no confirmed public URL.

### Evidence packaging rules

1. **Werner supplies or approves any private artifact** before linking/publishing; check confidentiality (employer/client/protocol details).
2. **If raw data is lost:** do not reconstruct a chart or invent numbers. State the measured context only as Werner remembers/can defend, use qualifiers, and say no preserved artifact exists.
3. **Explanatory diagrams are allowed only when labelled as explanations** of the flow/decision, not presented as captured telemetry. No fabricated flame graphs or synthetic outputs.
4. **Code/test examples** must come from real project repositories (for example Buildbard's runnable check), with actual output and a note that reproduction requires that repository/version.
5. **Every published factual claim** should map to a canonical source record (approved career fact or approved page copy) and evidence status (`artifact linked`, `narrative only`, `owner-confirmed`, `qualified/dropped`).

---

## 7. Prioritised content backlog

### P0 — First-release foundation (do before any copy rewrite)

- [ ] Werner answers first batch of `editorial-questions.md`; capture raw answers separately as source
- [ ] Confirm public title/identity wording; retire or keep variant titles
- [ ] Confirm current role/status (FiveWest), availability/contact preference, canonical email
- [ ] Resolve claim register: AWS cert, 80% latency, Docker timing, sub-ms, sub-50ms, Retool/UX, WCAG/Lighthouse, “led team”, “5+ years”, title variants, project naming
- [ ] Decide two flagship studies based on answer depth and available artifacts
- [ ] Confirm Buildbard public status/links and which brand lines are approved
- [ ] Decide old work-anchor disposition (keep archive sections vs redirect map) and remove/approve `llms.txt`
- [ ] Freeze current production as design-only baseline; don't publish provisional copy while backlog executes

### P1 — First release content (Werner writes; AI supplies structure/context/proof checks)

- [ ] Homepage: Werner-authored hero/introduction, current focus, selected study summary, Buildbard block, notes wrapper, contact invitation; remove generic slogan and stale availability metadata
- [ ] Professional biography/profile: short Werner-authored profile for homepage/CV; confirm role titles/dates; update résumé sources
- [ ] Flagship study #1 (SOME/IP recommended): Werner drafts from interview; evidence/limits check; update page and archive anchor
- [ ] Flagship study #2 (choose from testing-framework/NFC/WBUS3): same process
- [ ] Buildbard page: Werner-authored what/why/status; verify WIP wording, links, brand copy approval
- [ ] Notes: preserve both articles verbatim; update only approved wrapper/context; check links
- [ ] Contact: simplified Werner-approved invitation; preserve Formspree/Turnstile; remove stale availability/24h
- [ ] Skills/education/certification: consolidate flat list, remove unverified cert/tier labels; update structured data/meta/chrome; `llms.txt` rewrite or removal
- [ ] Regenerate PDFs from approved canonical facts; decide download URL/filename; verify ATS extraction and 2-page layout
- [ ] Pre-publish audit: every claim evidenced or qualified; search site for stale terms (“Available for Contract”, “24 hours”, “Hybrid”, “Kintree”, “Principal Systems Architect”, “Target: 6 Weeks”, old email); links; accessibility checks

### P2 — After first release (incremental)

- [ ] Rewrite remaining displayed work studies around decisions/trade-offs/evidence as interviews happen
- [ ] Expand Divergent Tabletop community leadership + architecture story; update names/anchors/redirects
- [ ] Consolidate skills/projects and add verified artifact links
- [ ] Clean up leftover internal YAML/cover-letter variants and `llms.txt` maintenance process
- [ ] Optional `/about` page only if homepage/CV cannot hold the biography cleanly
- [ ] Optional project/case-study detail pages for DeviaTDD/Buildbard
- [ ] Archive old photos/assets no longer referenced

### P3 — Future writing candidates (not commitments; require Werner's own angle and evidence)

Evaluate in this order based on first-hand experience and what Werner wants to say:

1. **What embedded systems taught me about agentic software engineering** — distinctive to Werner's background; requires concrete analogies from his own embedded work and honest boundaries (no forced metaphor).
2. **How I tell whether an AI agent is making progress or just consuming tokens** — tie to evidence from DeviaTDD/Buildbard only if Werner has observed specifics; avoid generic AI commentary.
3. **What software engineers still need to understand when AI writes the code** — Werner's teaching angle; require concrete examples from his own projects.
4. **Why I abandoned my first AI engineering framework** — confirm whether this premise is true and what was abandoned vs evolved; do not imply a dramatic failure story that did not happen.
5. **Building Buildbard with Buildbard** — defer until Buildbard has a runner/workflow that can honestly demonstrate self-use; otherwise would be premature.
6. Additional candidates drawn from actual work if Werner is energised: reverse-engineering an undocumented e-ink protocol; testing without allocated time/Frappe constraints; designing for neurodivergent communities with Universal Design; Docker dev environments for hardware teams.
7. Selection rule: prioritise topics where Werner has first-hand specifics, artefacts/screenshots/code, and a clear reader takeaway; do not block the redesign or first release on future articles.

---

## 8. Editorial workflow (how we work together)

1. **Question batch → Werner's raw answers.** Werner answers in own words (rough bullets or voice-note transcript). Record raw responses in a private working file; no polishing yet.
2. **Evidence ledger.** For each answer I label: source quotation, fact, inferred interpretation, claim needing evidence, uncertain/confidential, artifact pointer. Missing evidence is marked, not filled.
3. **Werner drafts by section.** He writes final prose using the ledger; I can supply structural outlines, prompts, and comparative edits. If he asks for help starting, any generated suggestion is labelled scaffolding and must be rewritten/approved before publication.
4. **Light editing only.** I edit for grammar/clarity/consistency/accessibility wording with tracked changes and rationale; I do not inject new opinions, anecdotes, metrics or voice.
5. **Evidence and risk review.** Check every number/adjective/status against ledger; verify links and preserve articles; check confidentiality; confirm no AI-generated sentence enters final copy without Werner's ownership.
6. **Approval log.** Each page/asset marked `drafted by Werner → reviewed → approved → published`; prototype scaffolding and old YAML copy are not grandfathered.
7. **Publish small, iterate.** First release per §4; backlog after.

What I will provide on request: context summaries, comparisons, candidate structures, interview follow-ups, evidence checks, link/artifact verification, accessibility/readability notes, implementation support. What I will not do unasked: write Werner's final public prose or invent experiences.

---

## 9. Open decisions for Werner before implementation

1. Public identity title and one-line description in your own words (or approve/reject revisions after interview).
2. Current availability and contact expectations; keep `werner@` or `contact@` canonical?
3. AWS certification status; remove or update.
4. Two flagship case studies: SOME/IP first? Which second, based on what you can document and want to discuss?
5. Which metrics/claims have facts behind them and which should be dropped/qualified?
6. Project naming: “Divergent Tabletop” public name; retire “Kintree” from active pages with redirect from old anchor?
7. Public title for community role; whether to include event/community operations in bio.
8. Buildbard: public status wording, any repository/demo link, which brand lines are approved, whether it appears in CV now.
9. DeviaTDD repo/PyPI links confirmed? Any public usage claim? No? (we will not add.)
10. Old work anchors and existing PDF download link: preserve, redirect or replace when approved?
11. Contact form destination/fields unchanged? Response expectations?
12. Any public artefacts (code, screenshots, test output, benchmark/perf logs, accessibility report) available and cleared for publication?
