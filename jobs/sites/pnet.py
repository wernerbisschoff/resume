#!/usr/bin/env python3
"""PNet.co.za adapter. Search box -> Find Jobs -> results list."""

from __future__ import annotations

import re
from typing import Optional

from .base import Card, SiteAdapter, rel_days


class PNetAdapter(SiteAdapter):
    name = "pnet"
    display = "PNet"

    # PNet has no precise URL recency filter, but its results page exposes a
    # real sort-by-date URL: ?sort=2&action=sort_publish (declared in the page's
    # own JSON as 'sorting': [{name:date, url:...?sort=2&action=sort_publish...}]).
    # Newest-first ordering + the card's posted-age text is how the window is
    # enforced: drive_extract sorts by date, then match_jobs drops anything older.

    def search_url(self, query: str, location: str, days: int, offset: int = 0):

        base = "https://www.pnet.co.za/jobs/" + urlenc(query)
        if not days:
            return base
        url = base + "?sort=2&action=sort_publish&searchOrigin=membersarea"
        if offset:
            url += f"&page={offset}"
        return url

    def is_card(self, ref: dict) -> bool:
        name = (ref.get("name") or "").strip()
        role = (ref.get("role") or "").strip()
        if role != "button":
            return False
        low = name.lower()
        if low in ("find jobs", "save job", "clear input", "date posted",
                   "work from home options", "job type", "salary", "industry",
                   "location", "employment level", "show more results",
                   "sign in", "search by company"):
            return False
        if "job alert" in low or "by email" in low:
            return False
        if low.startswith(("http", "upload_za", "coretwentyfive", "sign")):
            return False
        return len(name.split()) >= 5 and (" " in name)

    def parse_card(self, label: str) -> Card:
        name = label.strip()
        head = _strip_description_tail(name)
        parts = head.split()
        if not parts:
            return Card(ref="", label=name)
        company = _leading_company(parts)
        title, location = _header_after_company(parts, company, name)
        return Card(ref="", label=name, title=title, company=company,
                    location=location, posted=_post_fragment(name))

    def extract_description(self, ax_text: str, outline: str, refs: list) -> str:
        for source in (ax_text, outline):
            for marker in ("Job Description", "Description", "Requirements"):
                i = source.lower().find(marker.lower())
                if i >= 0:
                    seg = source[i + len(marker): i + len(marker) + 7000]
                    cleaned = " ".join(seg.split())
                    if len(cleaned) > 120:
                        return cleaned[:6000]
        return ""

    def posted_days(self, posted_text: str) -> Optional[int]:
        t = " ".join((posted_text or "").lower().split())
        if "1 week" in t or "last week" in t:
            return 1
        if "2 weeks" in t:
            return 14
        if "3 weeks" in t:
            return 21
        if "1 month" in t or "month" in t:
            return 30
        if "today" in t or "new" in t:
            return 0
        m = re.search(r"(\d+)\s+days?", t)
        if m:
            return int(m.group(1))
        return rel_days(t)


# ---- PNet card-header parsing helpers ----------------------------------------

def _strip_description_tail(name: str) -> str:
    lower = name.lower()
    for marker in (" show more", "show more", " show cover letter", " expand"):
        i = lower.find(marker)
        if i > 0:
            return name[:i].rstrip()
    m = re.search(r"\d+\s*(hours?|days?|weeks?)\s+ago|\b(today)\b", lower)
    if m:
        return name[:m.start()].rstrip()
    parts = re.split(r"\s{2,}", name)
    return parts[0].strip()


def _leading_company(parts: list) -> str:
    txt = " ".join(parts)
    for n in (3, 2, 1):
        cand = " ".join(parts[:n])
        if cand and txt.count(cand) > 1:
            return cand
    return parts[0] if parts else ""


def _header_after_company(parts: list, company: str, full: str) -> tuple:
    n = len(company.split())
    rem = parts[n:]
    if not rem:
        return full, ""
    joined = " ".join(rem)
    nxt = joined.lower().find(company.lower())
    if nxt > 0:
        title = joined[:nxt].strip()
        rest = joined[nxt + len(company):].strip()
        loc = _find_loc(rest) or rest
        return (title or full), loc
    loc = _find_loc(joined)
    if loc:
        li = joined.find(loc)
        return (joined[:li].strip() or full), loc
    return joined, ""


def _post_fragment(name: str) -> str:
    m = re.search(r"(\d+\s*(?:hours?|days?|weeks?)\s*ago|today|new job)",
                  name, re.IGNORECASE)
    return m.group(1) if m else ""


# description prose starts with these lead words after the location fragment
_DESC_START = ("the ", "our ", "we are ", "we're ", "as a ", "join ", "you will ",
               "my ", "this ", "a ")


def _find_loc(text: str) -> str:
    for kw in ("Cape Town", "Johannesburg", "Pretoria", "Durban", "Stellenbosch",
               "Centurion", "Bloemfontein", "Port Elizabeth", "Midrand",
               "Northern Suburbs", "Southern Suburbs", "West Rand", "WC", "GP"):
        i = text.find(kw)
        if i >= 0:
            frag = text[i:]
            lower = frag.lower()
            cut = len(frag)
            for start in _DESC_START:
                j = lower.find(" " + start[:-1], 0)
                k = lower.find(start, 0) if not start.startswith(("a ", "the ")) else -1
                pos = min(j if j >= 0 else 10 ** 9, k if k >= 0 else 10 ** 9)
                if pos < cut:
                    cut = pos
            frag = frag[:cut].strip().rstrip(",")
            return frag if frag else text[i:i + 20].split("  ")[0].strip()
    return ""


def urlenc(s: str) -> str:
    from urllib.parse import quote_plus
    return quote_plus(s or "")
