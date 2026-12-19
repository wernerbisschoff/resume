#!/usr/bin/env python3
"""Build a searchable keyword profile from the shared career data.

Reads content/career.json.
Emits one keyword set per CV variant (general, systems, infrastructure).
"""

from __future__ import annotations

import json
import random
import re
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
CONTENT = REPO / "content"

SPLIT_RE = re.compile(r"[()/&\-:]", re.IGNORECASE)


# Function words that add no signal. A single-word term that is a stop word is
# dropped; an n-gram containing a stop word is dropped.
STOP_WORDS = {
    "a", "an", "the", "and", "or", "but", "for", "with", "via", "own",
    "to", "of", "in", "on", "at", "our", "your", "my", "is", "are",
    "be", "by", "as", "it", "its", "you", "i", "what", "who",
    "when", "where", "which", "had", "have", "has", "was", "were", "will",
    "would", "can", "could", "should", "may", "might", "all", "any", "both",
    "each", "few", "more", "most", "other", "some", "such", "no", "nor",
    "not", "only", "once", "so", "than", "too", "very", "do", "does",
    "did", "from", "out", "off", "up", "down", "if", "then",
    "there", "here", "about", "also", "make", "makes", "new", "build",
    "builds", "use", "uses", "using", "help", "helping", "work", "works",
    "working", "require", "requires", "good", "items", "within", "across",
    "under", "upon", "through", "plus", "based", "key", "strong", "role",
    "well", "like", "way", "important", "project", "projects", "engineer",
    "engineers", "software", "system", "systems", "team", "teams", "part",
    "years", "year", "experience", "able", "allow", "allows", "needs", "need",
    "ensures", "ensure", "allowing", "supporting", "support", "provides",
    "provide", "providing", "handle", "handling", "capable", "person",
    "people", "group",
}
def _normalize(text: str) -> str:
    return text.strip().lower()


def _stem_terms(text: str) -> set[str]:
    """Expand a skill string into low-context matchable keywords."""
    text = _normalize(text)
    terms: set[str] = set()

    def _keep(base: str) -> bool:
        base = base.strip()
        if not base or len(base) < 2:
            return False
        toks = base.split()
        # drop single stop words and any n-gram containing a stop word
        return not any(t in STOP_WORDS for t in toks)

    # The whole text counts, if not pure stop words.
    if _keep(text):
        terms.add(text)
    for chunk in SPLIT_RE.split(text):
        if _keep(chunk):
            terms.add(chunk)
    # Multi-word phrases (2 and 3 gram) for fuzzy phrase matching later.
    words = [w.strip() for w in re.findall(r"[a-z0-9+#.]+\s*", text) if w.strip()]
    for n in (2, 3):
        for i in range(len(words) - n + 1):
            gram = " ".join(words[i : i + n])
            if _keep(gram):
                terms.add(gram)
    return terms


def _load_career() -> dict:
    return json.loads((CONTENT / "career.json").read_text())


def _all_variants(terms: set[str]) -> dict[str, set[str]]:
    return {variant: set(terms) for variant in ("general", "systems", "infrastructure")}


def _load_skill_terms() -> dict[str, set[str]]:
    data = _load_career()
    terms: set[str] = set()
    for group in data.get("skills", []):
        for item in group.get("items", []):
            terms.update(_stem_terms(item))
    return _all_variants(terms)


def _load_experience_terms() -> dict[str, set[str]]:
    data = _load_career()
    terms: set[str] = set()
    for entry in data.get("employment", []) + data.get("independent", []):
        for field in ("role", "name", "status_note", "category_label"):
            value = entry.get(field)
            if value:
                terms.update(_stem_terms(value))
        for highlight in entry.get("highlights", []):
            terms.update(_stem_terms(highlight.get("text", "")))
    return _all_variants(terms)


def _load_project_terms() -> dict[str, set[str]]:
    return _load_experience_terms()


def build_profile() -> dict[str, set[str]]:
    """Merge all sources into a normalized term set per variant."""
    profile: dict[str, set[str]] = {variant: set() for variant in ("general", "systems", "infrastructure")}
    for src in (_load_skill_terms(), _load_experience_terms(), _load_project_terms()):
        for variant in profile:
            profile[variant] |= src.get(variant, set())
    return profile


def _short_sample(terms: set[str], k: int = 40) -> list[str]:
    sample = random.sample(sorted(terms), min(k, len(terms)))
    return sample


if __name__ == "__main__":
    profile = build_profile()
    for variant, terms in profile.items():
        print(f"\n# {variant} — {len(terms)} terms")
        print("  " + ", ".join(_short_sample(terms)))
