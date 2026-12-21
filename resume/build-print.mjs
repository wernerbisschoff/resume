import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function load(rel) {
  try {
    return JSON.parse(readFileSync(path.join(ROOT, rel), "utf8"));
  } catch (error) {
    throw new Error(`Cannot load ${rel}: ${error.message}`);
  }
}

function select(entries, ids, label) {
  return ids.map((id) => {
    const entry = entries.find((item) => item.id === id);
    if (!entry) throw new Error(`${label}: unknown id "${id}"`);
    return entry;
  });
}

function selectHighlights(entry, ids) {
  const seen = new Set();
  return ids.map((id) => {
    if (seen.has(id)) throw new Error(`highlights for ${entry.id}: duplicate highlight id "${id}"`);
    seen.add(id);
    const highlight = entry.highlights.find((item) => item.id === id);
    if (!highlight) throw new Error(`highlights for ${entry.id}: unknown highlight id "${id}"`);
    return highlight;
  });
}

const highlightBullets = (entry, ids) =>
  selectHighlights(entry, ids).map((h) => `<li>${esc(h.text)}</li>`).join("");

const career = load("content/career.json");
const views = load("content/views.json");
const P = career.person;
const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const write = (rel, html) => {
  const target = path.join(ROOT, rel);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, html);
};
const PRINT_STYLESHEET = "../../../resume/print.css";

const GITHUB = `github.com/${P.github}`;
const LINKEDIN = `linkedin.com/in/${P.linkedin}`;
const WEBSITE = "werner.bisschoff.dev";

const dateStamp = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date());

function kindLabel(entry) {
  if (entry.kind === "contract") return "Contract";
  if (entry.kind === "community_leadership") return entry.category_label;
  if (entry.kind === "independent_project") return entry.category_label;
  return "Employment";
}

function profEmployment(entry, ids) {
  const bullets = highlightBullets(entry, ids);
  const type = kindLabel(entry);
  const typeHtml = type === "Employment" ? "" : `<p class="p-type">${esc(type)}</p>`;
  return `<div class="p-entry">
  <div class="p-entry-head">
    <p class="p-role">${esc(entry.role)}</p>
    <span class="p-dates">${esc(entry.start_label)} – ${esc(entry.end_label)}</span>
  </div>
  <p class="p-org"><strong>${esc(entry.organization)}</strong>${entry.organization_note ? ` (${esc(entry.organization_note)})` : ""} · ${esc(entry.location)}</p>
  ${typeHtml}
  <ul>${bullets}</ul>
</div>`;
}

