import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFileSync, cpSync, existsSync, mkdtempSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const career = JSON.parse(readFileSync(path.join(ROOT, "content/career.json"), "utf8"));
const views = JSON.parse(readFileSync(path.join(ROOT, "content/views.json"), "utf8"));

function buildPrint(mutateViews) {
  const sandbox = mkdtempSync(path.join(tmpdir(), "resume-print-"));
  try {
    mkdirSync(path.join(sandbox, "resume"), { recursive: true });
    mkdirSync(path.join(sandbox, "content"), { recursive: true });
    copyFileSync(path.join(ROOT, "resume/build-print.mjs"), path.join(sandbox, "resume/build-print.mjs"));
    copyFileSync(path.join(ROOT, "resume/selection.mjs"), path.join(sandbox, "resume/selection.mjs"));
    copyFileSync(path.join(ROOT, "content/career.json"), path.join(sandbox, "content/career.json"));
    const mutated = JSON.parse(JSON.stringify(views));
    mutateViews?.(mutated);
    writeFileSync(path.join(sandbox, "content/views.json"), JSON.stringify(mutated));
    let stderr = "";
    try {
      execFileSync(process.execPath, ["resume/build-print.mjs"], { cwd: sandbox, encoding: "utf8" });
    } catch (error) {
      stderr = `${error.stderr ?? ""}${error.stdout ?? ""}`;
      return { ok: false, stderr, sandbox };
    }
    return {
      ok: true,
      stderr,
      sandbox,
      professional: readFileSync(path.join(sandbox, "build/cv/print/professional.html"), "utf8"),
      ats: readFileSync(path.join(sandbox, "build/cv/print/ats.html"), "utf8"),
    };
  } catch (error) {
    cleanup(sandbox);
    throw error;
  }
}

function cleanup(dir) {
  if (dir && existsSync(dir)) rmSync(dir, { recursive: true, force: true });
}

test("PDF highlights follow view order, not career order", () => {
  const result = buildPrint();
  try {
    assert.equal(result.ok, true, result.stderr);
    // professional ingenics view order: fsm, wbus3, esp32 (career order: fsm, esp32, wbus3)
    const fsm = result.professional.indexOf("event-driven finite state machine");
    const wbus3 = result.professional.indexOf("WBUS3 over I2C");
    const esp32 = result.professional.indexOf("ESP32 applications");
    assert.ok(fsm !== -1 && wbus3 !== -1 && esp32 !== -1);
    assert.ok(fsm < wbus3 && wbus3 < esp32, "professional PDF must use view.ids order");
    const atsFsm = result.ats.indexOf("event-driven finite state machine");
    const atsWbus3 = result.ats.indexOf("WBUS3 over I2C");
    const atsEsp32 = result.ats.indexOf("ESP32 applications");
    assert.ok(atsFsm < atsWbus3 && atsWbus3 < atsEsp32, "ATS PDF must use view.ids order");
  } finally {
    cleanup(result.sandbox);
  }
});

test("PDF build rejects unknown highlight ids", () => {
  const result = buildPrint((v) => {
    v.professional.highlights["ingenics-digital"] = ["ingenics-fsm", "no-such-highlight"];
  });
  cleanup(result.sandbox);
  assert.equal(result.ok, false, "unknown highlight id must fail the build");
  assert.match(result.stderr, /unknown highlight id "no-such-highlight"/);
});

test("PDF build rejects duplicate highlight ids", () => {
  const result = buildPrint((v) => {
    v.ats.highlightsIndependent.buildbard = ["buildbard-model", "buildbard-model"];
  });
  cleanup(result.sandbox);
  assert.equal(result.ok, false, "duplicate highlight id must fail the build");
  assert.match(result.stderr, /duplicate highlight id "buildbard-model"/);
});

test("PDFs honor showWriting=false and render writing when true", () => {
  const hidden = buildPrint((v) => {
    v.professional.showWriting = false;
    v.ats.showWriting = false;
  });
  try {
    assert.equal(hidden.ok, true, hidden.stderr);
    assert.ok(!hidden.professional.includes("Selected writing"), "professional PDF must hide writing section");
    assert.ok(!hidden.professional.includes("micro-loop is Red"), "professional PDF must hide writing titles");
    assert.ok(!hidden.ats.includes("Selected Writing"), "ATS PDF must hide writing section");
    assert.ok(!hidden.ats.includes("micro-loop is Red"), "ATS PDF must hide writing titles");
  } finally {
    cleanup(hidden.sandbox);
  }

  const shown = buildPrint();
  try {
    assert.equal(shown.ok, true, shown.stderr);
    assert.ok(shown.professional.includes("Selected writing"));
    assert.ok(shown.professional.includes("micro-loop is Red"));
    assert.ok(shown.ats.includes("Selected Writing"));
  } finally {
    cleanup(shown.sandbox);
  }
});

