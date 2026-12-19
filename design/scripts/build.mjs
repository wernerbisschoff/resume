import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const load = (rel) => {
  const file = path.join(ROOT, rel);
  let raw;
  try {
    raw = readFileSync(file, "utf8");
  } catch (error) {
    throw new Error(`Cannot read content file ${rel}: ${error.message}`);
  }
  try {
    return JSON.parse(raw);
  } catch (error) {
    throw new Error(`Invalid JSON in ${rel}: ${error.message}`);
  }
};
const career = load("content/career.json");
const views = load("content/views.json");
const studies = load("content/studies.json");

const P = career.person;
const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const write = (rel, html) => {
  const target = path.join(ROOT, rel);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, html);
};

const links = {
  github: `https://github.com/${P.github}`,
  linkedin: `https://www.linkedin.com/in/${P.linkedin}`,
  deviatdd: "https://github.com/wernerbisschoff/deviatdd"
};

const NAV = [
  { id: "work", href: "work/", label: "Work" },
  { id: "notes", href: "notes/", label: "Notes" },
  { id: "cambium", href: "cambium/", label: "Cambium" },
  { id: "cv", href: "cv/", label: "CV" },
  { id: "contact", href: "contact/", label: "Contact" }
];

function siteHeader({ root = "", active = "" } = {}) {
  const items = NAV.map(({ id, href, label }) => {
    const current = active === id ? ' aria-current="page"' : "";
    return `<li><a href="${root}${href}"${current}>${label}</a></li>`;
  }).join("");
  return `<header class="site-header">
  <div class="wrap site-header__inner">
    <a class="site-name" href="${root}index.html">${esc(P.name)}</a>
    <nav class="site-nav" aria-label="Primary">
      <ul>${items}</ul>
    </nav>
  </div>
</header>`;
}

function siteFooter({ root = "" } = {}) {
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="site-footer__top">
      <div>
        <p class="site-footer__name">${esc(P.name)}</p>
        <p class="site-footer__role">Systems engineer · Cape Town, South Africa</p>
      </div>
      <ul class="footer-links" aria-label="Elsewhere">
        <li><a href="${links.github}">GitHub</a></li>
        <li><a href="${links.linkedin}">LinkedIn</a></li>
        <li><a href="${root}cv/">CV</a></li>
        <li><a href="mailto:${P.email_public}">Email</a></li>
      </ul>
    </div>
    <div class="site-footer__bottom">
      <p>© ${new Date().getFullYear()} ${esc(P.name)}</p>
      <span class="prototype-chip">Design prototype — not production</span>
    </div>
  </div>
</footer>`;
}

function page({ title, description, root = "", active = "", bodyClass = "", content }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="icon" href="${root}assets/img/pixel-profile.png">
  <link rel="stylesheet" href="${root}assets/styles.css">
  <script src="${root}assets/scripts.js" defer></script>
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ""}>
  <a class="skip-link" href="#main">Skip to main content</a>
  ${siteHeader({ root, active })}
  <main id="main">
${content}
  </main>
  ${siteFooter({ root })}
</body>
</html>
`;
}

/* ==========================================================================
   Home
   ========================================================================== */
const someip = studies["someip-latency"];
const noteExcerpts = {
  "deviatdd-micro-tdd-loop":
    "The micro-loop is four phases — Red, Green, Judge/Train, Refactor — each exists because the model has a documented failure mode the phase prevents.",
  "deviatdd-sdd-layers-intro":
    "DeviaTDD keeps Product, Macro, and Meso work legible by turning an issue claim into a branch, recording transitions in append-only JSONL, and merging those records as a union."
};

const writingRows = (root) =>
  career.writing
    .map((note) => {
      const href = `${root}notes/${note.id}.html`;
      return `<article class="note-row">
  <div class="note-row__meta"><span class="eyebrow">Note</span><time datetime="${note.date}">${esc(note.date_label)}</time></div>
  <div class="note-row__body">
    <h3><a href="${href}">${esc(note.title)}</a></h3>
    <p>${esc(noteExcerpts[note.id] || "")}</p>
  </div>
  <span class="row-arrow" aria-hidden="true">→</span>
</article>`;
    })
    .join("\n");

