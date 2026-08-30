#!/usr/bin/env python3
"""Site adapters: uniform interface to scrape a jobs site through cua-driver.

Each adapter turns a snapshot/ref model and the window AX text into:

  search(site)  -> build the search-results URL (recency applied)
  cards(refs)   -> list of card refs on the results page
  title/company/location(desc) -> parse a card's visible label
  description(ax or outline)   -> full description text for the selected job
  posted_days(desc)            -> coarse posting age in days (for the 7-day gate)

The orchestrator (drive_extract.py) owns the cua-driver calls and the re-snapshot
before each click; adapters stay pure-ish (no browser I/O) so they are easy to
test in isolation.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any, List, Optional


@dataclass
class Card:
    """A job card captured from the results page."""

    ref: str
    label: str
    title: str = ""
    company: str = ""
    location: str = ""
    posted: str = ""  # raw posting age text, e.g. "1 week ago"
    element_token: str = ""  # native AX element token, for AX-mode clicks
    element_index: int = 0

    @property
    def denoise(self) -> str:
        return re_sub_ws(self.label)


def re_sub_ws(s: str) -> str:
    return " ".join((s or "").split())


class SiteAdapter:
    """Base contract. Subclasses fill the site-specific pieces."""

    #: machine name used in filenames / CLI (linkedin, indeed, pnet)
    name = "base"
    #: display name for logs
    display = "Base"

    # -- search -------------------------------------------------------------
    def search_url(self, query: str, location: str, days: int) -> str:
        raise NotImplementedError

    # -- card discovery ------------------------------------------------------
    def is_card(self, ref: dict) -> bool:
        """Return True when a snapshot ref is a job card (not nav/menu noise)."""
        raise NotImplementedError


    def ax_is_card(self, element: dict):
        """Optional: is an AX element a job card? None = rely on CDP refs mode."""
        return None

    def parse_card(self, label: str) -> Card:
        raise NotImplementedError

    # -- description ---------------------------------------------------------
    def extract_description(self, ax_text: str, outline: str, refs: list) -> str:
        """Return the selected job's full description.

        Adapt the source: ax_text is the window AX join (multi-tab session), outline
        is the CDP-scoped tab outline, refs is the fresh snapshot's refs.
        """
        raise NotImplementedError

    # -- recency --------------------------------------------------------------
    def posted_days(self, posted_text: str) -> Optional[int]:
        """Best-effort parse of posting age; None when unknown (kept)."""
        return None


def rel_days(text: str) -> Optional[int]:
    """Parse common relative posting-age phrases into whole days.

    Understands: 'X days ago', 'X weeks ago', 'a week ago', 'yesterday',
    'today', '1 month ago', 'just now', 'X hour(s) ago'.
    """
    t = " ".join((text or "").lower().split())
    import re
    m = re.search(r"(\d+)\s+(hour|hours|day|days|week|weeks|week|month|months)", t)
    if m:
        n, unit = int(m.group(1)), m.group(2)
        factor = {"hour": 0, "hours": 0, "day": 1, "days": 1,
                  "week": 7, "weeks": 7, "month": 30, "months": 30}[unit]
        return n * factor
    if re.search(r"\ba week\b|\b1 week\b", t):
        return 7
    if "yesterday" in t:
        return 1
    if "today" in t or "just now" in t or "new" in t:
        return 0
    if re.search(r"\ba few days", t):
        return 2
    return None


def window_to_days(value) -> int:
    """Normalize a human-friendly recency window to whole days.

    Accepts: '2d' / '2 days' / '2'  -> 2
             '1w' / '1 week' / '7'   -> 7
             '1m' / '1 month' / '30' -> 30
    Also a bare unit word: 'day', 'week', 'month'.
    Raises ValueError when the input is unparseable.
    """
    import re
    if value is None or str(value).strip() == "":
        raise ValueError("empty recency window")
    t = str(value).strip().lower()
    unit = {"d": 1, "day": 1, "days": 1,
            "w": 7, "week": 7, "weeks": 7,
            "m": 30, "mo": 30, "month": 30, "months": 30}
    if t in unit:  # bare word: 'week', 'month'
        return unit[t]
    m = re.fullmatch(r"(\d+)\s*([a-z]*)", t)
    if not m:
        raise ValueError(f"unrecognized recency window: {value!r}")
    n = int(m.group(1))
    if m.group(2) == "":
        return n
    if m.group(2) not in unit:
        raise ValueError(f"unknown recency unit: {m.group(2)!r}")
    return n * unit[m.group(2)]
