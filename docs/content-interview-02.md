# Content interview — Batch 2: direction, facts and remaining evidence

Date: 19 December 2026
Working document — **not public copy**. No final prose here. Anything that looks like a candidate phrase is labelled scaffolding: reject or rewrite it freely.

## How to answer

Add Plannotator comments on the question lines. Rough answers are best. I will not quote your raw speech verbatim in public (you asked for that on Q2 in batch 1); this is for research and drafting together.

## What batch 1 established

- You want end-to-end feature ownership; you see yourself as a problem solver who enjoys optimising and adding systems/processes.
- You are stack-agnostic: you care about solving the problem and will learn the best tool for it.
- Your energising work is investigating, choosing a stack, and setting up projects and scaffolding others can build on. (The ADHD aside is noted privately and will not be published.)
- On AI: you want to write/review detailed specs, remain responsible for decisions, and use AI loops plus independent verification (different model/conversation) to produce proof you can check. Sandboxed/staging environments are useful; never production access.
- You mentioned **Buildbard**, **Deviate** and test/spec-driven verification loops. We need to clarify the public naming/relationship between these, DeviaTDD and Buildbard.
- You are open to full-time remote employment and contract/consulting work; ideal is working on your own projects. Based in Cape Town; hybrid only when there is a specific reason, not fixed office days. Not actively looking, but don't want to hide that you're open to opportunities. Site should invite job enquiries first, Buildbard enquiries second, plus technical questions.
- FiveWest: public-safe topics you named are introducing a dedicated AI workflow, building a dedicated outbox for durable webhook delivery, automated crypto withdrawals, and adding functionality. You said you can't say too much publicly.
- Public email: `contact@bisschoff.dev`. Phone: you don't answer calls but WhatsApp is possible. Availability wording: you feel more comfortable with something like "open to interesting projects" than "currently accepting new projects"; no decision on stating availability or response promises.

## Corrections you flagged in batch 1

These are not yet applied to `content/career.json` until you confirm the fix below:

1. **Cap'n Proto IPC over serial lines with sub-millisecond serialization latency** — you flagged this as **UMAN**, not Ingenics.
2. **Docker development container for the hardware environment** — you flagged this as **UMAN**, not Ingenics.
3. **Retool → Expo migration** — did not ship; roadmap changed. The "architected migration to reduce vendor licensing overhead" claim should be dropped or rephrased.
4. **FARO UX work** — no error-rate/task-time outcome was observed or measured. Claims about drops in errors or task time should go.

## Positioning help for your Q5 answer (scaffolding — not final copy)

You asked me to look at the job history and suggest how to describe your current role and ideal role. Here is my analysis, not copy to publish:

**What the history actually shows**

- **UMAN (2021–2022):** C++/Python IPC/RPC, Cap'n Proto, SOME/IP latency investigation, Python hardware mocks, Docker dev container for hardware environments, small-team leadership. This is your strongest evidence for systems investigation plus making testing/development practical.
- **Ingenics (2023–2024):** embedded C++/FreeRTOS event-driven state machines for industrial IoT, ESP32/ESP-IDF/BLE/FOTA, WBUS3 over I2C with unit tests and hardware mocks, Python tooling. Strong evidence for embedded systems engineering and protocol work.
- **FARO (2024–2025):** ERPNext/Python/JS/SQL, NFC/Expo e-paper application, reverse-engineering an undocumented e-ink format, AWS/Pulumi/Inngest/PayloadCMS, introducing a testing framework under constraints, questioning a "training gap" explanation. Evidence of breadth and ownership across hardware-adjacent and backend/web work.
- **FiveWest (2026–present):** payments and wallet systems; dedicated outbox for durable webhook delivery; automated crypto withdrawals; introducing a dedicated AI workflow. Current, active software engineering.
- **Independent/community (2025–present):** DeviaTDD, Buildbard, Divergent Tabletop community and collaborative community software. Strongest evidence for project initiation, scaffolding, developer tooling, verification discipline and designing systems/processes from scratch.

