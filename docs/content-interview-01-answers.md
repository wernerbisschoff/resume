# Content interview — Batch 1 raw answers

Status: private working notes. **Not public copy. Do not publish or quote without Werner's approval.** Captured from Plannotator annotations on 19 December 2026. Speech-to-text disfluencies preserved where useful; interpret meaning with Werner when drafting.

## A. Identity and direction

### Q1. What should an engineering manager understand about you after the first screen?
> So the problems I want to be trusted with is, like I want to own a feature from front to end, yeah from front to back, from start to finish. I want some responsibility and ownership of a feature if possible. I don't know what kind of problems there could be that I want to deal with. I think I'm a good problem solver. Yeah I like I like tweaking things and optimizing things and. Adding systems and processes because I enjoy having systems and processes. What should someone be able to repeat about you to a colleague after 10 seconds? I don't know if that's something from my CV though, but ideally it's like, whoa, this guy has some cool ideas and is quick to learn. What do I want the site to not imply about me? That I'm a full on vibe coder or that I'm anti AI or that I'm lazy or unoriginal.

Working extraction:
- Wants end-to-end feature ownership and responsibility.
- Sees self as a good problem solver; enjoys optimising/tweaking and adding systems and processes.
- Ideal 10-second impression: "has cool ideas and is quick to learn" (not a formal CV claim).
- Must not imply: vibe coder, anti-AI, lazy, unoriginal.

### Q2. How do you describe your own work in plain language?
> Yes, this is a hard one. Like, all the work I do is different at each job. I don't want to just list off technologies. It doesn't feel, I don't, I don't really care about tech stacks. I care about solving problems, finding the best solution to a current problem, no matter what the stack is or. What I'm familiar with, I will familiarize myself with whatever is the best option. So, what do I actually do at work all day? Currently, there is a lot of supervision over AI, but yeah, it's writing invariants and looking over decisions, making sure that AI made right decisions or that I made the right decisions. I amplify, not amplify, I. I verify my own decisions with AI, and that sometimes picks a few things up. What kinds of systems have I built or investigated? Yeah, that's a wide variety. Yeah, I think that's that you can answer from my CV. I think I answered that already, like from embedded stuff, Linux embedded stuff, and now it's a payments and wallet system. I do struggle to explain my career to another engineer. Yeah, this question is making me feel a bit self-conscious. Don't quote this verbatim. Yeah, I feel like a bunch of the jobs do just feel like jobs I had. Which parts feel the most like me, though, is when I can go down the rabbit hole, figure out what the best solution is, find the best tech stack, find the things that I want to learn, set up a project, scaffolding. Get the scaffolding in place so maybe other engineers can build on top of it or yeah I think I do like starting things but that could just be my ADHD.

Working extraction:
- Stack-agnostic problem solver; cares about finding the best solution, not listing technologies; will learn whatever fits.
- Current day-to-day: supervising AI, writing invariants, reviewing decisions, verifying own decisions with AI.
- Systems span embedded/Linux embedded to current payments and wallet system.
- Most energised by investigating, choosing tools/stack, setting up projects and scaffolding others can build on; wondering whether liking starting things is personality/ADHD (personal aside — do not publish).
- Finds explaining his career to another engineer difficult; says "don't quote this verbatim".

### Q3. What do you want people to understand about how you use AI in engineering?
> So a lot of it is Buildbard, the software factory, to use the fancy words. So a lot of it goes into Buildbard Deviate and Buildbard that applies test and spec-driven development and has multiple loops going to verify itself. So what I mostly do is I, or rather I, what I ideally want to do is write detailed specs. Flesh it out with AI and then review that and then I can let the AI agent do the implementation part. So I I'm responsible for all the decisions. Yeah because like AI can make mistakes but that's why you use AI to not the same model not the same conversation but you can use AI to Deliver proof of verification and it can just loop until it has sufficient proof and that can show you and then you can, you can verify as a human. So using AI to gather data that the human can then confirm is probably the best way to use AI. Like AI is just an inference model and it's gonna go for the The answer that is the closest to as many things as possible, but never as close as possible to your current problem. So, always you will have a first draft, and you will almost always have to go through that first draft and nudge it in all the directions to have the sort of curve aligned with what you need. And I also feel like having the AI be able to verify its work, like even in a sandboxed environment, is super useful. Never give it production access, but if you can give it a hosted staging environment or something where it can actually test the feature end to end, then you can get more data from that, you can get more verification from that.

Working extraction:
- Mentions "Buildbard" as a "software factory"; "Buildbard Deviate" applying test/spec-driven development with multiple self-verifying loops. Needs clarification on naming/relationship to DeviaTDD/Buildbard and whether Buildbard is public-safe.
- Ideal workflow: detailed specs → flesh out with AI → review → AI agent implements; Werner responsible for decisions.
- AI can supply proof/verification via loops but human verifies; use separate model/conversation; AI as inference model gives a first draft that must be steered to the current problem.
- Sandboxed/staging environments for AI self-verification are useful; never production access.

