# Content interview — Batch 1: identity, status and evidence

Date: 19 December 2026
Working document — **not public copy**. Contains no approved prose and no draft website copy.

## How this works

You are the author of all public prose, claims and creative direction. I can ask questions, point at evidence, supply structure, flag weak or unsupported claims and edit lightly for clarity — I will not ghostwrite your voice or invent experience, metrics or opinions.

For each question below, add a Plannotator comment on the question line. Rough bullets, sentence fragments or a voice-note-style dump are better than polished copy. Do not worry about matching the current site wording. I will turn your raw answers into an evidence ledger (fact, source, uncertainty, missing proof), then we will work through the pages section by section. You will write or explicitly approve the final lines before anything is published.

If a question is not worth answering now, say "skip" or "not now". If something is confidential or shouldn't be public, say so explicitly.

## What is live right now (context)

The production design is live, but most public words are still provisional from the design pass or old source material. In particular:

- **Home `/`** still says: "Embedded systems to full-stack infrastructure." / "Spec-driven. Tested. Reliable." / "View My Work" / "Get in Touch". Metadata says "Available for contract and remote work". Homepage work card is still driven by the old `star-stories.yaml` "SOME/IP Performance Investigation". Hero "Currently" says FiveWest, Divergent Tabletop, DeviaTDD, Cambium in development. Contact band says "Ready to build something reliable?" and "Let's discuss how I can help strengthen your engineering foundations."
- **CV `/resume`** reads `content/career.json` + `content/views.json` (`website` view). Profile currently starts "Systems engineer with a background in embedded firmware, automotive networking, backend services and infrastructure…". PDFs come from the `professional` and `ats` views.
- **Work `/work`** is one page with seven studies mapped from `content/star-stories.yaml`: SOME/IP performance investigation, Docker development container, event-driven FSM framework, NFC e-ink label app, "Kintree CRDT Architecture", DeviaTDD, Divergent Tabletop community website. Old anchors remain.
- **Cambium `/cambium`** uses brand lines "The living engineering layer for your codebase.", "Turn a software request into a change you can verify in one command.", "Seed. Grow. Verify. Learn.", and states it is work in progress with a design and a runnable check example, no runner.
- **Contact `/contact`** says "Currently accepting new projects. I'll get back to you within 24 hours…". `website/src/config/contact.ts` says "Software Engineer — Available for Contract". Formspree + Turnstile are wired and working.
- **Two published notes** exist: "Why DeviaTDD's micro-loop is Red → Green → Judge/Train → Refactor" (9 July 2026) and "DeviaTDD's SDD layers: claims, ledgers, and merges" (15 July 2026). Both must stay published as written unless you explicitly decide otherwise.

Full context and current claims register: `docs/content-overhaul-audit.md`, `docs/resume-audit.md`, `docs/content-model.md`. Canonical structured facts: `content/career.json`; per-surface selections: `content/views.json`.

---

## A. Identity and direction

### Q1. What should an engineering manager understand about you after the first screen?

Context: the brief's working position is that you are an experienced systems engineer applying engineering discipline to AI-assisted software development, with a background across embedded firmware, automotive networking, performance profiling, backend systems and infrastructure. The live homepage currently says "Embedded systems to full-stack infrastructure." The approved CV view says "Systems engineer · firmware, backend systems & developer tooling". Your differentiator is not an "AI engineer" label.

Answer in rough bullets:
- What kind of problems do you want to be trusted with?
- What should someone be able to repeat about you to a colleague after ten seconds?
- What do you **not** want the site to imply about you?

### Q2. How do you describe your own work in plain language?

Context: the current sources name many technologies and domains, which makes the profile read as a list. I need your own description of the work you actually do and the thread connecting it, using your words rather than a title or slogan.

Raw prompts: What do you actually do at work all day? What kinds of systems have you built or investigated? When you explain your career to another engineer, what do you say? Which parts feel most like "you" and which are just jobs you had?

### Q3. What do you want people to understand about how you use AI in engineering?

Context: the live site mentions "test-driven development and agentic AI workflows as the default practice", DeviaTDD, and Cambium. The audit flags this as risk of sounding like a slogan unless you show a specific practice and judgement. You have said you do not want to be branded exclusively as an AI engineer.

Prompts: What do you actually do when you use an AI coding agent? What decisions stay with you? How has your embedded/automotive/infrastructure experience shaped what you trust or don't trust? What would you want a hiring manager or developer to ask you about?

### Q4. Which opportunities should the site point toward over the next 6–12 months?

Context: `website/src/config/contact.ts`, `llms.txt` and metadata currently advertise contract/freelance/remote availability. The site serves hiring managers, developers and people evaluating Cambium.

