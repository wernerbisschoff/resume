#!/usr/bin/env python3
"""Render the isolated design prototype: PDFs, screenshots and recorded checks."""
import json
import subprocess
from pathlib import Path

import pypdf
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "rendered"
PREVIEWS = OUT / "previews"
PREVIEWS.mkdir(parents=True, exist_ok=True)
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

PAGES = [
    ("home", "index.html"),
    ("work", "work/index.html"),
    ("study", "work/someip-latency.html"),
    ("notes", "notes/index.html"),
    ("note", "notes/deviatdd-micro-tdd-loop.html"),
    ("note-sdd", "notes/deviatdd-sdd-layers-intro.html"),
    ("cambium", "cambium/index.html"),
    ("cv", "cv/index.html"),
    ("contact", "contact/index.html"),
    ("design-system", "design-system.html"),
    ("design-review", "design-review.html"),
]


def wait_ready(page):
    page.wait_for_load_state("networkidle")
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(150)


def generate_pdfs(browser):
    results = {}
    for name, file, fmt in [
        ("W_Bisschoff_Resume_Two_Page", "print/professional.html", "A4"),
        ("W_Bisschoff_Resume_ATS", "print/ats.html", "Letter"),
    ]:
        page = browser.new_page()
        page.goto((ROOT / file).as_uri(), wait_until="networkidle")
        wait_ready(page)
        pdf_path = OUT / f"{name}.pdf"
        page.pdf(
            path=str(pdf_path),
            format=fmt,
            print_background=True,
            margin={"top": "0", "right": "0", "bottom": "0", "left": "0"},
            prefer_css_page_size=True,
        )
        page.close()
        reader = pypdf.PdfReader(str(pdf_path))
        results[name] = {
            "file": f"rendered/{name}.pdf",
            "pages": len(reader.pages),
            "page_sizes_pt": [
                [round(float(p.mediabox.width)), round(float(p.mediabox.height))] for p in reader.pages
            ],
            "chars_per_page": [len(p.extract_text() or "") for p in reader.pages],
        }
    return results


def pdf_previews():
    mapping = {
        "W_Bisschoff_Resume_Two_Page": "pdf-professional",
        "W_Bisschoff_Resume_ATS": "pdf-ats",
    }
    for pdf_name, prefix in mapping.items():
        subprocess.run(
            [
                "pdftoppm",
                "-png",
                "-r",
                "110",
                str(OUT / f"{pdf_name}.pdf"),
                str(PREVIEWS / prefix),
            ],
            check=True,
        )
    # pdftoppm appends -1/-2
    for pair in [("pdf-professional", 2), ("pdf-ats", 2)]:
        prefix, count = pair
        for i in range(1, count + 1):
            src = PREVIEWS / f"{prefix}-{i}.png"
            dst = PREVIEWS / f"{prefix}-page-{i}.png"
            if src.exists():
                src.replace(dst)


def collect_layout(page):
    return page.evaluate(
        """() => {
          const vw = document.documentElement.clientWidth;
          const overflow = [];
          const scrollable = [];
          const insideScroller = (el) => {
            let parent = el.parentElement;
            while (parent && parent !== document.body) {
              const ox = getComputedStyle(parent).overflowX;
              if (ox === 'auto' || ox === 'scroll' || ox === 'hidden' || ox === 'clip') return true;
              parent = parent.parentElement;
            }
            return false;
          };
          for (const el of document.querySelectorAll('body *')) {
            const style = getComputedStyle(el);
            if (style.display === 'none' || style.visibility === 'hidden') continue;
            const rect = el.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) continue;
            if (rect.right > vw + 1 || rect.left < -1) {
              const id = el.id ? '#' + el.id : '';
              const cls = typeof el.className === 'string' && el.className.trim()
                ? '.' + el.className.trim().split(/\\s+/).slice(0, 2).join('.') : '';
              const label = el.tagName.toLowerCase() + id + cls + ' [' + Math.round(rect.left) + '–' + Math.round(rect.right) + ']';
              if (insideScroller(el)) scrollable.push(label);
              else overflow.push(label);
            }
          }
          return {
            viewport: vw,
            docWidth: document.documentElement.scrollWidth,
            horizontalOverflow: document.documentElement.scrollWidth > vw + 1,
            overflowElements: overflow.slice(0, 8),
            scrollableElements: scrollable.slice(0, 8),
            height: document.documentElement.scrollHeight
          };
        }"""
    )


