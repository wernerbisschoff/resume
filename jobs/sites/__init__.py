#!/usr/bin/env python3
"""Site adapter registry for the CV-job scraper."""

from __future__ import annotations

from typing import Dict

from .base import Card, SiteAdapter
from .indeed import IndeedAdapter
from .linkedin import LinkedInAdapter
from .pnet import PNetAdapter

ADAPTERS: Dict[str, SiteAdapter] = {
    a.name: a for a in (LinkedInAdapter(), IndeedAdapter(), PNetAdapter())
}


def get_adapter(name: str) -> SiteAdapter:
    try:
        return ADAPTERS[name.lower()]
    except KeyError:
        raise ValueError(f"unknown site {name!r}; choose from {sorted(ADAPTERS)}")


__all__ = ["Card", "SiteAdapter", "ADAPTERS", "get_adapter"]
