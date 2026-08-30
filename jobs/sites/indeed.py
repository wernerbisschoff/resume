#!/usr/bin/env python3
"""Indeed Jobs adapter (za.indeed.com)."""

from __future__ import annotations

import re
from typing import Optional

from .base import Card, SiteAdapter, rel_days


class IndeedAdapter(SiteAdapter):
    name = "indeed"
    display = "Indeed"

    def search_url(self, query: str, location: str, days: int, offset: int = 0) -> str:
        if days < 1:
            raise ValueError("Indeed fromage must be >= 1")
        url = (
            "https://za.indeed.com/jobs"
            f"?q={urlenc(query)}&l={urlenc(location)}&fromage={days}&sort=date"
        )
        if offset:
            url += f"&start={offset}"
        return url

    def is_card(self, ref: dict) -> bool:
        name = (ref.get("name") or "").strip()
        role = (ref.get("role") or "").strip()
        if role != "button":
            return False
        # A job card is exactly a button whose label opens the job detail.
        return name.lower().startswith("full details of")

    def parse_card(self, label: str) -> Card:
        name = re.sub(r"^full details of\s+", "", label.strip(),
                      flags=re.IGNORECASE).strip()
        return Card(ref="", label=name, title=name, company="", location="")

    def extract_description(self, ax_text: str, outline: str, refs: list) -> str:
        for source in (ax_text, outline):
            for marker in ("Job Description", "Job Details", "Full Job Description",
                           "About the Company", "What you'll do", "About the job"):
                i = source.lower().find(marker.lower())
                if i >= 0:
                    seg = source[i + len(marker): i + len(marker) + 7000]
                    cleaned = " ".join(seg.split())
                    if len(cleaned) > 120:
                        # cut at obvious unrelated sections
                        for stop in ("More", "Report job", "Upload your CV",
                                     "Similar jobs", "Page"):
                            j = cleaned.find(stop)
                            if j > 200:
                                cleaned = cleaned[:j]
                                break
                        return cleaned[:6000]
        return _longest_prose(ax_text)

    def posted_days(self, posted_text: str) -> Optional[int]:
        return rel_days(posted_text)


def _longest_prose(text: str, max_len: int = 6000) -> str:
    if not text:
        return ""
    for cut in ("Related searches", "Upload your CV", "People also searched",
                "Suggested for you", "Sign in to save", "Search results page"):
        i = text.find(cut)
        if i > 0:
            text = text[:i]
    parts = re.split(r"\n{2,}", text)
    if parts:
        longest = max((p for p in parts if len(p) > 80), key=len, default="")
        if longest:
            return " ".join(longest.split())[:max_len]
    return ""


def urlenc(s: str) -> str:
    from urllib.parse import quote_plus
    return quote_plus(s or "")
