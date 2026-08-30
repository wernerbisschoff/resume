#!/usr/bin/env python3
"""Resolve the cua-driver bind ids (session/target/tab/pid/window_id) for a site.

The orchestrator (drive_extract.py) needs six ids that were previously typed by
hand from a live browser session. This helper derives them from cua-driver so
the mise task is hands-off:

  1. session  -> start_session (a fresh id per run, overridable via JOBS_SESSION)
  2. pid + window_id -> list_windows, filtering to a Chrome window whose title
                        contains the site token. Chrome reports empty titles for
                        background windows, so when no title matches we fall back
                        to the frontmost on-current-Space Chrome window.
  3. target_id + tab_id -> get_browser_state in bind mode (pid + window_id).
                        If the daemon has no DevTools endpoint yet, we call
                        browser_prepare (existing_profile) first; it drives the
                        one-time chrome://inspect remote-debugging toggle.

Outputs one line of shell assignments for the task to source:
  JOBS_SESSION=... JOBS_TARGET=... JOBS_TAB=... JOBS_PID=... JOBS_WINDOW_ID=...

Any id already in the environment is kept verbatim and not re-derived.
"""

from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys
import time
from pathlib import Path

from sites import get_adapter

DRIVER = Path.home() / ".local/bin/cua-driver"

# Title token used to identify a site's window. The full hostname rarely shows
# in a Chrome window title, so we match a short, site-specific token.
TOKEN = {
    "linkedin": "linkedin",
    "indeed": "indeed",
    "pnet": "pnet",
}

# Allowed Chromium-family app names (list_windows `app_name`).
BROWSER_APPS = ("Google Chrome", "Chromium", "Brave Browser", "Microsoft Edge")


def call(name: str, args: dict) -> dict:
    cmd = [str(DRIVER), "call", name, json.dumps(args)]
    p = subprocess.run(cmd, capture_output=True, text=True, check=False)
    try:
        return json.loads(p.stdout)
    except Exception:
        return {"_raw": p.stdout[:400], "_err": p.stderr[:400]}


def env(name: str) -> str:
    return os.environ.get(name, "").strip()


def _windows() -> list:
    d = call("list_windows", {})
    windows = d.get("windows") or d.get("structuredContent", {}).get("windows") or []
    if not windows:
        try:
            windows = json.loads(d.get("_raw") or "[]")
        except Exception:
            windows = []
    if not isinstance(windows, list):
        windows = []
    return windows


def start_session() -> str:
    existing = env("JOBS_SESSION")
    if existing:
        return existing
    sid = f"jobs-{int(time.time())}"
    d = call("start_session", {"session": sid})
    if d.get("refusal"):
        return sid
    return d.get("session") or sid


def _browser_windows() -> list:
    out = []
    for w in _windows():
        app = (w.get("app_name") or w.get("app") or "").lower()
        if any(b.lower() in app for b in BROWSER_APPS):
            out.append(w)
    return out


def _frontmost(windows: list) -> dict:
    """Pick the best content window: titled > on-current-space > z_index."""
    def key(w):
        titled = 1 if (w.get("title") or "").strip() else 0
        on_screen = 1 if w.get("on_current_space") is True else 0
        z = w.get("z_index")
        z = z if isinstance(z, int) else -1
        return (titled, on_screen, z)
    return max(windows, key=key) if windows else {}


def find_window(site: str) -> tuple[int, int]:
    pid = env("JOBS_PID")
    window_id = env("JOBS_WINDOW_ID")
    if pid and window_id:
        return int(pid), int(window_id)

    token = TOKEN[site]
    browsers = _browser_windows()
    if not browsers:
        raise SystemExit("no Chrome/Chromium window found; open Chrome, then re-run.")

    # Prefer a titled window matching the site token; else the best content
    # window (titled > on-current-space > z_index). drive_extract navigates
    # whatever window we give it.
    titled = [w for w in browsers if token in (w.get("title") or "").lower()]
    if len(titled) == 1:
        w = titled[0]
    elif len(titled) > 1:
        w = _frontmost(titled)
    else:
        w = _frontmost(browsers)

    pid = int(w.get("pid") or env("JOBS_PID") or 0)
    wid = int(w.get("window_id") or env("JOBS_WINDOW_ID") or 0)
    if not pid or not wid:
        raise SystemExit("matched window lacks pid/window_id; set them explicitly")
    return pid, wid


def bind(pid: int, window_id: int, session: str) -> tuple[str, str]:
    """Derive target_id + tab_id via get_browser_state bind mode."""
    target = env("JOBS_TARGET")
    tab = env("JOBS_TAB")
    if target and tab:
        return target, tab

    d = call("get_browser_state", {
        "pid": pid, "window_id": window_id, "session": session,
        "snapshot_format": "semantic_v2",
    })

    # Retriable bind failures: no endpoint yet, or the endpoint/window drifted
    # after a previous site navigated. Re-prepare and rebind in both cases.
    for _ in range(2):
        code = _refusal_code(d)
        if code in ("browser_requires_setup", "browser_binding_stale", "browser_reconnect_exhausted"):
            _prepare(pid, window_id, session)
            time.sleep(2.0)
            d = call("get_browser_state", {
                "pid": pid, "window_id": window_id, "session": session,
                "snapshot_format": "semantic_v2",
            })
        else:
            break

    if d.get("refusal") or d.get("status") == "refused":
        raise SystemExit(
            "get_browser_state refused to bind: "
            f"{d.get('refusal', {}).get('message', d)}"
        )

    target = d.get("target_id") or env("JOBS_TARGET")
    tabs = d.get("tabs") or []
    tab = d.get("tab_id") or (tabs[0].get("tab_id") if tabs else "") or env("JOBS_TAB")
    if not target or not tab:
        raise SystemExit("could not derive target_id/tab_id; set them explicitly")
    return target, tab


def _refusal_code(d: dict) -> str:
    r = d.get("refusal") or {}
    return r.get("code", "") if isinstance(r, dict) else ""


def _prepare(pid: int, window_id: int, session: str) -> None:
    d = call("browser_prepare", {
        "pid": pid, "window_id": window_id, "session": session,
        "strategy": {"kind": "existing_profile"},
    })
    if d.get("refusal") or d.get("status") == "refused":
        code = _refusal_code(d)
        msg = d.get("refusal", {}).get("message", d)
        raise SystemExit(
            f"browser_prepare failed ({code}): {msg}\n"
            "Chrome's remote-debugging toggle may need a one-time manual step: "
            "open chrome://inspect in the target window, tick 'Enable Port Forwarding'"
            " or restart Chrome once the toggle is set, then re-run."
        )



def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("site")
    args = ap.parse_args()

    adapter = get_adapter(args.site)
    session = start_session()
    pid, window_id = find_window(adapter.name)
    target, tab = bind(pid, window_id, session)

    print(
        f"JOBS_SESSION={session} "
        f"JOBS_TARGET={target} "
        f"JOBS_TAB={tab} "
        f"JOBS_PID={pid} "
        f"JOBS_WINDOW_ID={window_id}"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