Prompts: Are you looking for employment, contract work, consulting, or just interesting conversations? Is location/remote/hybrid relevant? What should the site say (or deliberately not say) about availability? Should it invite job enquiries, technical questions, Cambium enquiries, or all three?

### Q5. What public title/description should replace the current labels?

Context: legacy sources have "Hybrid Systems & Platform Engineer", "Hybrid Edge/Systems Engineer", "Cloud Infrastructure Engineer / Platform Developer", and "Software Engineer — Available for Contract". The design used "Systems engineer · firmware, backend systems & developer tooling". The live home headline is "Embedded systems to full-stack infrastructure."

Prompts: What plain title do you use when introducing yourself professionally? Which existing labels should be retired? Is "Systems engineer" right, or do you prefer another phrase? What one-line description should metadata and the footer use, if any?

---

## B. Current status, facts and preferences

### Q6. FiveWest — what can be said publicly right now?

Context: `content/career.json` currently says Software Engineer, Aug 2026–Present, Cape Town: "Built a dedicated outbox for durable webhook delivery." and "Bringing a dedicated AI workflow for spec-and-test-driven development into the team." The audit flags that the second is in progress and that both statuses/confidentiality need confirmation.

Prompts: What is your exact title and start date? Has the outbox shipped or is it in progress? Is it something you built, contributed to, or lead? What is the accurate public status of the AI workflow work? Are there any confidentiality limits on naming systems, vendors or outcomes? What would you want a future manager to know about this role without overstating it?

### Q7. Availability, contact preference and response expectations

Context: live contact copy promises "within 24 hours" and "Currently accepting new projects"; metadata promises contract/remote work. The canonical public email used by the site is `contact@bisschoff.dev`; legacy sources also contain `werner@bisschoff.dev` and phone `071 826 2066`.

Prompts: Which email should be canonical? Should the phone or legacy email appear on the website or PDFs at all? Do you want the site to state availability? If yes, what is true and how specific should it be? Do you want to promise a response time? What kind of messages are welcome, and should the form or its fields change?

### Q8. AWS certification — current status?

Context: legacy sources say "AWS Certified Solutions Architect – Associate (In Progress — Target: 6 Weeks)". That wording is dated and was hidden from all public outputs. Nothing else in the repository confirms the current status.

Prompts: Are you certified now, still studying, or should this be removed from every public output? If it is current, what exact credential name and date may be shown?

### Q9. Canonical roles, dates and titles

Context: the current `content/career.json` entries are:

- **FiveWest** — Software Engineer, Aug 2026–Present, Cape Town.
- **FARO Africa** — Full-Stack Software Engineer, Aug 2024–Nov 2025, Cape Town. Legacy sources also use "Embedded Systems & Integration Engineer" and "Full-Stack ERPNext & Automation Engineer".
- **Ingenics Digital GmbH (through ViVa Outsourcing)** — Embedded Software Engineer, Mar 2023–May 2024, Remote, marked Contract. Legacy sources use "Firmware Engineer (Contract)" and "Enterprise Infrastructure & Tooling Engineer".
- **UMAN Technologies** — Software Developer, Mar 2021–Dec 2022, Cape Town. One bullet says "led a small team using Agile practices"; the audit asks whether that was formal leadership or coordination/ceremonies.
- **North-West University** — Junior Lecturer, Feb 2020–Dec 2020, Potchefstroom.
- **Independent/community:** DeviaTDD (Author and maintainer, May 2026–Present, independent open source); Cambium (Author, in development); Divergent Tabletop (Founder and Host, Jul 2025–Present, community leadership). Legacy sources also call Divergent Tabletop "Principal Systems Architect" and "Kintree" in older case-study material.

Prompts: Correct any date, location, company, role title or contract label. For each multi-title role, which single title should appear publicly, and should the other titles be dropped from public outputs? For UMAN, how should the leadership claim be worded accurately? For Divergent Tabletop, which title is accurate publicly, and should "Kintree" be retired everywhere in favor of "Divergent Tabletop"? Any other factual corrections in `content/career.json`?

### Q10. Education, skills and other credentials

Context: education is B.Eng. Computer and Electronic Engineering, North-West University, Potchefstroom, 2016–2020, with details about focus and projects. Current skill groups in `content/career.json` list languages (C, C++, Python, Elixir/OTP, SQL, Bash, JavaScript, React, Phoenix), embedded & protocols, systems & infrastructure, and engineering practice. No proficiency levels are shown. The old "Assembly" item was removed with the old YAML.

Prompts: Are there any honours, awards, thesis/project specifics or languages worth adding? Which skills listed are current enough that you would defend them in an interview, and what should be removed or added? Do you want to mention any credential other than the degree?

