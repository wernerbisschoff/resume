# CV Job Matches — Werner Bisschoff (multi-site, 7-day window)

Live job search for **"software engineer" / Cape Town** driven in Werner's
logged-in Chrome via cua-driver, across **LinkedIn, Indeed and PNet**, filtered
to the **past 7 days**. Scored against three CV variants (`general`,
`systems`, `infrastructure`). Scores are relative per run (best fit = 100%).

## Recency (14 Aug)

| Site | Mechanism | Captured ages |
| --- | --- | --- |
| LinkedIn | URL `f_TPR=r604800` | enforced server-side |
| Indeed | URL `fromage=7` | enforced server-side |
| PNet | card posted-age | 6 h, 1 d, 2 d (all kept; >7 d dropped) |

`match_jobs.py --days 7` drops any job whose posted age is known and exceeds 7 days.

## Ranked results (7 Aug window)

### General / Infrastructure (top fits)
1. **Software Development Engineer (AWS Support)** — Amazon Web Services (Cape Town). Backend + AWS + Linux at scale. ~100% across variants.
2. **Software Development Engineer** — Amazon / AWS (Cape Town). Systems-heavy backend. ~64–80%.
3. **Backend / Staff / Senior Backend Engineer** (Indeed) — AWS/PostgreSQL/CI. ~58% general, strong infra.
4. **Software Engineer** — Acuity Consultants (Cape Town). Balanced full-stack. ~58%.

### Systems
- **Amazon SDE (AWS Support)** — top systems fit (distributed, real-time).
- **Software Engineer — PNet** (Falcorp, Job Crystal, RAD; Cape Town/JHB 6h–2d old) — general software engineering, ~54%.

## Notes
- All 16 scraped jobs have **full descriptions** (6,000-char capture).
- Indeed yields title-only cards (no company/location in the card button label);
  we do not fabricate them.
- LinkedIn runs in a **dedicated single-tab Chrome window** so its AX tree
  captures the full "About the job" body (multi-tab windows return an empty AX
  for a backgrounded LinkedIn tab).
- Tooling: `jobs/sites/*`, `jobs/drive_extract.py`, `jobs/match_jobs.py`,
  `jobs/cv_profile.py`. All read the same `content/career.json` CV profile.
