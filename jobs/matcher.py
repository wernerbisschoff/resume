#!/usr/bin/env python3
"""Shared AI job-vs-CV matcher used by both the scraper and the display tool.

The prompt is ordered so the fixed content (task instructions + candidate CV)
comes first and the per-job content (the single job description) comes last.
This keeps the largest possible stable prefix, which is what prefix/KV caching
keyed on request text would reuse if the transport/provider expose one. It is
not a guarantee: the opencode-go provider over separate `pi -p` processes does
not reuse a cache across calls, but the ordering is still correct for any
provider that does.

Returns, per variant, a dict of the form:
    { "general": {"score": int, "reason": str}, ... }
or None when the model call failed.
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
CONTENT = REPO / "content"

# CV files the model reads to understand the candidate.
PROFILE_FILES = [
    CONTENT / "skills.yaml",
    CONTENT / "experience.yaml",
    CONTENT / "projects.yaml",
]

VARIANTS = ["general", "systems", "infrastructure"]

# Scraped snippets carry page chrome far longer than a real description; cap
# their length to bound prompt size and avoid model-output truncation.
MAX_SNIPPET = 4000


def _read_profile_text() -> str:
    """Return the concatenated CV source as the candidate context."""
    parts = []
    for p in PROFILE_FILES:
        if p.exists():
            parts.append(f"# {p.name}\n{p.read_text()}")
    return "\n\n".join(parts)


def _job_text(job: dict) -> str:
    """Render a job record as a compact text block for the model."""
    title = job.get("title") or ""
    company = job.get("company") or ""
    location = job.get("location") or ""
    snippet = (job.get("snippet") or "").strip()
    if not snippet:
        snippet = "(no description captured)"
    if len(snippet) > MAX_SNIPPET:
        snippet = snippet[:MAX_SNIPPET] + "…"
    return (
        f"Title: {title}\n"
        f"Company: {company}\n"
        f"Location: {location}\n"
        f"Description: {snippet}"
    )


def _prompt(job: dict, variant: str) -> str:
    """Build a prompt with the CV as a stable prefix and the job last."""
    return (
        "You are a senior technical recruiter matching job postings to a "
        "candidate's CV. Be strict: a high score means genuine overlap of "
        "skills and seniority, not shared buzzwords.\n\n"
        "===== CANDIDATE CV =====\n"
        f"{_read_profile_text()}\n"
        "===== END CV =====\n\n"
        f"Evaluate the following job against the candidate CV, focusing on the "
        f"'{variant}' track of the candidate's career.\n\n"
        "===== JOB =====\n"
        f"{_job_text(job)}\n"
        "===== END JOB =====\n\n"
        "Reply with a single JSON object and nothing else, in this shape:\n"
        '{"score": <integer 0-100>, "reason": "<one short sentence>"}\n'
        "The score is an absolute fit (0 = no fit, 100 = ideal). The reason "
        "must name the concrete matching or missing skills."
    )


def _parse_verdict(text: str) -> dict | None:
    """Extract a {score, reason} dict from the model output, tolerating
    prose and fenced code blocks around the JSON."""
    cleaned = text.strip()
    if cleaned.startswith("```"):
        cleaned = cleaned.split("```", 2)[1]
        cleaned = cleaned.lstrip("json").strip()
    try:
        data = json.loads(cleaned)
    except json.JSONDecodeError:
        start = cleaned.find("{")
        end = cleaned.rfind("}")
        if start == -1 or end == -1 or end <= start:
            return None
        try:
            data = json.loads(cleaned[start : end + 1])
        except json.JSONDecodeError:
            return None

    score = data.get("score")
    reason = data.get("reason", "")
    try:
        score = int(score)
    except (TypeError, ValueError):
        return None
    if not (0 <= score <= 100):
        return None
    return {"score": score, "reason": str(reason).strip()}


def _ask_pi(job: dict, variant: str) -> dict | None:
    """Ask pi for a JSON verdict on one job/variant; None on failure."""
    for attempt in range(2):
        try:
            out = subprocess.run(
                ["pi", "-p", _prompt(job, variant)],
                capture_output=True,
                text=True,
                timeout=int(os.environ.get("JOBS_MATCH_TIMEOUT", "180")),
                check=False,
            )
        except (subprocess.TimeoutExpired, FileNotFoundError) as e:
            print(f"  ! pi call failed: {e}", file=sys.stderr)
            return None

        if out.returncode != 0:
            print(f"  ! pi exited {out.returncode}: {out.stderr.strip()[:200]}",
                  file=sys.stderr)
            return None

        verdict = _parse_verdict(out.stdout.strip())
        if verdict is not None:
            return verdict
        # Intermittent truncation may produce unparseable JSON; retry once.
        if attempt == 0:
            print("  (retry)", end=" ", flush=True)

    job_title = (job.get("title") or "")[:40]
    print(f"  ! unparseable output for '{job_title}'", file=sys.stderr)
    return None


def score_job(job: dict) -> dict | None:
    """Score one job against every variant and return the match dict.

    The match dict maps each variant name to its {"score", "reason"} verdict.
    Returns None if every variant's model call failed.
    """
    result = {}
    ok_any = False
    for variant in VARIANTS:
        verdict = _ask_pi(job, variant)
        if verdict is not None:
            result[variant] = verdict
            ok_any = True
    return result if ok_any else None
