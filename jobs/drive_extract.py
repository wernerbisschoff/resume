#!/usr/bin/env python3
"""Multi-site job extractor driving the browser through cua-driver.

For the selected site (linkedin|indeed|pnet) it:
  1. binds to the Chrome window and the site's tab,
  2. navigates to the site's own search-results URL (query + 7-day recency),
  3. reads the visible job cards, clicks each (fresh snapshot before every click),
  4. captures the full description from the tab-scoped state,
  5. appends to a jobs JSON with per-site 'posted' age.

Two card modes are supported. Most sites (Indeed, PNet) expose cards as CDP
refs. LinkedIn hides its virtualized list from the CDP snapshot, so it falls
back to native AX elements (clicked by element_token).

Usage:
  python3 jobs/drive_extract.py <site> <session> <target> <tab> <pid> <win>
                                [--query="software engineer"] [--location=Cape Town]
                                [--days=7] [--max-jobs=25] [--save=jobs_scraped.json]
"""

from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import sys
import time
from pathlib import Path

from sites import get_adapter
from sites.base import Card
from matcher import score_job

REPO = Path(__file__).resolve().parent.parent
DRIVER = Path.home() / ".local/bin/cua-driver"
OUT = REPO / "jobs" / "jobs_scraped.json"

CURID_RE = re.compile(r"[?&]currentJobId=(\d+)")

# ---- driver plumbing ---------------------------------------------------------


def call(name: str, args: dict) -> dict:
    cmd = [str(DRIVER), "call", name, json.dumps(args)]
    p = subprocess.run(cmd, capture_output=True, text=True, check=False)
    try:
        return json.loads(p.stdout)
    except Exception:
        return {"_raw": p.stdout[:400], "_err": p.stderr[:400]}


def snap(target: str, tab: str, session: str) -> dict:
    return call("get_browser_state", {"target_id": target, "tab_id": tab,
                                      "session": session,
                                      "snapshot_format": "semantic_v2"})


def ax_state(pid: int, window_id: int, session: str) -> dict:
    d = call("get_window_state", {"pid": pid, "window_id": window_id,
                                  "session": session})
    return d if "refusal" not in d else {"elements": []}


def ax_text(pid: int, window_id: int, session: str) -> str:
    d = ax_state(pid, window_id, session)
    return "\n".join((e.get("label") or "") for e in d.get("elements", []))


def rebind(st, target: str, tab: str):
    nt = st.get("target_id")
    tt = st.get("tab_id")
    tabs = st.get("tabs") or []
    if not tt and tabs:
        tt = tabs[0].get("tab_id")
    return (nt or target), (tt or tab)


# ---- per-site card flow ------------------------------------------------------


def cards_from(adapter, st: dict) -> list:
    out, seen = [], set()
    for r in st.get("refs", []):
        if not adapter.is_card(r):
            continue
        c: Card = adapter.parse_card(r.get("name") or "")
        if c.label in seen:
            continue
        seen.add(c.label)
        c.ref = r.get("ref")
        out.append(c)
    return out


def ax_cards_from(adapter, pid, window_id, session) -> list:
    d = ax_state(pid, window_id, session)
    out, seen = [], set()
    for e in d.get("elements", []):
        if not adapter.ax_is_card(e):
            continue
        c: Card = adapter.parse_card(e.get("label") or "")
        if c.label in seen:
            continue
        seen.add(c.label)
        c.element_token = e.get("element_token") or ""
        c.element_index = e.get("element_index") or 0
        out.append(c)
    return out


def discover_cards(adapter, target, tab, session, pid, window_id, max_jobs):
    """Detect the card mode (refs vs ax) and return the initially-visible cards.


    Scrolling to load more cards happens in the click loop, not here, so the
    list stays at the top when the loop begins.

    """
    for _ in range(6):
        st = snap(target, tab, session)
        cards = cards_from(adapter, st)
        if cards:
            return cards, "refs"
        ax_cards = ax_cards_from(adapter, pid, window_id, session)
        if ax_cards:
            return ax_cards, "ax"
        time.sleep(3.0)
    return [], "refs"