function homePage() {
  const content = `
  <div class="page-cover home-cover">
  <section class="wrap home-hero" aria-labelledby="home-title">
    <div class="home-hero__intro">
      <h1 id="home-title">How do I know a change is safe?</h1>
      <div class="home-hero__copy">
        <p class="lead">My background is in embedded firmware, automotive networking, backend systems and infrastructure. That work taught me to ask for evidence before trusting a change.</p>
        <p>I'm now applying that discipline to AI-assisted software development: clear intent, checks kept separate from the agent that wrote the code, and human decisions with enough context to be useful.</p>
      </div>
      <div class="btn-row home-hero__actions">
        <a class="btn btn--primary" href="#work">Read the investigations <span aria-hidden="true">↓</span></a>
        <a class="text-link" href="mailto:${P.email_public}">${P.email_public}</a>
      </div>
    </div>
    <aside class="home-hero__now" aria-labelledby="now-title">
      <p class="eyebrow" id="now-title">Currently</p>
      <ul>
        <li>Software engineer at <strong>FiveWest</strong>, working on backend delivery.</li>
        <li>Building <a href="cambium/">Cambium</a> and author of <a href="${links.deviatdd}">DeviaTDD</a>.</li>
        <li>Founded <a href="work/#study-crdt-editing">Divergent Tabletop</a>, a neurodivergent-focused peer community.</li>
      </ul>
      <p class="home-hero__now-note">Cambium is in development: the current repository contains a design and a runnable check example, not a runner yet.</p>
    </aside>
  </section>
  </div>

  <section class="wrap section" id="work" aria-labelledby="work-title">
    <div class="section-head">
      <div class="section-head__title">
        <span class="section-head__index" aria-hidden="true">01</span>
        <div>
          <p class="eyebrow">Selected work</p>
          <h2 id="work-title">Investigations and field notes</h2>
        </div>
      </div>
      <a class="text-link" href="work/">All work <span aria-hidden="true">→</span></a>
    </div>
    <div class="home-work-grid">
      <article class="home-work-feature">
        <p class="eyebrow">Investigation 01 · UMAN Technologies</p>
        <h3><a href="work/${someip.id}.html">${esc(someip.title)}</a></h3>
        <p class="home-work-feature__dek">${esc(someip.dek)}</p>
        <div class="attribution attribution--compact" role="note" aria-label="Ownership boundary">
          <p><strong>Ownership boundary</strong></p>
          <dl>
            <div><dt>My change</dt><dd>Disabled verbose logging behind a configuration toggle.</dd></div>
            <div><dt>Team change</dt><dd>Architecture redesign to phase out JSON serialization.</dd></div>
          </dl>
        </div>
        <a class="text-link" href="work/${someip.id}.html">Read the investigation <span aria-hidden="true">→</span></a>
      </article>

      <aside class="cambium-panel theme-cambium-dark" aria-labelledby="cambium-home-title">
        <p class="eyebrow">In development</p>
        <img class="cambium-panel__logo" src="assets/logos/cambium-horizontal-dark.svg" alt="Cambium" width="214" height="46">
        <p class="cambium-panel__tagline">Seed. Grow. Verify. Learn.</p>
        <h3 id="cambium-home-title">An engineering framework for AI-assisted development.</h3>
        <p>Cambium turns a software request into a change you can verify in one command — and keeps a human in charge of the decision.</p>
        <p class="cambium-panel__status">Current state: design and a runnable check example. No runner yet.</p>
        <a class="cambium-link" href="cambium/">Explore Cambium <span aria-hidden="true">→</span></a>
      </aside>
    </div>
  </section>

  <div class="home-notes-band">
  <section class="wrap home-notes" aria-labelledby="notes-title">
    <div class="section-head">
      <div class="section-head__title">
        <span class="section-head__index" aria-hidden="true">02</span>
        <div>
          <p class="eyebrow">Notes</p>
          <h2 id="notes-title">Writing from the build</h2>
        </div>
      </div>
      <a class="text-link" href="notes/">All notes <span aria-hidden="true">→</span></a>
    </div>
    <div class="note-list">
      ${writingRows("")}
    </div>
  </section>
  </div>

  <div class="home-contact-band">
  <section class="wrap home-contact" aria-labelledby="contact-title">
    <div class="home-contact__copy">
      <p class="eyebrow"><span class="home-contact__num" aria-hidden="true">03</span> Contact</p>
      <h2 id="contact-title">Get in touch.</h2>
      <p>Email works best for engineering roles, technical questions and Cambium conversations. I'm based in Cape Town.</p>
    </div>
    <div class="btn-row home-contact__actions">
      <a class="btn btn--primary" href="mailto:${P.email_public}">${P.email_public}</a>
      <a class="btn" href="contact/">Contact form</a>
      <a class="text-link" href="cv/">View CV</a>
    </div>
  </section>
  </div>
  `;
  return page({
    bodyClass: "home-page",
    title: `${P.name} — Systems engineer`,
    description:
      "Systems engineer across embedded firmware, automotive networking, backend systems and developer tooling. Investigations, notes and Cambium.",
    active: "",
    content
  });
}
write("index.html", homePage());

/* ==========================================================================
   Work index
   ========================================================================== */
function workIndexPage() {
  const rows = Object.values(studies)
    .map((s) => {
      return `<article class="study-row" id="study-${s.id}">
  <div class="study-row__meta">
    <span class="eyebrow">${esc(s.kind)} ${esc(s.number)}</span>
    <p class="study-row__org">${esc(s.org)}</p>
  </div>
  <div class="study-row__body">
    <h2><a href="${s.id}.html">${esc(s.title)}</a></h2>
    <p>${esc(s.dek)}</p>
  </div>
  <span class="row-arrow" aria-hidden="true">→</span>
</article>`;
    })
    .join("\n");
  const content = `
  <div class="page-cover">
    <header class="wrap page-intro">
      <h1>Investigations and field notes</h1>
      <p class="lead">One long investigation and four shorter field notes from embedded, backend and community software work. Each states what I changed, what the record supports, and what remains uncertain.</p>
    </header>
  </div>
  <section class="wrap section-tight" aria-labelledby="how-to-read">
    <div class="plain-note">
      <p class="eyebrow" id="how-to-read">How to read these</p>
      <p>Every study separates my contribution from team work, names the evidence that exists, and says what is missing. No reconstructed flame graphs or invented metrics.</p>
    </div>
    <div class="study-list">
      ${rows}
    </div>
  </section>
  `;
  return page({
    title: `Work — ${P.name}`,
    description: "Engineering investigations and field notes by Werner Bisschoff.",
    root: "../",
    active: "work",
    content
  });
}
write("work/index.html", workIndexPage());

/* ==========================================================================
   Study pages
   ========================================================================== */
const diagramSomeip = `
<figure class="diagram" aria-labelledby="diagram-caption">
  <div class="diagram__head">
    <p class="eyebrow">Explanatory diagram</p>
    <h3 id="diagram-caption">Finding inside the request-handling loop</h3>
    <p>Labelled from the investigation account. It is not a reconstructed profile or flame graph.</p>
  </div>
  <ol class="diagram__flow">
    <li class="diagram__node">
      <span class="diagram__step">Request</span>
      <strong>SOME/IP request</strong>
      <span>Arrives in the C++ library</span>
    </li>
    <li class="diagram__node diagram__node--active">
      <span class="diagram__step">Active change I owned</span>
      <strong>Verbose logging</strong>
      <span>Disabled through a configuration toggle</span>
    </li>
    <li class="diagram__node diagram__node--active">
      <span class="diagram__step">Structural change · team redesign</span>
      <strong>JSON serialization</strong>
      <span>Phase out JSON from dynamic payload creation</span>
    </li>
    <li class="diagram__node">
      <span class="diagram__step">Observed result</span>
      <strong>Request latency</strong>
      <span>≈80% lower on some calls after the toggle</span>
    </li>
  </ol>
  <ul class="diagram__legend" aria-label="Diagram legend">
    <li><span class="legend-swatch legend-swatch--active"></span>Brass labels the active changes in the hot loop.</li>
    <li><span class="legend-swatch"></span>Petrol/paper nodes are unchanged context and the observed result.</li>
  </ul>
  <figcaption>Arrows show the order described in the study. Measurement conditions are not preserved.</figcaption>
</figure>`;

function renderSections(study) {
  return study.sections
    .map((section) => {
      const paras = section.paragraphs.map((p) => `<p>${p}</p>`).join("\n");
      const note = section.note ? `<p class="evidence-note">${esc(section.note)}</p>` : "";
      let attribution = "";
      if (section.attribution) {
        attribution = `<div class="attribution">
  ${section.attribution
    .map(
      (a) => `<div class="attribution__item">
    <p class="eyebrow">${esc(a.label)}</p>
    <h3>${esc(a.title)}</h3>
    <p>${esc(a.body)}</p>
    <p class="attribution__tag">${esc(a.tag)}</p>
  </div>`
    )
    .join("\n")}
</div>`;
      }
      const diagram = study.id === "someip-latency" && section.id === "investigation" ? diagramSomeip : "";
      return `<section class="prose" id="${section.id}" aria-labelledby="${section.id}-heading">
  <h2 id="${section.id}-heading">${esc(section.heading)}</h2>
  ${paras}
  ${note}
  ${attribution}
</section>
${diagram}`;
    })
    .join("\n");
}