**Recurring thread:** you work across layers and like building the systems, scaffolding and proof that let a feature or team move reliably. Your strongest differentiation is not a tech-stack list or "AI engineer"; it is an engineer who can investigate a system, pick an approach, build the enabling pieces, and verify the result.

**Possible directions (scaffolding only — tell me which feels true or write your own):**

| Direction | Emphasises | Evidence it draws on | Trade-off / risk |
| --- | --- | --- | --- |
| A. Systems breadth across embedded, backend and developer tooling | Breadth across hardware-adjacent software, services and tooling | UMAN, Ingenics, FARO, DeviaTDD/Buildbard | Risk of sounding unfocused; best when paired with a specific focus sentence |
| B. Backend/platform ownership with a systems background | Current payments/wallet work, durable delivery, IPC/RPC, feature ownership end to end | FiveWest, UMAN, FARO | Public limits on current employer details; narrower than your embedded history |
| C. Builder of developer systems and verification tooling | Starting projects, scaffolding, specs and proof loops for AI-assisted engineering | DeviaTDD, Buildbard, UMAN mocks/CI, Divergent Tabletop | Buildbard is WIP; must not overstate; could narrow you to "AI engineer" if used alone |

My recommendation as a starting discussion point: use **Software engineer** as the plain public title, then a specific one-line descriptor that combines B (what you do now/next) with the systems-breadth evidence from A/C. "Systems engineer" is defensible from the history but may point people toward hardware/embedded only; "Hybrid" is confusing. Treat this as discussion, not approved wording.

**Ideal role (your words, rough):** work where you can own features/systems end to end, choose the right stack, and build the scaffolding, processes and verification around them — remote; open to employment or contract, and open to conversations about your own projects. Tell me what to keep, cut or say differently.

---

## Questions

### Q1. Which positioning direction fits you over the next 6–12 months?

Context: table above (A systems breadth, B backend/platform ownership with systems background, C builder of developer/verification systems). You said you could go into infrastructure or systems and feel a bit hybrid, but also that you want to be trusted with end-to-end feature ownership.

Prompts: Which direction is primary for the website/CV now? Which should be secondary or omitted? What would a "current role" description say in your own words? What would your "ideal role" description say? Does "Software engineer" as the plain public title feel right, and what descriptor would you be happy to defend? Should the site signal both employment and contract/consulting openness, and if so where?

### Q2. Confirm the role-title and date facts

Context — current `content/career.json` rows:

- **FiveWest** — Software Engineer, Aug 2026–Present, Cape Town.
- **FARO Africa** — Full-Stack Software Engineer, Aug 2024–Nov 2025, Cape Town. Legacy variants: "Embedded Systems & Integration Engineer", "Full-Stack ERPNext & Automation Engineer".
- **Ingenics Digital GmbH (through ViVa Outsourcing)** — Embedded Software Engineer, Mar 2023–May 2024, Remote, marked Contract. Legacy variants: "Firmware Engineer (Contract)", "Enterprise Infrastructure & Tooling Engineer".
- **UMAN Technologies** — Software Developer, Mar 2021–Dec 2022, Cape Town. One bullet says "led a small team using Agile practices".
- **North-West University** — Junior Lecturer, Feb 2020–Dec 2020, Potchefstroom.
- **Independent/community:** DeviaTDD (Author and maintainer, May 2026–Present, independent open source); Buildbard (Author, in development); Divergent Tabletop (Founder and Host, Jul 2025–Present, community leadership). Older sources also call Divergent Tabletop "Principal Systems Architect" and "Kintree".

Prompts: Correct any date, location, company, contract label or title. Which single public title should each multi-title role use? For UMAN, what exactly was your leadership/coordination role? For Divergent Tabletop, what is your public title? Should "Kintree", "Gremoire" and "Divergent Tabletop" naming be clarified (you wrote "kintree/gremoire" in relation to the community wiki CRDT)?