def extract_description(adapter, pid, window_id, session, st) -> str:
    ax = ax_text(pid, window_id, session)
    outline = st.get("outline", "") or ""
    return adapter.extract_description(ax, outline, st.get("refs", []))


def click_card(adapter, args, target, tab, session, card):
    """Click a card via its CDP ref, or via the native AX element_token."""
    if card.ref:
        call("browser_click", {"session": session, "target_id": target,
                               "tab_id": tab, "ref": card.ref,
                               "input_route": "dom_event"})
    elif card.element_token:
        call("click", {"pid": args.pid, "window_id": args.win,
                       "element_token": card.element_token, "session": session})
    else:
        return False
    return True


def scroll_list(target: str, tab: str, session: str, delta_y: int = 600) -> dict:
    """Scroll the job-card list via CDP wheel over the list area.


    The card list is a nested scrollable region (left pane on all three sites).
    We wheel over a point in that list; the renderer hit-tests and advances the
    virtualized list, loading more cards.

    """
    return call("browser_pointer", {
        "session": session, "target_id": target, "tab_id": tab,
        "action": "scroll", "delta_y": delta_y,
        "x": 300, "y": 500, "input_route": "trusted",
    })


def job_url(adapter, st: dict, query: str, location: str) -> str:
    """Best-effort canonical job URL for the currently-open card.


    LinkedIn exposes currentJobId in page.url (-> /jobs/view/<id>). Indeed and
    PNet open the job in a pane without a URL change, so fall back to the
    site's search URL (a useful clickable entry point, not the exact posting).

    """
    page_url = (st.get("page") or {}).get("url", "") or ""
    m = CURID_RE.search(page_url)
    if m:
        return f"https://www.linkedin.com/jobs/view/{m.group(1)}"
    # Fall back to the site's search URL as a clickable reference.
    try:
        from sites.base import window_to_days
        days = window_to_days(os.environ.get("JOBS_WINDOW", "")) if os.environ.get("JOBS_WINDOW", "") else 7
        return adapter.search_url(query, location, days)
    except Exception:
        return page_url or ""


# ---- main -------------------------------------------------------------------


