#!/usr/bin/env python3
"""LinkedIn Jobs adapter."""

from __future__ import annotations

import re
from typing import Optional

from .base import Card, SiteAdapter, rel_days

# LinkedIn `f_TPR` accepts a seconds offset: r86400 = last 24h,
# r604800 = last week, r2592000 = last month. Any whole-day window maps
# to r{seconds}.
class LinkedInAdapter(SiteAdapter):
    name = "linkedin"
    display = "LinkedIn"

    def search_url(self, query: str, location: str, days: int, offset: int = 0) -> str:
        if days < 1:
            raise ValueError("LinkedIn f_TPR needs days >= 1")
        url = (
            "https://www.linkedin.com/jobs/search-results/"
            f"?keywords={urlenc(query)}&location={urlenc(location)}"
            f"&f_TPR=r{days * 86400}&sortBy=DD"
        )
        if offset:
            url += f"&start={offset}"
        return url

    def is_card(self, ref: dict) -> bool:
        name = (ref.get("name") or "").strip()
        role = (ref.get("role") or "").strip()
        low = name.lower()
        if role != "button":
            return False
        if low.startswith(("dismiss", "save the job")):
            return False
        if "how promoted jobs are ranked" in low:
            return False
        # Settled card button reads: <Company> <Location> Dismiss <Title> job <N>
        if "job" not in low or "dismiss" not in low:
            return False
        return True

    def ax_is_card(self, element: dict):
        l = element.get("label") or ""
        role = (element.get("role") or "").lower().replace("ax", "", 1)
        if role != "button" or "(Verified job)" not in l:
            return False
        if l.lower().startswith(("dismiss", "save the job")):
            return False
        return True

    def parse_card(self, label: str) -> Card:
        name = re.sub(r"^(Selected,?\s*)+|\s*\bactively recruiting\b.*$", "",
                      label.strip(), flags=re.IGNORECASE)
        # Format A (single-tab/dedicated window):
        #   <Title> (Verified job) <Company> <Location> Dismiss <Title> job <N>
        m = re.search(r"\s*\(Verified job\)\s*(.*?)\s+Dismiss\s+.*?\bjob\b(.*)$",
                      name, flags=re.IGNORECASE | re.DOTALL)
        if m:
            title = name.split("(")[0].strip()
            title = re.sub(r"^Selected,?\s+", "", title, flags=re.IGNORECASE).strip()
            rest = m.group(1).strip()
            company, location = _split_company_loc(rest)
            return Card(ref="", label=label, title=title, company=company,
                        location=location)
        # Format B (multi-tab settled):
        #   <Company> <Location> Dismiss <Title> job <N>
        m = re.search(r"^(.*?)\s+Dismiss\s+(.*?)\s+job\b(.*)$",
                      name, flags=re.IGNORECASE | re.DOTALL)
        if not m:
            return Card(ref="", label=name, title=name.strip())
        head = m.group(1).strip()
        title = m.group(2).strip()
        company, location = _split_company_loc(head)
        return Card(ref="", label=label, title=title, company=company,
                    location=location)

    def extract_description(self, ax_text: str, outline: str, refs: list) -> str:
        # The description body follows LinkedIn's "About the job" label.
        for source in (ax_text, outline):
            body = _after_marker(source, "About the job")
            if body:
                return " ".join(body.split())[:6000]
        return ""

    def posted_days(self, posted_text: str) -> Optional[int]:
        return rel_days(posted_text)


def _split_company_loc(rest: str) -> tuple:
    """Split a LinkedIn header line into (company, location)."""
    loc_m = None
    for kw in ("Cape Town", "Stellenbosch", "Johannesburg", "Pretoria",
               "Durban", "Remote", "City of"):
        i = rest.find(kw)
        if i >= 0:
            loc_m = rest[i:]
            break
    if loc_m:
        loc = re.sub(r"\s+\((Hybrid|On-site|Remote)\).*$", "", loc_m,
                     flags=re.IGNORECASE).strip()
        company = rest[: rest.find(loc_m)].strip()
        return company, loc
    return rest, ""


def _after_marker(text: str, marker: str) -> str:
    # Take from the SECOND occurrence (first is the section label) onward.
    start = 0
    for _ in range(2):
        i = text.find(marker, start)
        if i < 0:
            return ""
        start = i + len(marker)
    body = text[start : start + 7000]
    for stop in ("Show match details", "How to Apply", "More options",
                 "About the company", "Full job description", "Similar jobs",
                 "Saved", "Filter by", "Dismiss"):
        idx = body.find(stop)
        if idx > 200:
            body = body[:idx]
            break
    return body


def urlenc(s: str) -> str:
    from urllib.parse import quote_plus
    return quote_plus(s or "")