### Q3. Confirm the corrections and privacy boundaries from batch 1

Context: the corrections listed above; FiveWest public scope; phone/WhatsApp; AWS cert; availability.

Prompts: Confirm I should move Cap'n Proto IPC and the Docker dev container from Ingenics to UMAN in `content/career.json`. Confirm Retool→Expo should be dropped or how it should be described. Confirm FARO UX outcome claims should be dropped; is there any qualitative part of that work that is true and worth keeping (for example fewer-tap design changes made and adopted)? What exactly about FiveWest is safe to publish (outbox status: built/in progress; AI workflow: introducing/in progress; automated crypto withdrawals; "payments and wallet systems")? Should AWS certification be removed from every public output? Do you want your phone listed anywhere? If so, label it as WhatsApp only or something else? Do you want any public availability wording (for example "open to interesting projects") or none? Should the contact page drop its 24-hour response promise; what response expectation is true if any?

### Q4. UMAN SOME/IP investigation — give me the real story and measurement context

Context: current bullet: "Used perf and flamegraphs to trace latency in a C++ SOME/IP request loop to JSON serialization and verbose logging; disabling unnecessary logging via a config toggle reduced latency by approximately 80% on some request calls." Older page says "80% latency improvement" and mentions "without disrupting production traffic" / "customers couldn't use the software at all". You were sole owner of the IPC layer and participated in the team redesign to phase out JSON. At UMAN, you also built hardware mocks and the Docker dev container, and worked with Cap'n Proto.

Prompts: What was actually measured (request type/hardware/workload/before-after/tool)? Is ~80% on some calls accurate and what qualified it? Was the investigation in production or a reproduction/test environment? What can be said about "customers couldn't use the software"? What did you do versus what did the team decide on the JSON redesign? Do any perf outputs/flamegraphs/notes survive, and where—public or private? Anything confidential?

### Q5. Ingenics and UMAN technical claims — what can be defended or shown?

Context: with Cap'n Proto and Docker moved to UMAN, Ingenics claims are the C++/FreeRTOS FSM framework for industrial IoT ("customer built its customer-facing products on it"), ESP32/ESP-IDF/BLE/FOTA, WBUS3 over I2C with unit tests and hardware request mocks, Python serial/BLE tooling and mocks, config schema validation/pipelines, QP/QSPY active object. Other UMAN claims: Python SOME/IP hardware mocks in CI, "sole owner of IPC service layer", "led a small team using Agile practices." UMAN also has Cap'n Proto IPC over serial with "sub-millisecond serialization latency" and Docker dev container setup "hours to under an hour for remote teams."

Prompts: For each of those claims: keep, qualify, or drop? What was the actual measurement/observation for "sub-millisecond serialization latency" and "hours to under an hour"? Can you say more concrete things about the testing framework/testing work at FARO (what kind of tests, what the Frappe workaround did, any CI evidence)? Any artifacts you can share?

### Q6. Divergent Tabletop, Kintree/Gremoire and the CRDT work

Context: current CV says Divergent Tabletop is a neurodivergent-focused peer community, Founder and Host since Jul 2025, running event operations and a WhatsApp-based community platform. Tech claims include an Elixir/OTP + CRDT distributed real-time editing engine; Rust-backed y_ex CRDTs with "sub-50ms convergence latency across distributed editing sessions"; per-page BEAM supervision; PostgreSQL RLS; Ecto.Multi + Oban; Universal Design UX; low-context async playbooks. Older work page calls it "Kintree CRDT Architecture"; you wrote "community wiki crdt (kintree/gremoire) can be there". No benchmark or audit report is preserved in the repo.

Prompts: What is the accurate public description of the community and your role? What are Kintree and Gremoire, and which name should the work use now? Which software is actually built/deployed/used by the community, and what is its honest status? What was measured/observed for sub-50ms, if anything? What can be public versus private about community size/events/members? Is there a working public link or repo? What else should I know about this work so I can ask better follow-ups?

