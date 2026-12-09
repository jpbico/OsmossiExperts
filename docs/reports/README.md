# Marketing insights reports

Written by the `insights` agent (and the weekly cycle report by `marketing-lead`). Every report is saved here **and** as a Word copy in SharePoint:
Leales › 4 - Marketing › Marketing Insights Reports › `<year>`.

| Folder | Report | When | File name |
|---|---|---|---|
| `weekly/<year>/` | Weekly KPI report (top 5 vs targets, funnel, posts, ads, next bets) | Every Monday, covering Monday–Sunday of the week before | `YYYY-MM-DD-weekly-kpi.md` (date = the Monday the week starts) |
| `monthly/` | Month review (targets, what worked, what to change in the next plan) | By the 3rd of each month | `YYYY-MM-monthly-review.md` |
| `weekly-cycle/<year>/` | Weekly cycle report by `marketing-lead`: plan, what each agent delivered, approvals needed | Every Monday by noon | `YYYY-MM-DD-weekly-cycle.md` (Monday of the week) |
| `ads/` | Ad performance review per campaign | Weekly while ads run, and when a campaign ends | `YYYY-MM-DD-<campaign>.md` |

Targets: `context/kpi-targets.md`. Test log: `docs/test-log.md`.
To make the Word copy: `scripts/report-to-docx.sh <report.md>` (writes the .docx next to it, not committed).