test("Buildbard has no date fallback or duplicated category status, status_note remains", () => {
  const result = buildPrint();
  try {
    assert.equal(result.ok, true, result.stderr);
    for (const [name, html] of [["professional", result.professional], ["ats", result.ats]]) {
      assert.ok(!html.includes("Independent project · in development"), `${name}: category must not duplicate status`);
      assert.ok(!html.includes('<span class="p-dates">In development</span>'), `${name}: no "In development" date fallback`);
      assert.ok(!html.includes("— In development"), `${name}: no "In development" date segment`);
      assert.ok(
        html.includes("In development. Design and a runnable check example exist"),
        `${name}: status_note must remain`,
      );
    }
  } finally {
    cleanup(result.sandbox);
  }
});

test("skills group is labelled Languages & frameworks in career data, PDFs and llms.txt", () => {
  const group = career.skills.find((s) => s.id === "languages");
  assert.equal(group.label, "Languages & frameworks");
  const llms = readFileSync(path.join(ROOT, "website/public/llms.txt"), "utf8");
  assert.ok(llms.includes("- Languages & frameworks:"), "llms.txt must use the new label");
  assert.ok(!llms.includes("- Languages:"), "llms.txt must not keep the old label");
  const result = buildPrint();
  try {
    assert.equal(result.ok, true, result.stderr);
    assert.ok(result.professional.includes("Languages &amp; frameworks") || result.professional.includes("Languages & frameworks"));
    assert.ok(result.ats.includes("Languages &amp; frameworks"));
  } finally {
    cleanup(result.sandbox);
  }
});

test("website resume honors highlight order and rejects invalid highlight ids", { concurrency: false }, () => {
  const sandbox = mkdtempSync(path.join(tmpdir(), "resume-site-"));
  const site = path.join(sandbox, "website");
  const viewsPath = path.join(sandbox, "content/views.json");
  const original = JSON.stringify(views);
  const outDir = path.join(site, "dist");
  const build = () => {
    try {
      execFileSync(process.execPath, ["node_modules/astro/astro.js", "build"], {
        cwd: site,
        encoding: "utf8",
        timeout: 300_000,
      });
      return { ok: true, stderr: "" };
    } catch (error) {
      return { ok: false, stderr: `${error.stdout ?? ""}${error.stderr ?? ""}` };
    }
  };
  try {
    for (const file of ["resume/selection.mjs", "content/career.json", "content/work.yaml", "website/src", "website/public",
      "website/package.json", "website/astro.config.ts", "website/tsconfig.json"]) {
      cpSync(path.join(ROOT, file), path.join(sandbox, file), { recursive: true });
    }
    symlinkSync(path.join(ROOT, "website/node_modules"), path.join(site, "node_modules"), "dir");
    // Ordered: reverse ingenics website highlights relative to career order.
    let mutated = JSON.parse(original);
    mutated.website.highlights["ingenics-digital"] = ["ingenics-esp32", "ingenics-wbus3", "ingenics-fsm"];
    writeFileSync(viewsPath, JSON.stringify(mutated, null, 2));
    const ordered = build();
    assert.equal(ordered.ok, true, ordered.stderr);
    const html = readFileSync(path.join(outDir, "resume/index.html"), "utf8");
    const esp32 = html.indexOf("ESP32 applications");
    const wbus3 = html.indexOf("WBUS3 over I2C");
    const fsm = html.indexOf("event-driven finite state machine");
    assert.ok(esp32 !== -1 && wbus3 !== -1 && fsm !== -1);
    assert.ok(esp32 < wbus3 && wbus3 < fsm, "website must use view.ids order");

    // Unknown id must fail the build.
    mutated = JSON.parse(original);
    mutated.website.highlights["ingenics-digital"] = ["ingenics-fsm", "no-such-highlight"];
    writeFileSync(viewsPath, JSON.stringify(mutated, null, 2));
    const unknown = build();
    assert.equal(unknown.ok, false, "website build must reject unknown highlight ids");
    assert.match(unknown.stderr, /unknown highlight id "no-such-highlight"/);

    // Duplicate id must fail the build.
    mutated = JSON.parse(original);
    mutated.website.highlightsIndependent.buildbard = ["buildbard-model", "buildbard-model"];
    writeFileSync(viewsPath, JSON.stringify(mutated, null, 2));
    const duplicate = build();
    assert.equal(duplicate.ok, false, "website build must reject duplicate highlight ids");
    assert.match(duplicate.stderr, /duplicate highlight id "buildbard-model"/);
  } finally {
    cleanup(sandbox);
  }
});