def check_accessible_names(page):
    return page.evaluate(
        """() => {
          const missing = [];
          for (const el of document.querySelectorAll('a[href], button, input, textarea, select')) {
            if (el.type === 'hidden') continue;
            if (el.closest('[hidden], [aria-hidden="true"]')) continue;
            let name = (el.getAttribute('aria-label') || '').trim();
            if (!name && el.getAttribute('aria-labelledby')) {
              name = el.getAttribute('aria-labelledby').split(/\\s+/)
                .map(id => (document.getElementById(id)?.textContent || '').trim()).join(' ').trim();
            }
            if (!name && el.id) {
              const label = document.querySelector('label[for="' + CSS.escape(el.id) + '"]');
              if (label) name = (label.textContent || '').trim();
            }
            if (!name && el.tagName === 'IMG') name = (el.getAttribute('alt') || '').trim();
            if (!name) name = (el.textContent || '').replace(/\\s+/g, ' ').trim();
            if (!name) name = (el.getAttribute('placeholder') || '').trim();
            if (!name) {
              const id = el.id ? '#' + el.id : '';
              const cls = typeof el.className === 'string' && el.className.trim()
                ? '.' + el.className.trim().split(/\\s+/)[0] : '';
              missing.push(el.tagName.toLowerCase() + id + cls);
            }
          }
          return missing;
        }"""
    )