### Q7. Buildbard, Deviate, DeviaTDD and Buildbard — naming and public status

Context: in Q3 you mentioned "Buildbard, the software factory" and "Buildbard Deviate" applying test/spec-driven development with multiple loops verifying itself. In the repo, DeviaTDD is the MIT Python CLI (PyPI `deviatdd`, CLI `deviate`) with notes and `github.com/wernerbisschoff/deviatdd`; Buildbard is a separate WIP with design + runnable check example, no runner, and its repo explicitly says no hosted service/Buildbard migration. Live `/buildbard` uses these brand lines: "Engineering that remembers.", "Turn any repository into a self-improving software factory.", "Specify. Build. Verify. Learn."

Prompts: What is Buildbard, and how (if at all) should it be named publicly on your site or CV? Is it the same as/related to DeviaTDD or Buildbard, or separate? Confirm canonical public links/status for DeviaTDD (GitHub, PyPI, license, current description). For Buildbard: what is your accurate public status sentence, can we link its repo/demo or not yet, is there a public start date, and which of the three brand lines above are approved for use? What should the runnable example say/prove, and what should readers not infer? Should Buildbard appear in the CV/PDF now; if yes, how much? Any business/identity details for Buildbard you want public?

### Q8. Which work should lead the work page, and what evidence exists?

Context: `/work` has seven studies from `star-stories.yaml`: SOME/IP performance investigation, Docker development container, event-driven FSM framework, NFC e-ink label application, "Kintree CRDT Architecture", DeviaTDD, and Divergent Tabletop community website. A design proposal suggested two flagship studies with deeper writing; you replied: "community wiki crdt (kintree/gremoire) can be there, I'm not sure what else to be honest." No raw flamegraphs, benchmarks, test logs, screenshots or accessibility reports are in the repo.

Prompts: Which studies do you actually want on the work page now? Mark each current study **must include / nice to have / drop or archive** and say why. Which two (if any) should lead? For NFC e-ink: what is the accurate account of the app/reverse-engineering and its status? For the Divergent Tabletop community website: what was built and what accessibility work was actually done (any WCAG level/Lighthouse checks, or was that aspirational)? Do you have any public artifacts (repos, screenshots, test output, commit links, verified diagrams) we can use? If not, we will write from your accounts and state limits plainly.

### Q9. Writing, notes and other public material

Context: the two published DeviaTDD notes remain exactly as written. Wrappers on `/notes` are still design-pass wording. No approved contextual note links them to Buildbard. No public artifacts/audits are in the repo.

Prompts: Keep the two articles exactly as published (titles/dates/tags/bodies)? Do you want a short contextual note or intro connecting the DeviaTDD writing to your current work, and if yes what do you want readers to understand? (You will write/approve it later.) Are there any other published pieces, talks, repos, demos or links we should include? What artifacts exist outside the repo (rough notes, commits, test commands/output, screenshots, benchmark setups) that you're willing to use privately as evidence or publish? Which are confidential?

### Q10. Public contact, links and metadata

Context: `contact@bisschoff.dev`; phone `071 826 2066` in legacy sources; GitHub `wernerbisschoff`, LinkedIn `wbisschoff`, X `wbisschoffdev`; site `werner.bisschoff.dev`; current site title "Werner Bisschoff — Software Engineer". Legacy metadata and `llms.txt` still advertise "Available for Contract" and "24 hours".

Prompts: Confirm canonical links. Should phone or WhatsApp appear anywhere, and if so what label? Should the site state any availability (you said maybe "open to interesting projects" — write what you'd be comfortable with, or say omit)? What response expectation, if any, may contact copy state? Do you want a new site title/description after choosing the positioning direction, or should we keep "Software engineer" for now? Anything else about contact enquiries that matters?