### Q4. Which opportunities should the site point toward over the next 6–12 months?
> Yeah, I'm looking for employment or contract work. Maybe get more into consulting or freelance stuff. I'm also interested in interesting conversations, but it's more of, I guess I want to lean more into doing my own thing and not just working for a salary. Like I want to be able to work on projects that I want to. That's the ideal. That that's the main plan. But failing that, because that is a very hard thing to do, is I'm just looking for full-time employment. I don't think I work well in an office, so it has to be remote. So location isn't really relevant, but I am based in Cape Town, so I can consider some hybrid things. It just shouldn't be set days in the office. I need to go into the office for a specific reason. Yeah, I'm not sure if it should say anything about availability. I don't want to hide the fact that I might be open to opportunities, but I'm not also not like actively looking. Yeah, it should invite job inquiries. Yeah, technical questions also. Buildbard inquiries, yeah. I think mostly job first and then Buildbard second.

Working extraction:
- Open to employment, contract, possibly consulting/freelance; ideal is working on own projects; fallback full-time employment.
- Remote strongly preferred; based Cape Town; hybrid only for a specific reason, not fixed office days.
- Not actively looking; doesn't want to hide openness. Unsure whether to state availability. Site should invite job enquiries first, Buildbard second, plus technical questions.

### Q5. What public title/description should replace the current labels?
> I don't know. I am a software engineer. I don't know what the best thing to do is. I'm not sure which direction I want to go into really. So I can go into infrastructure or systems. So I do feel like I am a bit hybrid. Yeah, maybe you can look at my job history and see what would be a good description for my current role. And then also a good description for my ideal role where I, you know, start projects, work on. Systems and processes and things like that.

Working note: Werner asked for suggestions based on job history. Provide options as scaffolding, not final copy; he chooses/rewrites.

## B. Current status, facts and preferences

### Q6. FiveWest — what can be said publicly right now?
> I don't think I can tell too much publicly, to be honest. We can maybe expand a bit on what I'm doing. Like, yeah, I am introducing the dedicated AI workflow and building a dedicated outbox for durable webhook delivery. I'm also working on automated crypto withdrawals and, yeah, just adding more functionality.

Working extraction: public-safe scope appears to be introducing dedicated AI workflow, building dedicated outbox for durable webhook delivery, automated crypto withdrawals, adding functionality. Check if "payments and wallet system" from Q2 is public-safe.

### Q7. Availability, contact preference and response expectations
> Yeah, canonical public email can be the contact one. My phone, I don't answer my phone, but someone can WhatsApp me. Yeah, I'm not sure if I want to cite the state availability necessarily. Like it can say that I'm open to, I'm open to interesting projects.

Working extraction:
- Canonical email: `contact@bisschoff.dev`.
- Phone: doesn't answer calls; WhatsApp reachable. Need decision whether to show phone/WhatsApp.
- Availability: prefer "open to interesting projects" over "currently accepting new projects"; no decision on explicit availability statement. The 24-hour response promise and contract/freelance metadata are not approved.

### Q8. AWS certification — current status?
> I, I sort of got derailed, like, I haven't been working on the certification. So yeah, I'm very much behind schedule.

Working extraction: not actively pursuing / behind schedule. Default recommendation: remove from all public outputs unless Werner wants to keep studying; confirm.

## C. Evidence ledger and corrections

### Q13 annotation corrections
- "Developed Cap'n Proto IPC over serial lines with sub-millisecond serialization latency." → **This belongs to UMAN, not Ingenics.**
- "Docker development container replicating the hardware environment, including VLAN and networking; setup time reduced from hours to under an hour for remote teams." → **This belongs to UMAN, not Ingenics.**

### Q15 annotations
- Retool → Expo migration: **"No it didn't ship, roadmap changed."**
- FARO UX work: **"nothing observed or measured."**

### Q16 work studies
> community wiki crdt (kintree/gremoire) can be there, I'm not sure what else to be honest

Working note: uncertain about which studies to feature; asks whether CRDT community wiki (Kintree/Gremoire?) can be included. Needs follow-up.

## Unanswered in batch 1

Q9 (canonical roles/dates/titles), Q10 (education/skills/credentials), Q11 (metadata/links), Q12 (UMAN SOME/IP measurement details), Q14 (Divergent Tabletop), Q17 (Buildbard status/brand links), Q18 (DeviaTDD), Q19 (writing wrappers), Q20 (artifacts). Also some Q15 prompts (testing details, accessibility, tenure) and follow-ups on Q5/Q6/Q7/Q8.

## Immediate data corrections flagged (not yet edited in content/career.json)

1. Move Cap'n Proto IPC over serial and Docker development container facts to UMAN Technologies; remove from Ingenics Digital.
2. Remove or mark as not shipped the Retool → Expo "architected migration to reduce vendor licensing overhead" claim.
3. Remove/qualify FARO UX outcome claims about error rates/task time; keep only confirmed qualitative facts if Werner re-confirms them.
4. AWS credential stays hidden and should be proposed for removal from public outputs.
5. The current homepage "products/payments and wallet" wording needs confirmation before mentioning publicly.