### Q11. Metadata, identity and public links

Context: site title is "Werner Bisschoff — Software Engineer"; metadata, `llms.txt`, structured data and config still contain stale availability and role wording. Links currently promoted: `werner.bisschoff.dev`, GitHub `wernerbisschoff`, LinkedIn `wbisschoff`, X `wbisschoffdev`, `contact@bisschoff.dev`.

Prompts: Confirm the canonical website, GitHub, LinkedIn and X links. Is there any other public profile or project link you want included (for example DeviaTDD PyPI/repo, Cambium repo/demo)? What short description would you like search/social previews to use? Is "Werner Bisschoff — Software Engineer" still right, or should it be a different title?

---

## C. Evidence ledger: claims, numbers and limits

Answer only what you know. For each item say whether it is **measured**, **observed**, **rough recollection**, or **not true / drop it**. If you have a surviving artefact (file, commit, issue, screenshot, log, test output, benchmark setup), name it or say where it lives. If you cannot support a detail, say so; I will help qualify or remove it rather than invent a replacement. Do not reveal confidential employer information.

### Q12. UMAN SOME/IP latency investigation

Context: the current bullet says: "Used perf and flamegraphs to trace latency in a C++ SOME/IP request loop to JSON serialization and verbose logging; disabling unnecessary logging via a config toggle reduced latency by approximately 80% on some request calls." The old work page says "80% latency improvement" and mentions "without disrupting production traffic" and "customers couldn't use the software at all"; the audit says the production/production-customer wording appears inferred and needs confirmation. The team also redesigned to phase out JSON after your investigation.

Prompts: What was actually measured (request type, workload, environment, before/after, tool)? Is "~80% on some request calls" accurate, and what were the conditions? Was this in production or a test/reproduction environment? Can you share any perf output/flamegraph/number, or is none preserved? What was your role versus the team's redesign work? Is "customers couldn't use the software at all" accurate and public-safe? What would you want an interviewer to ask about this work?

### Q13. Ingenics work — Cap'n Proto, Docker, WBUS3 and FSM

Context: current claims include:

- "Developed Cap'n Proto IPC over serial lines with sub-millisecond serialization latency." (audit asks whether this is serialization only or end-to-end, and what measurement context exists)
- Docker development container "replicating the hardware environment, including VLAN and networking; setup time reduced from hours to under an hour for remote teams." (no measurement basis recorded)
- WBUS3 on I2C with unit tests and hardware request mocks; FSM framework in C++/FreeRTOS for industrial IoT devices, where "the customer built its customer-facing products on it."
- Other bullets on ESP32/ESP-IDF/BLE/FOTA, Python tooling/mocks, config schema automation, QP active object.

Prompts: Which of these claims are precise, and which need qualification or removal? For sub-millisecond serialization and Docker timing: what exactly was measured/observed and how? Is there any artifact (benchmark, commit, test output, note) that can be linked? Can you say anything public about the customer/FSM usage, or only that the work was used? What is your role boundary on each piece (sole author, contributor, team)?

### Q14. Divergent Tabletop and community work

Context: `content/career.json` describes a neurodivergent-focused peer community, Founder and Host since Jul 2025, running event operations and a WhatsApp-based community platform. The tech bullets claim an Elixir/OTP + CRDT distributed real-time editing engine, Rust-backed y_ex CRDTs with "sub-50ms convergence latency across distributed editing sessions", BEAM supervision per page-editing session, PostgreSQL Row-Level Security, Ecto.Multi + Oban transactional workers, Universal Design/executive-functioning UX and asynchronous playbooks. The audit flags the sub-50ms figure as lacking a preserved benchmark, and asks what is actually deployed/used and what may be shared. Older material also calls this "Kintree".

Prompts: What is the accurate, public description of Divergent Tabletop (purpose, who it serves, what you run)? What is your public title there? Which software is actually built/deployed/used by the community, and can you describe its status honestly? For every technical/numeric claim above: keep, qualify, supply evidence/context, or drop? Can you link a public community page or repo, or should it remain unlinked? Any confidentiality or privacy limits?

### Q15. Other numeric/outcome claims in the current CV and case studies

Context: other claims flagged by the audit:

- "Architected the migration of internal Retool workflows to Expo/React Native to reduce vendor licensing overhead." Did it ship? Was licensing overhead actually reduced, and can you state that qualitatively?
- UX work at FARO: "Pushed back on a training-gap framing for warehouse errors; identified poor UX as the cause and drove fewer-tap changes the team adopted." Old stories mention error rates/task time dropping. What was observed vs measured?
- Testing at FARO: "Championed a testing framework despite no allocated time; worked around Frappe's non-reproducible suite and backfilled regression and integration tests that ran on GitHub CI for every PR." Any concrete details (test count, CI evidence, what the workaround did)?
- Divergent Tabletop website accessibility: old stories mention WCAG/Lighthouse; no audit report is in the repo. What did you actually test/verify, and against what standard, if you want to keep the claim?
- "5+ years of experience" appears in old cover letters/summaries. Do you want any tenure statement publicly?
- Any other numbers, percentages, timeframes or outcome claims you want to add, qualify or remove?

