#!/usr/bin/env python3
"""Print a readable, deduplicated table of scraped jobs.

Reads jobs/jobs_scraped.json and prints one line per job with site, company,
title, location, posted age and a description snippet. Sorted by site then
title. Optionally limit snippets with --desc-len.

Usage:
  python3 jobs/view_jobs.py [--json jobs_scraped.json] [--desc-len=120]
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
DEFAULT = REPO / "jobs" / "jobs_scraped.json"


def main() -> int:
    ap = argparse.ArgumentParser(description="Show scraped jobs as a table")
    ap.add_argument("--json", default=str(DEFAULT), help="scraped jobs file")
    ap.add_argument("--desc-len", type=int, default=110,
                    help="description snippet length (0 = hide)")
    args = ap.parse_args()

    path = Path(args.json)
    if not path.exists():
        print(f"No {path}. Run the scraper first (mise run jobs-extract).")
        return 1

    jobs = json.loads(path.read_text())
    jobs.sort(key=lambda j: (j.get("_site", ""), j.get("title", "").lower()))

    print(f"{len(jobs)} jobs  ({path})")
    print("-" * 100)
    for j in jobs:
        site = (j.get("_site") or "?").upper()
        co = (j.get("company") or "").strip()
        title = (j.get("title") or "").strip()
        loc = (j.get("location") or "").strip()
        posted = (j.get("posted") or "").strip()
        desc = " ".join((j.get("snippet") or "").split())
        bits = [f"[{site}]"]
        if co:
            bits.append(co)
        bits.append(title or "?")
        if loc:
            bits.append(f"({loc})")
        if posted:
            bits.append(f"· {posted}")
        line = " ".join(bits)
        pad = max(0, 78 - len(line))
        print(f"{line}{' ' * pad}", end="")
        if args.desc_len and desc:
            print(f" | {desc[:args.desc_len].rstrip()}…")
        else:
            print()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