function studyPage(study) {
  const toc = study.sections
    .map((s) => `<li><a href="#${s.id}">${esc(s.heading)}</a></li>`)
    .join("");
  const metaRows = study.meta
    .map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`)
    .join("");
  const limits = study.limits.items.map((item) => `<li>${esc(item)}</li>`).join("");
  const nextStudy = studies[study.next];
  const content = `
  <article class="study">
    <div class="page-cover">
      <header class="wrap study-header">
        <p class="study-crumbs"><a href="index.html">Work</a> <span aria-hidden="true">/</span> ${esc(study.kind)} ${esc(study.number)}</p>
        <h1>${esc(study.title)}</h1>
        <p class="lead">${esc(study.dek)}</p>
        <dl class="meta-list">${metaRows}</dl>
      </header>
    </div>
    <div class="wrap study-layout">
      <div class="study-main">
        ${renderSections(study)}
        <section class="limits-box" aria-labelledby="limits-heading">
          <p class="eyebrow">Evidence limits</p>
          <h2 id="limits-heading">${esc(study.limits.title)}</h2>
          <ul>${limits}</ul>
        </section>
        <nav class="study-next" aria-label="Next study">
          <p class="eyebrow">Next study</p>
          <a href="${nextStudy.id}.html">${esc(nextStudy.title)} <span aria-hidden="true">→</span></a>
          <p>${esc(nextStudy.kind)} ${esc(nextStudy.number)} · ${esc(nextStudy.org)}</p>
        </nav>
      </div>
      <aside class="study-aside">
        <nav class="aside-block" aria-label="On this page">
          <p class="eyebrow">On this page</p>
          <ol class="toc">${toc}</ol>
        </nav>
        <div class="aside-block">
          <p class="eyebrow">Evidence basis</p>
          <p>First-person account from existing career sources. No external artefacts are attached to this prototype.</p>
        </div>
        <div class="aside-block">
          <p class="eyebrow">Attribution</p>
          <p>${study.id === "divergent-tabletop" || study.id === "crdt-editing"
            ? "Community leadership software. Not an employer product or a commercial SaaS claim."
            : "My contribution is described alongside team work where the sources do not separate them."}</p>
        </div>
        <p><a class="text-link" href="index.html"><span aria-hidden="true">←</span> All work</a></p>
      </aside>
    </div>
  </article>
  `;
  return page({
    title: `${study.title} — ${P.name}`,
    description: study.dek,
    root: "../",
    active: "work",
    content
  });
}
for (const study of Object.values(studies)) {
  write(`work/${study.id}.html`, studyPage(study));
}

/* ==========================================================================
   Notes
   ========================================================================== */
const noteMeta = {
  "deviatdd-micro-tdd-loop": {
    slug: "deviatdd-micro-tdd-loop",
    title: "Why DeviaTDD's micro-loop is Red → Green → Judge/Train → Refactor",
    date: "2026-07-09",
    dateLabel: "9 July 2026",
    tags: ["deviatdd", "tdd", "agent-orchestration", "state-machines"],
    next: "deviatdd-sdd-layers-intro"
  },
  "deviatdd-sdd-layers-intro": {
    slug: "deviatdd-sdd-layers-intro",
    title: "DeviaTDD's SDD layers: claims, ledgers, and merges",
    date: "2026-07-15",
    dateLabel: "15 July 2026",
    tags: ["deviatdd", "spec-driven-development", "agent-orchestration", "git"],
    next: null
  }
};

function notesIndexPage() {
  const rows = career.writing
    .map((note) => {
      const meta = noteMeta[note.id];
      return `<article class="note-row note-row--tags">
  <div class="note-row__meta"><span class="eyebrow">${esc(meta.tags[0])}</span><time datetime="${note.date}">${esc(note.date_label)}</time></div>
  <div class="note-row__body">
    <h2><a href="${note.id}.html">${esc(note.title)}</a></h2>
    <p>${esc(noteExcerpts[note.id])}</p>
    <p class="tag-list">${meta.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</p>
  </div>
  <span class="row-arrow" aria-hidden="true">→</span>
</article>`;
    })
    .join("\n");
  const content = `
  <div class="page-cover">
    <header class="wrap page-intro">
      <h1>Notes on DeviaTDD and agent workflows</h1>
      <p class="lead">Two notes on DeviaTDD's internals: the four-phase micro-loop, and the SDD layers that track claims, ledgers and merges. Both articles are preserved as originally published.</p>
    </header>
  </div>
  <section class="wrap section-tight" aria-label="Context and notes">
    <div class="plain-note plain-note--context">
      <p class="eyebrow">Context · DeviaTDD → Cambium</p>
      <p>DeviaTDD is the direct predecessor to <a href="../cambium/">Cambium</a>. Cambium is in development; its current repository contains a design and a runnable check example, not a working runner. Original articles and authorship are unchanged.</p>
    </div>
    <div class="note-list note-list--full">
      ${rows}
    </div>
  </section>
  `;
  return page({
    title: `Notes — ${P.name}`,
    description: "Published notes on DeviaTDD, agent loops and spec-driven development.",
    root: "../",
    active: "notes",
    content
  });
}
write("notes/index.html", notesIndexPage());

function notePage(meta) {
  const fragment = readFileSync(path.join(ROOT, "assets/notes-fragments", `${meta.slug}.html`), "utf8");
  const next = meta.next ? noteMeta[meta.next] : null;
  const nextMarkup = next
    ? `<nav class="note-next" aria-label="Next note">
    <p class="eyebrow">Next note</p>
    <a href="${next.slug}.html">${esc(next.title)} <span aria-hidden="true">→</span></a>
  </nav>`
    : `<nav class="note-next" aria-label="All notes">
    <p class="eyebrow">More</p>
    <a href="index.html">All notes <span aria-hidden="true">→</span></a>
  </nav>`;
  const content = `
  <article class="note-article">
    <div class="page-cover">
      <header class="wrap note-header">
        <p class="study-crumbs"><a href="index.html">Notes</a> <span aria-hidden="true">/</span> DeviaTDD</p>
        <h1>${esc(meta.title)}</h1>
        <p class="meta-inline">By <strong>Werner Bisschoff</strong> <span aria-hidden="true">·</span> <time datetime="${meta.date}">${esc(meta.dateLabel)}</time></p>
      </header>
    </div>
    <div class="wrap note-layout">
      <aside class="note-rail">
        <div class="aside-block">
          <p class="eyebrow">Published</p>
          <p><time datetime="${meta.date}">${esc(meta.dateLabel)}</time></p>
        </div>
        <div class="aside-block">
          <p class="eyebrow">Author</p>
          <p>Werner Bisschoff is a systems engineer in Cape Town and the author of DeviaTDD.</p>
        </div>
        <div class="aside-block">
          <p class="eyebrow">Filed under</p>
          <ul class="tag-list">${meta.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        </div>
        <div class="aside-context">
          <p class="eyebrow">Context added in redesign</p>
          <p>Published while building DeviaTDD, the direct predecessor to Cambium. The article is preserved as originally published. <a href="../cambium/">About Cambium</a></p>
        </div>
      </aside>
      <div class="note-body">
        ${fragment}
        ${nextMarkup}
      </div>
    </div>
  </article>
  `;
  return page({
    title: `${meta.title} — ${P.name}`,
    description: noteExcerpts[meta.slug],
    root: "../",
    active: "notes",
    content
  });
}
for (const meta of Object.values(noteMeta)) write(`notes/${meta.slug}.html`, notePage(meta));

/* ==========================================================================
   Cambium page (scoped Cambium theme)
   ========================================================================== */
function cambiumPage() {
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Cambium — An engineering framework for AI-assisted development</title>
  <meta name="description" content="Cambium turns a software request into a change you can verify in one command. In development; currently a design and a runnable check example.">
  <link rel="icon" href="../assets/logos/cambium-favicon.svg">
  <link rel="stylesheet" href="../assets/styles.css">
  <script src="../assets/scripts.js" defer></script>
</head>
<body class="cambium-page theme-cambium" data-theme="light">
  <a class="skip-link" href="#main">Skip to main content</a>
  <header class="wrap cambium-header">
    <a class="cambium-back" href="../index.html"><span aria-hidden="true">←</span> Werner Bisschoff</a>
    <a class="cambium-header__logo" href="#main" aria-label="Cambium home, this page">
      <img src="../assets/logos/cambium-horizontal-light.svg" alt="" width="180" height="39">
    </a>
    <p class="cambium-header__return"><a href="../work/">Werner's work</a> <span aria-hidden="true">·</span> <a href="../notes/">Notes</a></p>
  </header>

  <main id="main">
    <section class="wrap cambium-hero" aria-labelledby="cambium-title">
      <div class="cambium-hero__copy">
        <p class="eyebrow">In development · by Werner Bisschoff</p>
        <h1 id="cambium-title">The living engineering layer for your codebase.</h1>
        <p class="lead">Cambium turns a software request into a change you can verify in one command — and keeps a human in charge of the decision.</p>
        <p class="cambium-honesty">Cambium is a design and a runnable check example today. There is no runner yet; this page shows the intended loop using a labelled illustrative example, not a shipped product or an adoption claim.</p>
        <div class="btn-row">
          <a class="cb-btn" href="#loop">Walk through the loop <span aria-hidden="true">↓</span></a>
          <a class="cb-link" href="#decision">See the human decision</a>
        </div>
      </div>
      <aside class="cambium-hero__card" aria-label="Cambium at a glance">
        <svg class="cambium-hero__symbol" viewBox="0 0 72 72" width="88" height="88" aria-hidden="true" focusable="false"><g transform="translate(4 4)"><g fill="currentColor"><path d="M0 0H29V17L9 37V64H0Z"></path><path d="M36 0H48V24.5L28 44.5V64H16V39.5L36 19.5Z"></path><path transform="rotate(180 32 32)" d="M0 0H29V17L9 37V64H0Z"></path></g></g></svg>
        <p class="cambium-tagline">Seed. Grow. Verify. Learn.</p>
        <dl class="cambium-facts">
          <div><dt>Status</dt><dd>In development</dd></div>
          <div><dt>Present today</dt><dd>Design + runnable check example</dd></div>
          <div><dt>Not yet present</dt><dd>Runner, hosted service</dd></div>
          <div><dt>Scope of design</dt><dd>One operator · one local Git project · one issue at a time</dd></div>
        </dl>
      </aside>
    </section>

    <section class="wrap cambium-section" aria-labelledby="check-title">
      <div class="cambium-section__head">
        <p class="eyebrow">What you can run now</p>
        <h2 id="check-title">One real check, two outcomes</h2>
        <p>The existing example deliberately breaks an implementation and confirms the target project's test catches the break. Labels below mark command versus sample output, which is selectable.</p>
      </div>
      <div class="check-example">
        <div class="check-example__col">
          <p class="check-label">Command · run from the Cambium repository</p>
          <pre><code>python3 -B examples/check.py</code></pre>
          <p class="check-note">Or: <code>mise run verify</code></p>
        </div>
        <div class="check-example__col">
          <p class="check-label">Sample output · first check passes</p>
          <pre><code>unit * count: 1 test, exit 0, OK</code></pre>
          <p class="check-label">Sample output · after the deliberate break</p>
          <pre><code>unit * (count or 1): 1 test, exit 1, AssertionError: 7 != 0</code></pre>
        </div>
      </div>
      <p class="check-limit">This demonstrates a target project's check, not Cambium's own verification. A claim, a zero exit code or a screenshot would not be proof on their own; the runner and proof-binding rules are still design work.</p>
    </section>

    <section class="wrap cambium-section cambium-loop" id="loop" aria-labelledby="loop-title">
      <div class="cambium-section__head">
        <p class="eyebrow">Illustrative example · not observed</p>
        <h2 id="loop-title">One repository change, four stages</h2>
        <p>Follow a single change through Seed, Grow, Verify and Learn. This is a labelled illustration of the intended loop, not a transcript from a working runner.</p>
      </div>
      <div class="loop-tabs" role="tablist" aria-label="Cambium loop stages" data-tablist="loop">
        <button role="tab" id="tab-seed" aria-controls="panel-seed" aria-selected="true" tabindex="0"><span>01</span> Seed</button>
        <button role="tab" id="tab-grow" aria-controls="panel-grow" aria-selected="false" tabindex="-1"><span>02</span> Grow</button>
        <button role="tab" id="tab-verify" aria-controls="panel-verify" aria-selected="false" tabindex="-1"><span>03</span> Verify</button>
        <button role="tab" id="tab-learn" aria-controls="panel-learn" aria-selected="false" tabindex="-1"><span>04</span> Learn</button>
      </div>
      <div class="loop-panels">
        <section role="tabpanel" id="panel-seed" aria-labelledby="tab-seed" tabindex="0">
          <div class="loop-panel-grid">
            <div>
              <p class="eyebrow">Seed · intent before code</p>
              <h3>Agree what change is wanted — and how it will be checked.</h3>
              <p>A short issue states the expected behaviour and the evidence that would show it. The specification becomes the reference against which later revisions are judged; amending it requires the owner's consent.</p>
            </div>
            <div class="loop-evidence">
              <p class="eyebrow">What a human decides</p>
              <p>Whether the intent and the check are the right ones before an implementer starts.</p>
              <p class="eyebrow">How the change is checked</p>
              <p>The check is frozen before the RED step, so an implementer cannot weaken the test to pass it.</p>
            </div>
          </div>
        </section>
        <section role="tabpanel" id="panel-grow" aria-labelledby="tab-grow" tabindex="0" hidden>
          <div class="loop-panel-grid">
            <div>
              <p class="eyebrow">Grow · creation runs separately</p>
              <h3>One implementer works in a bounded write scope.</h3>
              <p>The implementer writes the failing test and observes it fail, makes it pass, then refactors. The failing test is frozen once observed, and a fresh read-only Judge reads the intent and the diff after GREEN — separate from the author of the change.</p>
            </div>
            <div class="loop-evidence">
              <p class="eyebrow">What a human decides</p>
              <p>No merge decision happens in this stage. The runner enforces the write scope from observed changes, not promises.</p>
              <p class="eyebrow">How the change is checked</p>
              <p>A change must show an observed failing test before a passing one; skipped, empty or exit-zero-without-selection runs do not count as proof.</p>
            </div>
          </div>
        </section>
        <section role="tabpanel" id="panel-verify" aria-labelledby="tab-verify" tabindex="0" hidden>
          <div class="loop-panel-grid">
            <div>
              <p class="eyebrow">Verify · bind proof to intent</p>
              <h3>Show the expected and observed behaviour against the exact candidate.</h3>
              <p>Proof binds observed behaviour to the intent revision, the candidate and the check. The Judge returns a decision; the runner enforces scope and state. If a test is changed after RED, the run stops before judgment.</p>
            </div>
            <div class="loop-evidence">
              <p class="eyebrow">What a human decides</p>
              <p>Whether the proof and the candidate are ready to review. Unknown or mismatched equality stops the run rather than guessing.</p>
              <p class="eyebrow">How the change is checked</p>
              <p>Expected versus observed, plus a replay command. A redacted screenshot sits beside the UI assertion; a claim alone, a stale result or a skipped test does not count.</p>
            </div>
          </div>
        </section>
        <section role="tabpanel" id="panel-learn" aria-labelledby="tab-learn" tabindex="0" hidden>
          <div class="loop-panel-grid">
            <div>
              <p class="eyebrow">Learn · one decision, then delivery</p>
              <h3>The human decision stays short and bounded by what was verified.</h3>
              <p>Drain, Converge and Merge happen in order. Delivery needs consent that matches the current intent revision, proof and safe repository state; if behaviour changes, the evidence and consent are renewed. Failures and rejected attempts stay on the record.</p>
            </div>
            <div class="loop-evidence">
              <p class="eyebrow">What a human decides</p>
              <p>One explicit decision per issue, with the proof and gap beside the choices. Silence, expiry or a question never authorizes a merge.</p>
              <p class="eyebrow">How the change is checked</p>
              <p>After delivery, the runner verifies the durable outcome. Interrupted merges cannot deliver twice, and stale consent blocks delivery.</p>
            </div>
          </div>
        </section>
      </div>
      <p class="cambium-loop-note">The example follows a zero-quantity cart fix from Cambium's design discussion. It is illustrative only: no real repository run is claimed for this scenario.</p>
    </section>

    <section class="wrap cambium-section" id="decision" aria-labelledby="decision-title">
      <div class="cambium-section__head">
        <p class="eyebrow">The human decision · illustrative</p>
        <h2 id="decision-title">A decision card, not a diff dump</h2>
        <p>The design aims to show what changed, how it was checked and what remains uncovered beside the choices. This card is a labelled example from the design discussion, not an observed Cambium decision.</p>
      </div>
      <div class="decision-layout">
        <div class="decision-card" data-decision-card>
          <p class="eyebrow">Illustrative example · not observed</p>
          <h3>Approve the zero-quantity fix?</h3>
          <dl class="decision-facts">
            <div><dt>Intent</dt><dd>A basket with zero items now costs zero.</dd></div>
            <div><dt>Expected</dt><dd><code>0</code></dd></div>
            <div><dt>Observed</dt><dd><code>0</code></dd></div>
            <div><dt>Restoring the bug</dt><dd>Produced <code>7</code> and failed the check.</dd></div>
            <div><dt>Gap</dt><dd>No checkout UI was exercised.</dd></div>
          </dl>
          <div class="decision-actions">
            <button type="button" class="cb-btn" data-decision-action="approve">Approve</button>
            <button type="button" class="cb-btn cb-btn--ghost" data-decision-action="changes">Request changes</button>
            <button type="button" class="cb-btn cb-btn--ghost" data-decision-action="question">Ask a question</button>
          </div>
          <p class="decision-status" role="status" aria-live="polite" data-decision-status>Choose a prototype response to see how the decision boundary works. Nothing is recorded or sent.</p>
        </div>
        <div class="decision-notes">
          <p class="eyebrow">What human decides</p>
          <p>Whether this bounded change should be delivered, given the proof and the gap.</p>
          <p class="eyebrow">How change is checked</p>
          <p>The runner binds proof to the exact candidate and intent, and enforces write scope.</p>
          <p class="eyebrow">Boundary</p>
          <p>The Judge recommends; the runner enforces scope; the owner authorizes delivery. Agent runs must move a decision forward.</p>
        </div>
      </div>
    </section>

    <section class="wrap cambium-section cambium-status" aria-labelledby="status-title">
      <div class="cambium-status__main">
        <p class="eyebrow">Current state · honest status</p>
        <h2 id="status-title">Where Cambium is today</h2>
        <ul class="cambium-status__list">
          <li><strong>Design:</strong> constitution and first proof specification in the repository.</li>
          <li><strong>Existing example:</strong> a runnable check that shows a test catching a deliberately broken implementation.</li>
          <li><strong>Not yet present:</strong> runner, capture tooling, supervised loop implementation and any hosted service.</li>
          <li><strong>Scope:</strong> one operator, one local Git project, one issue at a time.</li>
        </ul>
      </div>
      <div class="cambium-status__aside">
        <p class="eyebrow">Links</p>
        <p>No public documentation or demo is linked from this prototype yet. Confirm what is shareable before publication.</p>
        <p><a class="cb-link" href="../work/">See Werner's engineering work <span aria-hidden="true">→</span></a></p>
        <p><a class="cb-link" href="mailto:${P.email_public}">Ask about Cambium</a></p>
        <p class="cambium-origin">Cambium is created by <a href="../index.html">Werner Bisschoff</a>, a systems engineer in Cape Town.</p>
      </div>
    </section>
  </main>

  <footer class="cambium-footer">
    <div class="wrap cambium-footer__inner">
      <p><strong>Cambium</strong> · by <a href="../index.html">Werner Bisschoff</a> · Cape Town, South Africa</p>
      <p><a href="../index.html">Personal site</a> <span aria-hidden="true">·</span> <a href="../work/">Work</a> <span aria-hidden="true">·</span> <a href="../notes/">Notes</a> <span aria-hidden="true">·</span> <a href="mailto:${P.email_public}">Email</a></p>
      <p class="cambium-footer__status"><span class="prototype-chip">Design prototype — not production</span></p>
    </div>
  </footer>
</body>
</html>
`;
  return html;
}
write("cambium/index.html", cambiumPage());

/* ==========================================================================
   CV page
   ========================================================================== */
function employmentLabel(entry) {
  if (entry.kind === "contract") return "Contract";
  return "Employment";
}

function renderCvPage() {
  const view = views.website;
  const selectedEmployment = view.employment.map((id) => career.employment.find((e) => e.id === id));
  const selectedIndependent = view.independent.map((id) => career.independent.find((i) => i.id === id));
  const skillGroups = view.skills.map((id) => career.skills.find((s) => s.id === id));

  const employmentMarkup = selectedEmployment
    .map((entry) => {
      const ids = view.highlights[entry.id] || [];
      const bullets = entry.highlights
        .filter((h) => ids.includes(h.id))
        .map((h) => `<li>${esc(h.text)}</li>`)
        .join("\n");
      return `<article class="cv-entry">
  <div class="cv-entry__head">
    <h3>${esc(entry.role)}</h3>
    <p class="cv-entry__dates">${esc(entry.start_label)} – ${esc(entry.end_label)}</p>
  </div>
  <p class="cv-entry__org"><strong>${esc(entry.organization)}</strong>${entry.organization_note ? ` (${esc(entry.organization_note)})` : ""} · ${esc(entry.location)}</p>
  <p class="cv-entry__type">${esc(employmentLabel(entry))}</p>
  <ul>${bullets}</ul>
</article>`;
    })
    .join("\n");

  const independentMarkup = selectedIndependent
    .map((entry) => {
      const ids = view.highlightsIndependent[entry.id] || [];
      const bullets = entry.highlights
        .filter((h) => ids.includes(h.id))
        .map((h) => `<li>${esc(h.text)}</li>`)
        .join("\n");
      const dates = entry.start_label ? `${entry.start_label} – ${entry.end_label}` : "";
      return `<article class="cv-entry cv-entry--independent">
  <div class="cv-entry__head">
    <h3>${esc(entry.name)}</h3>
    ${dates ? `<p class="cv-entry__dates">${esc(dates)}</p>` : ""}
  </div>
  <p class="cv-entry__type">${esc(entry.category_label)}</p>
  <p class="cv-entry__role">${esc(entry.role)}</p>
  <p class="cv-entry__status">${esc(entry.status_note)}</p>
  <ul>${bullets}</ul>
  ${entry.url ? `<p class="cv-entry__link"><a href="${entry.url}">${esc(entry.url.replace(/^https:\/\//, ""))}</a></p>` : ""}
</article>`;
    })
    .join("\n");

  const skillsMarkup = skillGroups
    .map(
      (group) => `<div class="cv-skill-row">
  <h3>${esc(group.label)}</h3>
  <p>${group.items.map(esc).join(" · ")}</p>
</div>`
    )
    .join("\n");

  const writingMarkup = career.writing
    .map(
      (note) => `<li><a href="../notes/${note.id}.html">${esc(note.title)}</a> <span class="cv-date">${esc(note.date_label)}</span></li>`
    )
    .join("\n");

  const education = career.education[0];
  const content = `
  <article class="cv">
    <div class="page-cover">
      <header class="wrap cv-header">
        <div class="cv-header__id">
          ${view.showPortrait ? `<img class="pixel-portrait" src="../assets/img/pixel-profile.png" alt="Pixel portrait of ${esc(P.name)}" width="84" height="85">` : ""}
          <div>
            <h1>${esc(view.title)}</h1>
            <p class="cv-subtitle">${esc(view.subtitle)}</p>
          </div>
        </div>
        <p class="lead">${esc(view.summary)}</p>
        <p class="cv-bio">${esc(view.bio)}</p>
        <div class="btn-row cv-downloads">
          <a class="btn btn--primary" href="../rendered/W_Bisschoff_Resume_Two_Page.pdf">Download two-page PDF</a>
          <a class="btn" href="../rendered/W_Bisschoff_Resume_ATS.pdf">Download ATS PDF</a>
          <a class="text-link" href="mailto:${P.email_public}">${P.email_public}</a>
        </div>
      </header>
    </div>

    <div class="wrap cv-layout">
      <div class="cv-main">
        <section class="cv-section" aria-labelledby="cv-experience">
          <div class="cv-section__head">
            <h2 id="cv-experience">Professional experience</h2>
            <span class="cv-section__meta">Employment only · reverse chronological</span>
          </div>
          ${employmentMarkup}
        </section>

        <section class="cv-section" aria-labelledby="cv-independent">
          <div class="cv-section__head">
            <h2 id="cv-independent">Independent &amp; community</h2>
            <span class="cv-section__meta">Not employment · clearly separated</span>
          </div>
          ${independentMarkup}
        </section>

        <section class="cv-section" aria-labelledby="cv-skills">
          <div class="cv-section__head">
            <h2 id="cv-skills">Technical competencies</h2>
            <span class="cv-section__meta">No proficiency ratings · skills evidenced above</span>
          </div>
          <div class="cv-skills">
            ${skillsMarkup}
          </div>
        </section>

        <section class="cv-section" aria-labelledby="cv-education">
          <div class="cv-section__head">
            <h2 id="cv-education">Education</h2>
          </div>
          <article class="cv-education">
            <div class="cv-entry__head">
              <h3>${esc(education.degree)}</h3>
              <p class="cv-entry__dates">${esc(education.start_label)} – ${esc(education.end_label)}</p>
            </div>
            <p class="cv-entry__org"><strong>${esc(education.institution)}</strong> · ${esc(education.location)}</p>
            <ul>${education.details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
          </article>
        </section>

        ${
          view.showWriting
            ? `<section class="cv-section" aria-labelledby="cv-writing">
          <div class="cv-section__head">
            <h2 id="cv-writing">Selected writing</h2>
            <span class="cv-section__meta">Published notes · preserved originals</span>
          </div>
          <ul class="cv-writing">${writingMarkup}</ul>
        </section>`
            : ""
        }
      </div>

      <aside class="cv-aside" aria-label="CV details and links">
        <div class="cv-aside__block">
          <p class="eyebrow">Contact</p>
          <ul class="cv-aside__list">
            <li><a href="mailto:${P.email_public}">${P.email_public}</a></li>
            <li>${esc(P.location)}</li>
            <li><a href="${links.github}">github.com/${P.github}</a></li>
            <li><a href="${links.linkedin}">linkedin.com/in/${P.linkedin}</a></li>
            <li><a href="${P.website}">werner.bisschoff.dev</a></li>
          </ul>
        </div>
        <div class="cv-aside__block">
          <p class="eyebrow">Focus</p>
          <ul class="cv-aside__list cv-aside__list--focus">
            ${career.positioning.focus.map((f) => `<li>${esc(f)}</li>`).join("")}
          </ul>
        </div>
        <div class="cv-aside__block">
          <p class="eyebrow">This CV has three outputs</p>
          <p>This web CV is the editorial view. The two-page PDF is for conversations; the ATS PDF is plain, single-column text for application systems.</p>
        </div>
        <div class="cv-aside__block">
          <p class="eyebrow">Project links</p>
          <ul class="cv-aside__list">
            <li><a href="${links.deviatdd}">github.com/wernerbisschoff/deviatdd</a></li>
            <li><a href="../cambium/">Cambium prototype page</a></li>
            <li><a href="../work/">Work &amp; field notes</a></li>
          </ul>
        </div>
      </aside>
    </div>
  </article>
  `;
  return page({
    title: `CV — ${P.name}`,
    description: "Curriculum vitae for Werner Bisschoff, systems engineer across embedded firmware, backend systems and developer tooling.",
    root: "../",
    active: "cv",
    bodyClass: "page-cv",
    content
  });
}
write("cv/index.html", renderCvPage());

/* ==========================================================================
   Contact page
   ========================================================================== */
function contactPage() {
  const content = `
  <div class="page-cover">
    <header class="wrap page-intro">
      <h1>Get in touch.</h1>
      <p class="lead">Email works best for engineering roles, technical questions and Cambium conversations. I'm based in Cape Town.</p>
    </header>
  </div>
  <section class="wrap section-tight contact-layout" aria-label="Contact details and form">
    <div class="contact-details">
      <p class="eyebrow">Direct</p>
      <ul class="contact-list">
        <li><a href="mailto:${P.email_public}">${P.email_public}</a></li>
        <li>${esc(P.location)}</li>
      </ul>
      <p class="eyebrow">Elsewhere</p>
      <ul class="contact-list">
        <li><a href="${links.github}">GitHub</a></li>
        <li><a href="${links.linkedin}">LinkedIn</a></li>
      </ul>
      <div class="plain-note">
        <p class="eyebrow">Privacy in production</p>
        <p>The production site currently uses Formspree for the form and Cloudflare Turnstile for bot protection. This prototype does not send anything.</p>
      </div>
    </div>
    <form class="contact-form" action="#" method="post" data-prototype-form novalidate="false" aria-labelledby="form-title">
      <div class="form-head">
        <p class="eyebrow">Message</p>
        <h2 id="form-title">Send a message</h2>
        <p>Required fields are marked. Used to reply to your message only.</p>
      </div>
      <div class="field">
        <label for="name">Name <span aria-hidden="true">*</span></label>
        <input id="name" name="name" type="text" autocomplete="name" required>
      </div>
      <div class="field">
        <label for="email">Email <span aria-hidden="true">*</span></label>
        <input id="email" name="email" type="email" autocomplete="email" required>
      </div>
      <div class="field">
        <label for="subject">Subject</label>
        <input id="subject" name="subject" type="text">
      </div>
      <div class="field">
        <label for="message">Message <span aria-hidden="true">*</span></label>
        <textarea id="message" name="message" rows="6" required></textarea>
      </div>
      <div class="form-actions">
        <button type="submit" class="btn btn--primary">Send message</button>
        <p class="form-note">Prototype only: this form is disconnected and sends nothing. In production it retains Formspree + Cloudflare Turnstile.</p>
      </div>
      <p class="form-status" role="status" aria-live="polite" data-form-status></p>
    </form>
  </section>
  `;
  return page({
    title: `Contact — ${P.name}`,
    description: "Contact Werner Bisschoff by email or the contact form.",
    root: "../",
    active: "contact",
    content
  });
}
write("contact/index.html", contactPage());

/* ==========================================================================
   Design system & review pages
   ========================================================================== */
function swatch(name, token, hex, note) {
  return `<div class="swatch"><span class="swatch__chip" style="background:${hex}"></span><p class="swatch__name">${esc(name)}</p><code>${esc(token)} · ${esc(hex)}</code><p>${esc(note)}</p></div>`;
}

function designSystemPage() {
  const content = `
  <div class="page-cover">
    <header class="wrap page-intro">
      <h1>One system, two identities</h1>
      <p class="lead">Personal site: warm editorial engineering journal. Cambium: scoped petrol and brass identity. Tokens live in one stylesheet, so components are shared by class and re-themed by scope rather than duplicated.</p>
    </header>
  </div>

  <section class="wrap ds-section" aria-labelledby="palette-personal">
    <div class="section-head"><div><p class="eyebrow">Palette · personal</p><h2 id="palette-personal">Paper, charcoal, copper</h2></div></div>
    <div class="swatch-grid">
      ${swatch("Paper", "--paper", "#F8F6F0", "Page surface")}
      ${swatch("Paper 2", "--paper-2", "#F1EDE4", "Recessed surface")}
      ${swatch("Charcoal", "--charcoal", "#272521", "Primary text")}
      ${swatch("Ink soft", "--ink-soft", "#4F4B43", "Secondary text")}
      ${swatch("Muted", "--muted", "#625C52", "Small print · 6.13:1")}
      ${swatch("Copper", "--copper", "#954323", "Links and marks · 6.26:1")}
      ${swatch("Copper dark", "--copper-dark", "#76351B", "Hover · 8.78:1")}
      ${swatch("Clay", "--clay", "#EFE2D2", "Personal page cover · 12.00:1 ink")}
      ${swatch("Copper pale", "--copper-pale", "#E8C4A8", "Accent on charcoal · 9.39:1")}
      ${swatch("Rule", "--rule", "#CFC7B7", "Hairline rules")}
    </div>
  </section>

  <section class="wrap ds-section" aria-labelledby="palette-cambium">
    <div class="section-head"><div><p class="eyebrow">Palette · Cambium</p><h2 id="palette-cambium">Petrol, parchment, brass, gold</h2></div></div>
    <div class="swatch-grid">
      ${swatch("Petrol", "--petrol", "#082F2C", "Cambium dark surface / deep text")}
      ${swatch("Parchment", "--parchment", "#FBF6E9", "Cambium light surface")}
      ${swatch("Brass", "--brass", "#95600B", "Accent on light · 4.92:1")}
      ${swatch("Gold", "--gold", "#F5BC56", "Accent on dark · 8.40:1")}
      ${swatch("Cb ink", "--cb-ink", "#1D2A28", "Text on parchment")}
      ${swatch("Cb muted", "--cb-muted", "#3D5A55", "Secondary on light · 6.97:1")}
      ${swatch("Cb dark muted", "--cb-dark-muted", "#B9CEC7", "Secondary on dark · 8.75:1")}
    </div>
  </section>

  <section class="wrap ds-section" aria-labelledby="type-specimen">
    <div class="section-head"><div><p class="eyebrow">Typography</p><h2 id="type-specimen">Lora, IBM Plex Sans, DM Mono</h2></div></div>
    <div class="specimen-grid">
      <article class="specimen-card">
        <p class="eyebrow">Display · Lora Bold</p>
        <p class="specimen-display">How do I know a change is safe?</p>
        <code>Lora 700 · clamp(42–72px) · line-height 1.05</code>
        <h3 class="specimen-h3">Tracing a latency problem in a C++ library</h3>
        <code>Lora 700 · 30px · line-height 1.15</code>
      </article>
      <article class="specimen-card">
        <p class="eyebrow">Prose · IBM Plex Sans</p>
        <p class="specimen-para">My background is in embedded firmware, automotive networking, backend systems and infrastructure. That work taught me to ask for evidence before trusting a change.</p>
        <code>18px · line-height 1.6 · measure 65ch</code>
        <p class="specimen-small">Small and secondary text stays at 16px where it carries information.</p>
        <code>16px · line-height 1.5 · muted 6.13:1</code>
      </article>
      <article class="specimen-card">
        <p class="eyebrow">Label · DM Mono</p>
        <p class="eyebrow">Investigation 01 · UMAN Technologies</p>
        <code>13px · letter-spacing .07em · uppercase</code>
        <pre><code>python3 -B examples/check.py</code></pre>
        <code>DM Mono · selectable · labelled as command/output</code>
        <p class="specimen-meta">Everyday body is 18px; existing 18px/1.55 from brief is retained for article prose, with 1.6 used for the hero lead.</p>
      </article>
    </div>
    <div class="ds-note">
      <p><strong>Type change from the brief:</strong> body text starts at 18px (the brief's 1.55 line-height is kept for article paragraphs, 1.6 on the hero lead). DM Mono is limited to labels, dates, metadata and code. The current site's Geist pairing is not imported into the prototype.</p>
      <p><strong>Layout:</strong> 1060px content width, 65ch article measure, fine rules, asymmetric hero and study layouts. Radius is 2px on controls, 0 on editorial cards.</p>
    </div>
  </section>

  <section class="wrap ds-section" aria-labelledby="components-title">
    <div class="section-head"><div><p class="eyebrow">Components &amp; states</p><h2 id="components-title">Shared pieces, scoped themes</h2></div></div>
    <div class="component-grid">
      <article class="component-card">
        <p class="eyebrow">Links</p>
        <p><a href="#components-title">Text link in prose</a> and <a href="#components-title" class="text-link">standalone arrow link →</a></p>
        <p class="link-demo">Hovered link uses the next tint step; underline offset is .16em.</p>
      </article>
      <article class="component-card">
        <p class="eyebrow">Buttons</p>
        <div class="btn-row"><button class="btn btn--primary" type="button">Primary action</button><a class="btn" href="#components-title">Secondary</a><button class="btn" type="button" disabled>Disabled</button></div>
        <p class="component-note">Primary uses charcoal on paper; Cambium panels use gold on petrol or petrol on parchment.</p>
      </article>
      <article class="component-card">
        <p class="eyebrow">Focus · keyboard</p>
        <p><a class="focus-demo" href="#components-title">Focused link sample</a></p>
        <p class="component-note">All interactive controls get a 2px copper (or gold in Cambium dark) outline with 2px offset. Do not remove focus without replacement.</p>
      </article>
      <article class="component-card">
        <p class="eyebrow">Form fields</p>
        <div class="field"><label for="ds-demo">Label <span aria-hidden="true">*</span></label><input id="ds-demo" type="text" placeholder="Example input"></div>
        <p class="component-note">Labels sit above inputs; error and status messages appear beneath the field with text, not colour alone.</p>
      </article>
      <article class="component-card">
        <p class="eyebrow">Tags &amp; notes</p>
        <p class="tag-list"><span>deviatdd</span><span>tdd</span></p>
        <p class="evidence-note">Fine rule and paper-2 background mark explanatory evidence notes; never used for fake terminal output.</p>
      </article>
      <article class="component-card component-card--cambium theme-cambium-dark">
        <p class="eyebrow">Scoped Cambium panel</p>
        <p class="theme-demo-title">Same component classes, Cambium tokens.</p>
        <p class="theme-demo-text">Gold carries emphasis and actions on petrol. The panel can move to its own domain and CSS bundle without changing content structure.</p>
        <a class="cambium-link" href="#components-title">Cambium link →</a>
      </article>
    </div>
  </section>

  <section class="wrap ds-section" aria-labelledby="headline-options">
    <div class="section-head"><div><p class="eyebrow">Homepage headline · comparison</p><h2 id="headline-options">Two candidates rendered in context</h2></div></div>
    <div class="hero-compare">
      <article class="hero-compare__option">
        <p class="eyebrow">Chosen · A</p>
        <p class="hero-compare__h">How do I know a change is safe?</p>
        <p class="hero-compare__lead">My background is in embedded firmware, automotive networking, backend systems and infrastructure. That work taught me to ask for evidence before trusting a change.</p>
        <p class="hero-compare__verdict"><strong>Why chosen:</strong> first person, a real engineering question, carries the verification thesis without naming AI in the headline, and gives the profile copy room to establish systems background first.</p>
      </article>
      <article class="hero-compare__option">
        <p class="eyebrow">Alternative · B</p>
        <p class="hero-compare__h">I make software changes checkable.</p>
        <p class="hero-compare__lead">Systems engineer across embedded firmware, automotive networking, backend systems and infrastructure. I'm applying that discipline to AI-assisted development.</p>
        <p class="hero-compare__verdict"><strong>Assessment:</strong> more direct about the promise, but a claim rather than an invitation; it narrows the opening to verification tooling and gives less room for the systems background before the pitch.</p>
      </article>
    </div>
  </section>
  `;
  return page({
    title: `Design system — ${P.name}`,
    description: "Shared design system for the bisschoff.dev redesign prototype.",
    root: "",
    content
  });
}
write("design-system.html", designSystemPage());
