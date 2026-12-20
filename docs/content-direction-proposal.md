# Content direction proposal and next writing pass

Status: working proposal for Werner to annotate — **not public copy**. Candidate wording below is scaffolding to edit, approve or reject; nothing gets published until you confirm it. Facts/corrections you flagged will be applied after this review.

## 1. Decisions I am recommending

You asked me to choose what is most marketable and you were unsure of the positioning direction. Here is my call, with the reasoning.

### Positioning

- **Canonical public title: `Software Engineer`.** Plain, accurate across all roles and outputs, and easy to defend.
- **Descriptor scaffolding (edit this):** `Software engineer working across backend systems, embedded software and developer tooling.`
- Do **not** lead with "AI engineer", "Hybrid Systems", "Systems engineer" or "Available for Contract".
  - "AI engineer" narrows your history and misses the point: your differentiator is engineering discipline across systems, applied to AI-assisted work.
  - "Systems engineer" on its own can read as hardware-only and undersells backend/tooling.
  - "Hybrid" is jargon.
- AI-assisted verification stays a **strength inside your work and writing**, not your headline identity.
- Ideal-role scaffolding (edit this): `Open to full-time remote and contract roles where I can own a feature end to end, choose the right stack, and build the systems and processes around it.` Aimed at the employment/contract audience; not a promise of active availability.

### Work page — most marketable selection

**Lead with two studies:**

1. **SOME/IP performance investigation (UMAN).** Your strongest workplace engineering story: profiling, root-cause analysis, a change with measured effect, and architecture input. It demonstrates systems investigation to hiring managers and developers. We must state the measurement context accurately.
2. **DeviaTDD.** The only substantial project with public code and two detailed published articles. It proves independent initiative, developer tooling, verification discipline and AI-assisted engineering without making AI your identity.

**Keep as shorter supporting entries:**

- **FiveWest — durable webhook outbox.** Current backend/payments relevance. Short until you can share more public-safe implementation detail or outcome.
- **FARO — NFC e-ink shelf-label R&D.** Shows mobile/NFC/reverse-engineering breadth; phrase honestly as R&D viability work, not a shipped product if that is accurate.
- **Divergent Tabletop — Kintree/Gremoire community wiki and knowledge base.** Community leadership plus collaborative software. Needs a canonical name, URL, honest status and any evidence for CRDT claims; use one name, not both.

**Merge, archive or stop featuring for now:**

- Old **"Kintree CRDT Architecture"** study — merge into Kintree/Gremoire; same thing.
- **Divergent Tabletop Community Website accessibility study** — drop unless real WCAG/Lighthouse evidence exists; old claims included "WCAG compliance" and "Lighthouse" without preserved evidence.
- **Docker dev container, event-driven FSM framework and WBUS3/protocol work** — keep in the CV as evidence of embedded breadth, but do not give each a standalone case study now. The work page should be focused, not a list of jobs.
- Keep the current `/work` layout for now until this selection and the new copy are approved, then update the case-study mapping.

### Homepage and contact copy

The current published homepage and contact copy is still design-pass scaffolding and includes claims you have not approved ("Available for Contract", "currently accepting new projects", 24-hour response promise, generic "Ready to build something reliable?"). I recommend replacing it with wording that traces to your answers and is visibly yours.

### Lower-level public outputs

The subtitle, summary and headline in the PDFs/website CV also use design-pass wording ("Systems engineer · firmware, backend systems & developer tooling"). Once you approve the positioning, I will update those and re-export/re-publish the PDFs.

## 2. Candidate scaffolding (edit/approve/reject — do not publish as-is)

### Homepage hero

- **Title / h1:** `I own features end to end, from the first investigation to the proof it works.`
- **Lead:** `I'm Werner Bisschoff, a software engineer in Cape Town. I've worked across embedded firmware, IPC layers, backend services and developer tooling; most recently I'm working on payment and wallet systems at FiveWest. I like taking a problem from the first investigation to a change I can verify.`
- **Now list:** 
  - `Software engineer at FiveWest, working on a dedicated outbox for durable webhook delivery and an AI-assisted development workflow.`
  - `Building [Kintree / Gremoire — choose one] for Divergent Tabletop, a community wiki and knowledge base the community can edit together.`
  - `Author of DeviaTDD.`
  - `Developing Buildbard (work in progress).`

### Contact band / contact page

- **Home contact band heading:** `Let's talk.`
- **Body:** `I'm open to interesting projects. Whether it's a role, a project, a technical question or something about Buildbard, send me a message.`
- **Contact page heading:** `Get in touch.`
- **Contact page lead:** `Questions, roles, projects and technical conversations are all welcome.`
- **Availability note:** `Open to interesting projects.` (your own words; confirm)
- **Response expectation:** drop the 24-hour promise. If you want a time expectation, write your own sentence; otherwise say nothing.

## 3. What I need from you

Answer inline with rough notes; do not polish. I will turn confirmed facts into edited drafts and bring them back to you rather than publishing anything unreviewed.

