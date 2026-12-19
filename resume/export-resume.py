#!/usr/bin/env python3
"""Export the production CV PDFs from the generated print documents.

Run `node resume/build-print.mjs` first. Requires Python 3 with
Playwright + pypdf, and either Chrome/Chromium (CHROME_PATH overrides detection)
or a Playwright Chromium install (`python3 -m playwright install chromium`).
"""
import argparse
import os
from pathlib import Path

import pypdf
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
BUILD = ROOT / "build" / "cv"

DOCUMENTS = [
    ("W_Bisschoff_CV.pdf", BUILD / "print/professional.html", "A4", (596, 843), ".page"),
    ("W_Bisschoff_CV_ATS.pdf", BUILD / "print/ats.html", "Letter", (612, 792), None),
]


def browser_executable():
    candidates = [
        os.environ.get("CHROME_PATH"),
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "/usr/bin/google-chrome",
        "/usr/bin/google-chrome-stable",
        "/usr/bin/chromium",
        "/usr/bin/chromium-browser",
    ]
    for candidate in candidates:
        if candidate and Path(candidate).is_file():
            return candidate
    return None


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", default=str(BUILD), help="Directory for generated PDFs")
    args = parser.parse_args()

    out = Path(args.out).resolve()
    out.mkdir(parents=True, exist_ok=True)
    chrome = browser_executable()

    with sync_playwright() as playwright:
        browser = (
            playwright.chromium.launch(executable_path=chrome)
            if chrome
            else playwright.chromium.launch()
        )
        for filename, source, page_format, expected_size, selector in DOCUMENTS:
            page = browser.new_page()
            page.goto(source.as_uri(), wait_until="networkidle")
            page.evaluate("document.fonts.ready")
            page.wait_for_timeout(150)

            if selector:
                pages = page.evaluate(
                    "(sel) => [...document.querySelectorAll(sel)].map((el, index) => ({ page: index + 1, scrollHeight: el.scrollHeight, clientHeight: el.clientHeight }))",
                    selector,
                )
                overflowing = [item for item in pages if item["scrollHeight"] > item["clientHeight"] + 1]
                if overflowing:
                    raise SystemExit(f"{filename}: content overflows its page: {overflowing}")

            target = out / filename
            page.pdf(
                path=str(target),
                format=page_format,
                print_background=True,
                margin={"top": "0", "right": "0", "bottom": "0", "left": "0"},
                prefer_css_page_size=True,
            )
            page.close()

            reader = pypdf.PdfReader(str(target))
            if len(reader.pages) != 2:
                raise SystemExit(f"{filename}: expected 2 pages, got {len(reader.pages)}")
            sizes = [
                (round(float(pg.mediabox.width)), round(float(pg.mediabox.height)))
                for pg in reader.pages
            ]
            if any(abs(w - expected_size[0]) > 2 or abs(h - expected_size[1]) > 2 for w, h in sizes):
                raise SystemExit(f"{filename}: expected {expected_size} pt pages, got {sizes}")
            chars = [len(pg.extract_text() or "") for pg in reader.pages]
            if not all(count > 100 for count in chars):
                raise SystemExit(f"{filename}: extracted text looks incomplete: {chars}")
            if "Werner Bisschoff" not in (reader.pages[0].extract_text() or ""):
                raise SystemExit(f"{filename}: first page text check failed")
            print(f"{filename}: 2 pages, {sizes} pt, {chars} chars — {target}")

        browser.close()


if __name__ == "__main__":
    main()
