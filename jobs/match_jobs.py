#!/usr/bin/env python3
"""Display scraped jobs ranked by their stored AI match score.

The matching itself happens during scraping (drive_extract.py writes a 'match'
object onto each job). This tool only reads that field and prints the ranked
table. Use --rescore to re-run any jobs missing a match through the model.

Usage:
  python3 jobs/match_jobs.py [--window 1w] [--jobs jobs/jobs_scraped.json] [--rescore]
"""
from __future__ import annotations

import argparse
import json
import os
import sys
from pathlib import Path

from matcher import VARIANTS, score_job

REPO = Path(__file__).resolve().parent.parent
JOBS_FILE = REPO / "jobs" / "jobs_scraped.json"


def _apply_recency(jobs, max_days):
    kept = []
    for j in jobs:
        days = _recent(j)
        if days is not None and days > max_days:
            continue
        kept.append(j)
    return kept


def _recent(job):
    from sites.base import rel_days
    return rel_days(job.get("posted") or "")


def main() -> int:
    ap = argparse.ArgumentParser(description="Rank scraped jobs by stored match score.")
    ap.add_argument("--window", default=os.environ.get("JOBS_WINDOW", ""),
                    help="recency window: 2d / 1w / 1m (or days)")
    ap.add_argument("--days", type=int, default=int(os.environ.get("JOBS_DAYS", "7")),
                    help="keep jobs posted within this many days (0 = all)")
    ap.add_argument("--jobs", default=str(JOBS_FILE), help="scraped jobs JSON")
    ap.add_argument("--rescore", action="store_true",
                    help="re-run the model for jobs missing a 'match' field")
    args = ap.parse_args()

    path = Path(args.jobs)
    if not path.exists():
        print(f"No {path} yet. Run jobs/drive_extract.py first.")
        return 1
    jobs = json.loads(path.read_text())

    if args.window.strip():
        from sites.base import window_to_days
        days = window_to_days(args.window)
    else:
        days = args.days
    if days:
        jobs = _apply_recency(jobs, days)

    # Optionally fill in any missing match scores.
    if args.rescore:
        changed = False
        for j in jobs:
            if j.get("match"):
                continue
            title = (j.get("title") or "")[:44]
            print(f"  scoring {title:44s} ...", end=" ", flush=True)
            match = score_job(j)
            if match is None:
                print("(skipped)")
                continue
            j["match"] = match
            changed = True
            best = max(v["score"] for v in match.values())
            print(f"{best:3d}")
        if changed:
            path.write_text(json.dumps(jobs, ensure_ascii=False, indent=2))

    for variant in VARIANTS:
        rows = []
        for j in jobs:
            match = j.get("match") or {}
            verdict = match.get(variant)
            if not verdict:
                continue
            rows.append({"job": j, "score": verdict["score"],
                         "reason": verdict.get("reason", "")})

        if not rows:
            continue
        rows.sort(key=lambda r: r["score"], reverse=True)
        print(f"\n=== {variant.upper()} ===")
        for r in rows:
            j = r["job"]
            pct = r["score"]
            star = "★" if pct >= 80 else ("·" if pct >= 50 else " ")
            print(
                f"{star} {pct:3d}%  {j.get('title','')[:44]:44s}"
                f" @ {j.get('company','')[:20]:20s} {j.get('location','')[:16]}"
                f" [{j.get('_site','?').upper()}]"
                + (f" {j.get('posted','')}" if j.get('posted') else "")
            )
            if j.get("url"):
                print(f"      🔗 {j.get('url')}")
            if r["reason"]:
                print(f"      {r['reason']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
