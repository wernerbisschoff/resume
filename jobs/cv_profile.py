#!/usr/bin/env python3
"""Build a searchable keyword profile from the CV YAML data layer.

Reads content/skills.yaml, content/experience.yaml, content/projects.yaml.
Emits one keyword set per CV variant (general, systems, infrastructure).
"""

from __future__ import annotations

import random
import re
import sys
from pathlib import Path
from typing import Dict, List, Set

try:
    import yaml
except ImportError:
    sys.exit("PyYAML is required. Install with: pip install pyyaml")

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


def _stem_terms(text: str) -> Set[str]:
    """Expand a skill string into low-context matchable keywords."""
    text = _normalize(text)
    terms: Set[str] = set()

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


def _load_skill_terms() -> Dict[str, Set[str]]:
    data = yaml.safe_load((CONTENT / "skills.yaml").read_text())
    variant_terms: Dict[str, Set[str]] = {
        "general": set(),
        "systems": set(),
        "infrastructure": set(),
    }
    for row in data:
        variant = row.get("variant", "general")
        for item in row.get("items", []):
            variant_terms.setdefault(variant, set()).update(_stem_terms(item))
    return variant_terms


def _load_experience_terms() -> Dict[str, Set[str]]:
    data = yaml.safe_load((CONTENT / "experience.yaml").read_text())
    variant_terms: Dict[str, Set[str]] = {
        "general": set(),
        "systems": set(),
        "infrastructure": set(),
    }
    for job in data:
        for bullet in job.get("bullets", []):
            variant = bullet.get("variant", "general")
            # shared bullets apply to every variant
            target = ("general", "systems", "infrastructure") if variant == "shared" else (variant,)
            for v in target:
                variant_terms[v].update(_stem_terms(bullet.get("text", "")))
        for tg in job.get("variant_tags", []):
            variant_terms[tg].add(_normalize(job.get("role", {}).get(tg, "")))
    return variant_terms


def _load_project_terms() -> Dict[str, Set[str]]:
    data = yaml.safe_load((CONTENT / "projects.yaml").read_text())
    terms = {"general": set(), "systems": set(), "infrastructure": set()}
    for proj in data:
        desc = proj.get("description", "")
        for tech in proj.get("technologies", []):
            terms["general"].update(_stem_terms(tech))
            terms["systems"].update(_stem_terms(tech))
            terms["infrastructure"].update(_stem_terms(tech))
    return terms


def build_profile() -> Dict[str, Set[str]]:
    """Merge all sources into a normalized term set per variant."""
    profile: Dict[str, Set[str]] = {
        "general": set(),
        "systems": set(),
        "infrastructure": set(),
    }
    for src in (_load_skill_terms(), _load_experience_terms(), _load_project_terms()):
        for variant in profile:
            profile[variant] |= src.get(variant, set())
    return profile


def _short_sample(terms: Set[str], k: int = 40) -> List[str]:
    sample = random.sample(sorted(terms), min(k, len(terms)))
    return sample


if __name__ == "__main__":
    profile = build_profile()
    for variant, terms in profile.items():
        print(f"\n# {variant} — {len(terms)} terms")
        print("  " + ", ".join(_short_sample(terms)))