function profIndependent(entry, ids) {
  const bullets = highlightBullets(entry, ids);
  const dates = entry.start_label ? `<span class="p-dates">${esc(entry.start_label)} – ${esc(entry.end_label)}</span>` : "";
  return `<div class="p-entry">
  <div class="p-entry-head">
    <p class="p-role">${esc(entry.name)} · ${esc(entry.role)}</p>
    ${dates}
  </div>
  <p class="p-type">${esc(entry.category_label)}${entry.url ? ` · ${esc(entry.url.replace(/^https:\/\//, ""))}` : ""}</p>
  <p class="p-org">${esc(entry.status_note)}</p>
  <ul>${bullets}</ul>
</div>`;
}

function professionalHtml() {
  const view = views.professional;
  const employment = select(career.employment, view.employment, "professional employment");
  const independent = select(career.independent, view.independent, "professional independent");
  const skills = select(career.skills, view.skills, "professional skills");
  const education = career.education[0];

  const skillsHtml = skills
    .map(
      (group) => `<div class="p-skill-group">
  <p class="p-skill-label">${esc(group.label)}</p>
  <p class="p-skill-items">${group.items.map(esc).join(" · ")}</p>
</div>`
    )
    .join("");

  const writingSection = view.showWriting
    ? `<section class="p-section">
          <div class="p-section-title"><h2>Selected writing</h2><span>Preserved originals</span></div>
          <ul class="p-writing">${career.writing.map((note) => `<li>${esc(note.title)}<span>${esc(note.date_label)} · werner.bisschoff.dev/notes/${esc(note.id)}</span></li>`).join("")}</ul>
        </section>`
    : "";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(P.name)} — Résumé</title>
  <link rel="stylesheet" href="${PRINT_STYLESHEET}">
</head>
<body class="pdf-professional">
  <article class="page page--one">
    <header class="p-header">
      <div>
        <p class="p-kicker">${esc(view.eyebrow)}</p>
        <h1>${esc(P.name)}</h1>
        <p class="p-headline">${esc(view.headline)}</p>
      </div>
      <ul class="p-contact">
        <li><strong>${esc(P.email_public)}</strong></li>
        <li>${esc(P.location)}</li>
        <li>${esc(GITHUB)}</li>
        <li>${esc(LINKEDIN)}</li>
        <li>${esc(WEBSITE)}</li>
      </ul>
    </header>

    <section class="p-section">
      <div class="p-section-title"><h2>Profile</h2><span>Software engineer</span></div>
      <p class="p-summary">${esc(view.summary)}</p>
    </section>

    <section class="p-section">
      <div class="p-section-title"><h2>Professional experience</h2><span>Employment only · reverse chronological</span></div>
      ${employment
        .map((entry) => profEmployment(entry, view.highlights[entry.id] || []))
        .join("\n")}
    </section>

    <footer class="p-page-footer">
      <span>${esc(P.name)} · Curriculum vitae · Updated ${esc(dateStamp)}</span>
      <span>Page 1 of 2</span>
    </footer>
  </article>

  <article class="page page--two">
    <div class="p-page-head">
      <strong>${esc(P.name)} · Curriculum vitae</strong>
      <span>Page 2 of 2</span>
    </div>
    <div class="page-two-grid">
      <div>
        <section class="p-section">
          <div class="p-section-title"><h2>Independent &amp; community</h2><span>Not employment</span></div>
          ${independent
            .map((entry) => profIndependent(entry, view.highlightsIndependent[entry.id] || []))
            .join("\n")}
        </section>
        ${writingSection}
      </div>
      <aside>
        <div class="p-aside-block">
          <h2 class="p-aside-title">Technical competencies</h2>
          ${skillsHtml}
        </div>
        <div class="p-aside-block">
          <h2 class="p-aside-title">Education</h2>
          <div class="p-education">
            <p><strong>${esc(education.degree)}</strong><br>${esc(education.institution)} · ${esc(education.location)}<br>${esc(education.start_label)} – ${esc(education.end_label)}</p>
            <p>${esc(education.details[0])}</p>
          </div>
        </div>
        <div class="p-aside-block">
          <h2 class="p-aside-title">Links</h2>
          <div class="p-links">
            <p>${esc(P.email_public)}<br>${esc(GITHUB)}<br>${esc(LINKEDIN)}<br>${esc(WEBSITE)}</p>
          </div>
        </div>
      </aside>
    </div>
    <footer class="p-page-footer">
      <span>${esc(WEBSITE)} · Updated ${esc(dateStamp)}</span>
      <span>Page 2 of 2</span>
    </footer>
  </article>
</body>
</html>
`;
}

function atsEmployment(entry, ids) {
  const bullets = highlightBullets(entry, ids);
  return `<div class="ats-entry">
  <p class="ats-role">${esc(entry.role)}</p>
  <p class="ats-org"><strong>${esc(entry.organization)}</strong>${entry.organization_note ? ` (${esc(entry.organization_note)})` : ""} — ${esc(entry.location)} — ${esc(entry.start_label)} – ${esc(entry.end_label)} (${esc(kindLabel(entry))})</p>
  <ul>${bullets}</ul>
</div>`;
}

function atsIndependent(entry, ids) {
  const bullets = highlightBullets(entry, ids);
  const dates = entry.start_label ? ` — ${esc(entry.start_label)} – ${esc(entry.end_label)}` : "";
  return `<div class="ats-entry">
  <p class="ats-role">${esc(entry.name)} — ${esc(entry.role)}</p>
  <p class="ats-org">${esc(entry.category_label)}${dates}${entry.url ? ` — ${esc(entry.url.replace(/^https:\/\//, ""))}` : ""}</p>
  <p>${esc(entry.status_note)}</p>
  <ul>${bullets}</ul>
</div>`;
}

function atsHtml() {
  const view = views.ats;
  const employment = select(career.employment, view.employment, "ats employment");
  const independent = select(career.independent, view.independent, "ats independent");
  const skills = select(career.skills, view.skills, "ats skills");
  const education = career.education[0];

  const contact = [
    P.email_public,
    P.location,
    GITHUB,
    LINKEDIN,
    WEBSITE
  ].join(" | ");

  const skillsHtml = skills
    .map((group) => `<p class="ats-skill"><strong>${esc(group.label)}:</strong> ${group.items.map(esc).join(", ")}</p>`)
    .join("\n");

  const writingSection = view.showWriting
    ? `<h2>Selected Writing</h2>
    <ul>${career.writing.map((note) => `<li>${esc(note.title)} (${esc(note.date_label)})</li>`).join("")}</ul>`
    : "";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(P.name)} — Résumé (ATS)</title>
  <link rel="stylesheet" href="${PRINT_STYLESHEET}">
</head>
<body class="pdf-ats">
  <article class="ats-doc">
    <h1>${esc(P.name)}</h1>
    <p class="ats-title">${esc(view.eyebrow)} — ${esc(P.location)}</p>
    <p class="ats-contact">${esc(contact)}</p>

    <h2>Professional Summary</h2>
    <p>${esc(view.summary)}</p>

    <h2>Professional Experience</h2>
    ${employment.map((entry) => atsEmployment(entry, view.highlights[entry.id] || [])).join("\n")}

    <h2>Independent Projects and Community Leadership</h2>
    ${independent
      .map((entry) => atsIndependent(entry, view.highlightsIndependent[entry.id] || []))
      .join("\n")}

    <h2>Skills</h2>
    ${skillsHtml}

    <h2>Education</h2>
    <div class="ats-entry">
      <p class="ats-role">${esc(education.degree)}</p>
      <p class="ats-org"><strong>${esc(education.institution)}</strong> — ${esc(education.location)} — ${esc(education.start_label)} – ${esc(education.end_label)}</p>
      <p>${esc(education.details[0])}</p>
    </div>

    ${writingSection}
  </article>
</body>
</html>
`;
}

write("build/cv/print/professional.html", professionalHtml());
write("build/cv/print/ats.html", atsHtml());