def run(browser):
    checks = {"screenshots": [], "pages": {}, "interactions": {}, "pdf": {}}

    # PDFs
    checks["pdf"] = generate_pdfs(browser)
    pdf_previews()

    # Full-page screenshots desktop + mobile
    for key, rel in PAGES:
        for label, viewport, dsf in [("desktop", {"width": 1440, "height": 1000}, 1), ("mobile", {"width": 390, "height": 844}, 2)]:
            ctx = browser.new_context(viewport=viewport, device_scale_factor=dsf)
            page = ctx.new_page()
            local_errors = []
            page.on("pageerror", lambda e, bucket=local_errors: bucket.append(str(e)))
            page.on("console", lambda msg, bucket=local_errors: bucket.append(f"console {msg.type}: {msg.text}") if msg.type == "error" else None)
            failed = []
            page.on("requestfailed", lambda req, bucket=failed: bucket.append(req.url))
            page.goto((ROOT / rel).as_uri(), wait_until="networkidle")
            wait_ready(page)
            img_issues = page.evaluate(
                """() => [...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute('src'))"""
            )
            if label == "desktop":
                checks["pages"][key] = {
                    "file": rel,
                    "accessibleNameMissing": check_accessible_names(page),
                    "imageIssues": img_issues,
                    "brokenRequests": failed,
                    "pageErrors": local_errors,
                }
            out = PREVIEWS / f"{label}-{key}.png"
            page.screenshot(path=str(out), full_page=True)
            checks["screenshots"].append(str(out.relative_to(ROOT)))
            ctx.close()

    # Extra responsive / zoom / fidelity captures
    extras = [
        ("mobile-320-home", "index.html", {"width": 320, "height": 720}, 2),
        ("mobile-320-cv", "cv/index.html", {"width": 320, "height": 720}, 2),
        ("mobile-320-cambium", "cambium/index.html", {"width": 320, "height": 720}, 2),
        ("zoom-200-home", "index.html", {"width": 720, "height": 600}, 1),
    ]
    for name, rel, viewport, dsf in extras:
        ctx = browser.new_context(viewport=viewport, device_scale_factor=dsf)
        page = ctx.new_page()
        page.goto((ROOT / rel).as_uri(), wait_until="networkidle")
        wait_ready(page)
        page.screenshot(path=str(PREVIEWS / f"{name}.png"), full_page=True)
        checks["screenshots"].append(str((PREVIEWS / f"{name}.png").relative_to(ROOT)))
        ctx.close()

    # Responsive layout checks across pages and widths
    layout = {}
    for key, rel in PAGES:
        layout[key] = {}
        for width in [1440, 720, 390, 320]:
            ctx = browser.new_context(viewport={"width": width, "height": 900})
            page = ctx.new_page()
            page.goto((ROOT / rel).as_uri(), wait_until="networkidle")
            wait_ready(page)
            layout[key][str(width)] = collect_layout(page)
            ctx.close()
    checks["layout"] = layout

    # Keyboard + focus check on home
    ctx = browser.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    page.goto((ROOT / "index.html").as_uri(), wait_until="networkidle")
    wait_ready(page)
    stops = []
    for _ in range(7):
        page.keyboard.press("Tab")
        info = page.evaluate(
            """() => {
              const el = document.activeElement;
              if (!el) return null;
              const s = getComputedStyle(el);
              return {
                tag: el.tagName.toLowerCase(),
                text: (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 60),
                outlineStyle: s.outlineStyle,
                outlineWidth: s.outlineWidth,
                outlineColor: s.outlineColor,
                outlineOffset: s.outlineOffset
              };
            }"""
        )
        stops.append(info)
    checks["interactions"]["homeKeyboardStops"] = stops
    ctx.close()

    # Cambium tab interaction + focus screenshot
    ctx = browser.new_context(viewport={"width": 1440, "height": 1000}, device_scale_factor=1)
    page = ctx.new_page()
    page.goto((ROOT / "cambium/index.html").as_uri(), wait_until="networkidle")
    wait_ready(page)
    tab_results = {}
    tab_results["initial"] = page.evaluate(
        """() => ({
          selected: [...document.querySelectorAll('[role=tab]')].find(t => t.getAttribute('aria-selected') === 'true')?.id,
          visiblePanels: [...document.querySelectorAll('[role=tabpanel]')].filter(p => !p.hidden).map(p => p.id)
        })"""
    )
    page.locator("#tab-seed").focus()
    page.keyboard.press("ArrowRight")
    tab_results["afterArrowRight"] = page.evaluate(
        """() => ({
          focused: document.activeElement?.id,
          selected: [...document.querySelectorAll('[role=tab]')].find(t => t.getAttribute('aria-selected') === 'true')?.id,
          visiblePanels: [...document.querySelectorAll('[role=tabpanel]')].filter(p => !p.hidden).map(p => p.id)
        })"""
    )
    page.locator("#tab-verify").click()
    tab_results["afterClickVerify"] = page.evaluate(
        """() => ({
          selected: [...document.querySelectorAll('[role=tab]')].find(t => t.getAttribute('aria-selected') === 'true')?.id,
          visiblePanels: [...document.querySelectorAll('[role=tabpanel]')].filter(p => !p.hidden).map(p => p.id)
        })"""
    )
    page.locator("#loop").scroll_into_view_if_needed()
    page.wait_for_timeout(150)
    page.screenshot(path=str(PREVIEWS / "cambium-tab-verify.png"))
    checks["interactions"]["cambiumTabs"] = tab_results

    # Decision card interaction
    page.locator("[data-decision-action='question']").click()
    page.wait_for_timeout(100)
    decision_status = page.locator("[data-decision-status]").inner_text()
    checks["interactions"]["decisionQuestion"] = decision_status
    page.locator("[data-decision-card]").scroll_into_view_if_needed()
    page.wait_for_timeout(150)
    page.screenshot(path=str(PREVIEWS / "cambium-decision-feedback.png"))
    ctx.close()

    # Contact form interaction (no network requests allowed)
    ctx = browser.new_context(viewport={"width": 1440, "height": 1000})
    page = ctx.new_page()
    requests = []
    page.on("request", lambda req: requests.append(req.url))
    page.goto((ROOT / "contact/index.html").as_uri(), wait_until="networkidle")
    wait_ready(page)
    page.fill("#name", "Prototype Tester")
    page.fill("#email", "tester@example.invalid")
    page.fill("#message", "This should not be sent anywhere.")
    before_url = page.url
    page.locator("form [type='submit']").click()
    page.wait_for_timeout(150)
    checks["interactions"]["contactForm"] = {
        "status": page.locator("[data-form-status]").inner_text(),
        "urlUnchanged": page.url == before_url,
        "extraRequests": [u for u in requests if not u.endswith("contact/index.html") and "/assets/" not in u],
    }
    ctx.close()

    # Link and asset integrity for local hrefs in generated pages
    broken_links = []
    for key, rel in PAGES:
        ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        page = ctx.new_page()
        page.goto((ROOT / rel).as_uri(), wait_until="networkidle")
        refs = page.evaluate(
            """() => [...document.querySelectorAll('a[href], link[href], script[src], img[src]')]
                .map(el => el.getAttribute('href') || el.getAttribute('src'))
                .filter(Boolean)"""
        )
        for ref in refs:
            if ref.startswith(("http", "mailto:", "#", "data:")):
                continue
            target = (ROOT / rel).parent.joinpath(ref.split("#")[0]).resolve()
            if not target.exists():
                broken_links.append([key, ref])
        ctx.close()
    checks["brokenLocalLinks"] = broken_links

    (OUT / "checks.json").write_text(json.dumps(checks, indent=2, ensure_ascii=False))
    return checks


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=CHROME, headless=True)
        checks = run(browser)
        browser.close()
    print("PDFs:", {k: (v["pages"], v["page_sizes_pt"]) for k, v in checks["pdf"].items()})
    print("Broken local links:", checks["brokenLocalLinks"])
    overflow = {
        f"{k}@{w}": v
        for k, widths in checks["layout"].items()
        for w, v in widths.items()
        if v["horizontalOverflow"] or v["overflowElements"]
    }
    print("Layout overflow:", json.dumps(overflow, indent=2))
    missing_names = {k: v["accessibleNameMissing"] for k, v in checks["pages"].items() if v["accessibleNameMissing"]}
    print("Missing accessible names:", missing_names)
    load_keys = ("accessibleNameMissing", "imageIssues", "brokenRequests", "pageErrors")
    issues = {
        k: {ik: v[ik] for ik in load_keys if v.get(ik)}
        for k, v in checks["pages"].items()
        if any(v.get(ik) for ik in load_keys)
    }
    print("Page load issues:", json.dumps(issues, indent=2))
    print("Interactions:", json.dumps(checks["interactions"], indent=2))
    print("Screenshots:", len(checks["screenshots"]))


if __name__ == "__main__":
    main()