### Q1. Positioning and homepage scaffolding

Context: the recommended title/descriptor and candidate hero copy in sections 1 and 2. Edit/approve/reject in your own words. Is `Software engineer working across backend systems, embedded software and developer tooling.` the right descriptor? Is the homepage h1/lead something you would be comfortable publishing after edits? What would you change to make it sound like you? Should the CV subtitle/summary use the same phrasing?

### Q2. Work-page selection

Context: recommended two leads (SOME/IP, DeviaTDD), three supporting entries (FiveWest outbox, FARO NFC e-ink, Kintree/Gremoire) and dropped/merged studies above. Do you approve that selection? What would you move between lead / supporting / drop? Which study should be first if you disagree? For the community website draft, can you confirm whether any WCAG or Lighthouse checks were actually run?

### Q3. SOME/IP lead study — raw facts, not prose

Context: current bullet says "Used perf and flamegraphs to trace latency in a C++ SOME/IP request loop to JSON serialization and verbose logging; disabling unnecessary logging via a config toggle reduced latency by approximately 80% on some request calls." Older text claimed customers couldn't use the software. We need the accurate public account.

Prompts: What did you personally do? What was the symptom, environment, workload and measurement method? Is "approximately 80% on some request calls" accurate, and what qualifies it? Was it production, a test bench or a reproduction? What changed in the architecture, and what was your role versus the team's? What remains uncertain or unverified? Any artifact you can share or refer to privately?

### Q4. DeviaTDD, Buildbard and Buildbard naming

Context: you said "Buildbard is the successor to Deviate and the precursor to Buildbard." DeviaTDD is public with notes and `github.com/wernerbisschoff/deviatdd`.

Prompts: Confirm the DeviaTDD public URL, PyPI package/CLI names, license, and current status. May Buildbard or "Deviate" be named publicly yet? If not, should we just describe DeviaTDD and Buildbard without the lineage? Is "Buildbard is in development" accurate enough, or what public status sentence would you write? Which Buildbard brand lines are approved for public use?

### Q5. Kintree / Gremoire — canonical name, link and status

Context: you said Kintree and Gremoire are the same thing — the community's collaborative wiki and knowledge base, intended for the community to edit and add to; everything is on the community website.

Prompts: Which name should be public: Kintree, Gremoire, or something else? What is the community website URL, and which page should we link? Is the wiki live and in use now, or is it still being built? What role title should appear (you said founder; "Founder" or "Founder and software engineer")? Is any sub-50ms convergence claim measured or observed enough to publish, or should it be dropped until there is evidence? What other community projects/tools are real and public?

### Q6. Corrections and confirmations (short answers are fine)

Context: your batch 1 and batch 2 annotations. Confirm or correct each:

- Move Cap'n Proto IPC over serial from Ingenics to UMAN in `content/career.json`. For "sub-millisecond serialization latency": what was measured, or should it be dropped/qualified?
- Remove the FARO `Retool → Expo` claim; it did not ship and the roadmap changed. Keep no version of it in public CV/work copy?
- Remove the FARO UX outcome framing; nothing was observed or measured. Drop the bullet from public CV/work copy entirely, or is there a simpler factual statement you want to write?
- Remove AWS certification from all public outputs (you said you got derailed/behind schedule)?
- FiveWest public-safe wording: may we say "payments and wallet systems", "automated crypto withdrawals", "dedicated outbox for durable webhook delivery" and "AI workflow" publicly? Are those built/in progress/being introduced?
- Default role titles unless you correct them: FiveWest — Software Engineer; FARO Africa — Full-Stack Software Engineer; Ingenics Digital GmbH — Embedded Software Engineer (Contract through ViVa Outsourcing); UMAN Technologies — Software Developer; North-West University — Junior Lecturer; DeviaTDD — Author and maintainer; Buildbard — Author; Divergent Tabletop — Founder. Any corrections?
- UMAN "led a small team using Agile practices": was that formal line management, technical coordination or ceremony ownership? Keep, rewrite or drop?
- Contact: use `contact@bisschoff.dev`; omit phone/WhatsApp or list it? Approve `Open to interesting projects.`? Confirm dropping "Available for Contract", "currently accepting new projects" and the 24-hour response promise.

### Q7. Notes and artifacts — later or now

Context: the two DeviaTDD notes stay as published. There are no preserved public artifacts/audits in the repo. Do you want a short contextual intro connecting DeviaTDD writing to current work (you would write it later)? Do you have public repos, screenshots, test output, commit links or verified diagrams for any selected work? Anything outside the repo you are willing to use privately as evidence?

### Q8. Contact page form wording and future writing

Context: the form's current labels/placeholders still use design-pass copy ("Tell me about your project", "What problem are you solving and what's your timeline?"). Do you want the form to invite roles, projects, technical questions and Buildbard questions equally? If you have your own wording, put it here; otherwise I will simplify the prompts with you in the next pass.