def main() -> int:
    ap = argparse.ArgumentParser(description="Multi-site job extractor")
    ap.add_argument("site")
    ap.add_argument("session")
    ap.add_argument("target")
    ap.add_argument("tab")
    ap.add_argument("pid", type=int)
    ap.add_argument("win", type=int)
    ap.add_argument("--query", default=os.environ.get("JOBS_QUERY", "software engineer"))
    ap.add_argument("--location", default=os.environ.get("JOBS_LOCATION", "Cape Town"))
    ap.add_argument("--window", default=os.environ.get("JOBS_WINDOW", ""),
                    help="recency window: 2d / 1w / 1m (or days); overrides --days")
    ap.add_argument("--days", type=int, default=int(os.environ.get("JOBS_DAYS", "7")),
                    help="recency in days (legacy; prefer --window)")
    ap.add_argument("--max-jobs", type=int, default=int(os.environ.get("JOBS_MAX", "25")))
    ap.add_argument("--save", default=os.environ.get("JOBS_SAVE", str(OUT)))
    ap.add_argument("--scored", action="store_true",
                    default=os.environ.get("JOBS_SCORED", "") == "1",
                    help="run the AI matcher on each job during scrape")
    args = ap.parse_args()

    from sites.base import window_to_days
    days = window_to_days(args.window) if args.window.strip() else args.days

    adapter = get_adapter(args.site)

    # Per-site page size for the pagination `start`/`page` offset.
    PAGE_SIZE = {"linkedin": 25, "indeed": 15, "pnet": 1}
    page_size = PAGE_SIZE.get(adapter.name, 25)

    save = Path(args.save)
    jobs, seen_ids = [], set()
    if save.exists():
        try:
            jobs = json.loads(save.read_text())
            seen_ids = {j.get("_uid") for j in jobs if j.get("_uid")}
        except Exception:
            jobs = []

    def base_url(offset: int) -> str:
        u = adapter.search_url(args.query, args.location, days, offset)
        return re.sub(r"\([^)]*date[^)]*\)", "", u)

    collected_total = 0
    offset = 0
    while collected_total < args.max_jobs and offset < args.max_jobs * page_size:
        url = base_url(offset)
        print(f"[{adapter.display}] navigate: {url[:90]}")
        call("browser_navigate", {"session": args.session, "target_id": args.target,
                                  "tab_id": args.tab, "url": url})
        time.sleep(5)
        st = snap(args.target, args.tab, args.session)
        target, tab = rebind(st, args.target, args.tab)

        cards, mode = discover_cards(adapter, target, tab, args.session,
                                     args.pid, args.win, args.max_jobs)
        print(f"[{adapter.display}] {len(cards)} visible cards ({mode}) "
              f"-> {[c.label[:20] for c in cards[:6]]}")
        if not cards:
            break

        done_labels = set()
        no_progress = 0
        while no_progress < 8:
            if mode == "refs":
                st = snap(target, tab, args.session)
                target, tab = rebind(st, target, tab)
                fresh = cards_from(adapter, st)
            else:
                fresh = ax_cards_from(adapter, args.pid, args.win, args.session)
            card = next((c for c in fresh if c.label not in done_labels), None)
            if not card:
                # scroll to reveal more cards on this page, then retry
                scroll_list(target, tab, args.session)
                time.sleep(2.0)
                no_progress += 1
                continue
            no_progress = 0
            done_labels.add(card.label)
            idx = collected_total
            collected_total += 1
            if collected_total > args.max_jobs:
                break

            uid = f"{adapter.name}:{card.title[:50]}|{card.company}"
            if uid in seen_ids:
                print(f"  [{idx}] already captured: {card.title[:36]}")
                continue

            num = f"  [{idx}] {card.title[:34]:34s} @ {card.company[:20]}"
            ok = False
            for _ in range(2):
                if not click_card(adapter, args, target, tab, args.session, card):
                    print(f"{num} | click FAILED (no ref/token)")
                    break
                time.sleep(1.8)
                st = snap(target, tab, args.session)
                target, tab = rebind(st, target, tab)
                desc = extract_description(adapter, args.pid, args.win,
                                           args.session, st)
                if desc:
                    ok = True
                    break
            if not ok:
                print(num + " | desc=FAILED")
                continue

            posted = card.posted or ""
            age_days = adapter.posted_days(posted)
            if args.days and age_days is not None and age_days > args.days:
                print(f"{num} | {posted} ({age_days}>={args.days}d) skipped recency")
                continue

            url = job_url(adapter, st, args.query, args.location)
            fields = {"_site": adapter.name, "_uid": uid, "company": card.company,
                      "title": card.title, "location": card.location,
                      "posted": posted, "snippet": desc, "url": url}
            if args.scored:
                print(f"{num} | scoring...", end=" ", flush=True)
                match = score_job(fields)
                if match is not None:
                    best = max(v["score"] for v in match.values())
                    fields["match"] = match
                    print(f"best={best}", end=" " )
            jobs.append(fields)
            seen_ids.add(uid)
            print(f"{num} | desc={len(desc)}ch | {posted or 'no-age'}"
                  + (" | ★ kept" if age_days is not None else ""))
            save.write_text(json.dumps(jobs, ensure_ascii=False, indent=2))
            time.sleep(0.5)

        offset += page_size

    clean = [{k: v for k, v in j.items() if k != "_uid"} for j in jobs]
    save.write_text(json.dumps(clean, ensure_ascii=False, indent=2))
    print(f"\nWrote {len(clean)} jobs to {save}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