Prompts: For each bullet, say **keep (with these conditions)**, **qualify as…**, **drop**, or **I need to check**. Name any surviving artifact and where it lives.

### Q16. Which work studies should lead, and what evidence can be shown?

Context: `/work` currently shows seven studies from `content/star-stories.yaml` (SOME/IP, Docker dev container, FSM framework, NFC e-ink label app, Divergent Tabletop/Kintree CRDT, DeviaTDD, Divergent Tabletop website accessibility). A separate design proposal suggested two deeper flagship studies (SOME/IP likely first; second could be testing framework, NFC e-ink, or WBUS3). The repo currently has **no** raw flamegraphs, benchmark data, test logs, screenshots or accessibility reports; old anchors must be preserved or redirected.

Prompts: Which two studies should lead the work page and receive deeper writing? Which of the seven should stay as shorter entries, be merged, or be archived? What public artefacts can you actually share (code, repo links, diagrams you can verify, screenshots, test output, commit excerpts, a benchmark setup description)? Where are they? What is confidential? For NFC e-ink: what is the accurate public account of reverse-engineering the format and the app's status? What happened to the old "Kintree" anchor naming?

### Q17. Cambium — public status, links and approved brand wording

Context: Cambium is WIP in `/Users/werner/Projects/tools/cambium`; README says design and a runnable example only, no runner yet. The repo remote exists locally, but it is uncommitted/WIP and not confirmed as publicly linkable. The live `/cambium` page uses:

- "The living engineering layer for your codebase."
- "Turn a software request into a change you can verify in one command."
- "Seed. Grow. Verify. Learn."
- "Work in progress · by Werner Bisschoff" and a status block describing a design and runnable check example, no runner.

Prompts: What is the accurate public status sentence in your own words? May the site link to the Cambium repository, a demo or private contact route? Is there a start date that may be public? Which of the brand lines above are approved for use on your site as Cambium's brand copy, which should be rewritten, and which should be removed? How much should Cambium appear in the CV/PDFs while it is WIP? What does the runnable example prove, and what should readers not infer from it? Is there a public business identity/contact route yet?

### Q18. DeviaTDD — status, links and claims

Context: current CV describes an MIT-licensed Python CLI, PyPI package `deviatdd`, CLI `deviate`, separation of generation from verification, Judge isolated from Green, failed verification rolls Git back to the red commit, combining ATDD/TDD/test-driven agentic development, and published notes linking to `github.com/wernerbisschoff/deviatdd`. No user/adoption claim is currently made.

Prompts: Confirm the canonical repo and package/install links. Is "MIT-licensed" and the current description accurate? Any usage/adoption/status claims you want to include or explicitly avoid? Any other project link or artefact worth showing?

### Q19. Writing and published notes

Context: two notes are published and preserved with original titles, dates, authorship and links. The notes index and wrappers currently use design-pass wording; there is no approved contextual note linking them to Cambium. The audit recommends not writing new articles during the first release.

Prompts: Confirm the two notes should remain exactly as published (titles/dates/tags/bodies). Do you want any new wrapper/intro wording or an explicit DeviaTDD → Cambium context note? If yes, you will write that later in your own words; tell me whether you want it and roughly what you want readers to understand. Are there any other published pieces or links not currently in the repo?

### Q20. Evidence and artefacts you can provide

Context: the repository contains only structured source data, the two articles, code, and the live site. The audit found no raw performance charts, benchmark setup, test logs, screenshots or audit reports.

Prompts: What existing artefacts (even rough notes, commit IDs, test commands/output, screenshots, diagrams, benchmark setup descriptions) are you willing to make public or use privately as drafting evidence? Where are they? Which should we link from the site, and which are private/confidential? Is there any old work you are particularly keen for people to see that is currently missing from the site?

---

## What happens next

1. I read your annotations and record raw answers separately without editing your meaning.
2. I turn them into an evidence ledger and flag gaps or conflicts; questions that are still unclear come back in a smaller follow-up batch.
3. We draft section by section: you write or rewrite the prose, I provide structure, prompts, context links and light editing; anything I suggest as scaffolding is labelled and requires your explicit approval.
4. Only then do we update the website copy and regenerate the CV PDFs. The two published notes stay untouched unless you decide otherwise.
