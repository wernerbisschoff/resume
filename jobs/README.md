# Multi-site Job Scraper + CV Matcher

Drive your logged-in Chrome with **cua-driver** to scrape **LinkedIn, Indeed and
PNet**, restricted to the **past 7 days**, then rank results against your CV
(`content/career.json`).

## Status

| Piece | State |
| --- | --- |
| cua-driver | installed (0.19.3) |
| macOS permissions | Accessibility ✅, Screen Recording ✅ |
| driver daemon | running (`serve --grant existing-profile`) |
| LinkedIn adapter | working (dedicated single-tab window) |
| Indeed adapter | working (`za.indeed.com`) |
| PNet adapter | working (`pnet.co.za`) |
| 7-day recency | LinkedIn f_TPR=r604800 · Indeed fromage=7 · PNet posted-age parse |

## How it works

1. cua-driver attaches to your logged-in Chrome windows.
2. `jobs/drive_extract.py` opens each site's **search-results URL** with the
   query, Cape Town location, and the 7-day filter, then clicks each job card
   and captures the full description.
3. `jobs/match_jobs.py` scores each job against three CV profiles
   (`general`, `systems`, `infrastructure`) and ranks them, dropping any job
   known to be older than 7 days.

### Why three adapters
Each site exposes cards differently, so each has a small adapter in
`jobs/sites/`:

- **Indeed / PNet**: cards are CDP snapshot refs (clicked by `ref`).
- **LinkedIn**: cards are only reliably visible in the native **AX tree**, and
  full descriptions require LinkedIn to be the *only/visible tab*. So LinkedIn
  runs in its own dedicated Chrome window (see below).

## Setup (one-time)

```bash
/bin/bash -c "$(curl -fsSL https://cua.ai/driver/install.sh)"
open -n -g -a CuaDriver --args serve --grant existing-profile
~/.local/bin/cua-driver permissions grant   # Accessibility + Screen Recording
```

Open Chrome and log in to LinkedIn, Indeed, PNet.

## Capture jobs

The bind ids (session/target/tab/pid/window_id) are resolved automatically by
`jobs/resolve_session.py`; `drive_extract.py` navigates each site's search URL,
so no manual ids or window setup are needed beyond having Chrome open.

```bash
mise run jobs-extract-all              # scrape linkedin + indeed + pnet in sequence
SITE=pnet mise run jobs-extract        # scrape one site only
JOBS_WINDOW=2d mise run jobs-extract-all
```

### One-time prerequisite: approve Chrome remote debugging

On Chrome 136+ the only sanctioned way to attach to a real profile is the
`chrome://inspect` remote-debugging toggle. `browser_prepare` drives this and,
on first use, Chrome shows an "Allow remote debugging?" consent sheet. Approve
it once (click Allow). The toggle then persists; later runs need no consent.
If binding ever fails with `browser_reconnect_exhausted`, restart Chrome so it
rewrites `DevToolsActivePort` fresh, then re-run.

## Quick run via mise

These tasks are defined in the repo root `.mise.toml`.

```bash
mise run jobs-match                     # rank scraped jobs (window: 2d / 1w / 1m)
mise run jobs-view                       # show scraped jobs as a table
mise run jobs-clean                     # remove scraper bytecode
mise run jobs-extract                   # scrape one site (auto-resolves bind ids)
mise run jobs-extract-all               # scrape all three sites in sequence
```

### Choosing the recency window

Set `JOBS_WINDOW` (or `--window`) to one of `2d`, `1w`, `1m` — or any whole-day
value like `3d`, `14` (days), `"2 days"`. Default is `1w`.

```bash
JOBS_WINDOW=2d mise run jobs-match      # keep jobs from the last 2 days
JOBS_WINDOW=1w mise run jobs-match      # last week
JOBS_WINDOW=1m mise run jobs-match      # last month
```

The window maps to each site's own date filter at scrape time
(`jobs-extract`):

| Site | Mechanism | 1d | 2d | 1w | 1m |
| --- | --- | --- | --- | --- | --- |
| LinkedIn | `f_TPR=r{seconds}` | `r86400`* | `r172800` | `r604800` | `r2592000` |
| Indeed | `fromage={days}` | `fromage=1` | `fromage=2` | `fromage=7` | `fromage=30` |
| PNet | sort by Date | `sort=2&action=sort_publish` | same | same | same |

\* LinkedIn's UI dropdown only offers 24 hours / week / month, but the `f_TPR`
URL honors exact second-offsets (e.g. `r172800` = 48 h). If you prefer the UI
presets, use exactly `1d` / `1w` / `1m`. PNet has no URL recency filter, so we
sort by Date (verified in the page's embedded JSON) and `jobs-match` drops any
card whose posted-age is known and older than the window.

The bind ids are auto-resolved; you only need to set `SITE` (default `linkedin`)
and the optional recency/query overrides:

```bash
JOBS_QUERY="software engineer" JOBS_WINDOW=1w SITE=linkedin mise run jobs-extract
```

`--window` / `--query` / `--location` / `--save` still fall back to the
`JOBS_WINDOW`, `JOBS_QUERY`, `JOBS_LOCATION`, `JOBS_SAVE` environment variables.
If you want to override a specific auto-resolved id (e.g. when multiple windows
match), set `JOBS_PID` / `JOBS_WINDOW_ID` / `JOBS_TARGET` / `JOBS_TAB` /
`JOBS_SESSION` explicitly — they are kept verbatim when present.

### Indeed / PNet (cards come from the CDP snapshot)
```bash
SITE=indeed JOBS_QUERY="software engineer" JOBS_WINDOW=1w mise run jobs-extract
SITE=pnet   JOBS_QUERY="software engineer" JOBS_WINDOW=2d mise run jobs-extract
```

### LinkedIn (works in the shared loop too)
LinkedIn now extracts descriptions via the same `find_window` + navigate +
click + extract flow as Indeed/PNet. No dedicated window is required; the
remote-debugging consent sheet is approved once, after which everything is
automatic:

```bash
SITE=linkedin JOBS_WINDOW=2d mise run jobs-extract

### Rank across all sites (default: past week)
```bash
SITE=<site> mise run jobs-extract     # for each site; output merges into jobs/jobs_scraped.json
python3 jobs/match_jobs.py --window 1w
```

## Files

- `sites/` — per-site adapters (`base.py`, `linkedin.py`, `indeed.py`, `pnet.py`).
- `drive_extract.py` — orchestrator: search URL → cards → click → description → save.
- `match_jobs.py` — ranks `jobs/jobs_scraped.json`; `--window` gates recency (or numeric `--days`).
- `cv_profile.py` — builds per-variant keyword profiles from the CV YAML.
- `MATCH_RESULTS.md` — latest ranked output.

## Recency, sort, pagination, and URLs

Results are always sorted **newest first** at scrape time, and the extractor
paginates across multiple result pages (not just the first screen):

| Site | Recency param | Sort (newest first) | Pagination |
| --- | --- | --- | --- |
| LinkedIn | `f_TPR=r{seconds}` | `sortBy=DD` | `start={n}` (step 25) |
| Indeed | `fromage={days}` | `sort=date` | `start={n}` (step 15) |
| PNet | sort by Date + card age | `sort=2&action=sort_publish` | `page={n}` |

Each scraped job also records a `url`; `jobs-match` prints it as a clickable
`🔗` link under each ranked job.

This is personal, low-volume use of your own logged-in sessions. Indeed is
aggressive about automation; keep runs small and occasional to avoid account
limits.
