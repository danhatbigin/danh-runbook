---
name: sdlc-scorecard
description: >
  This skill should be used when the user asks for "scorecard", "sdlc scorecard",
  "review tuần", "xem lại tuần này", "workflow tuần rồi thế nào", "đo sdlc",
  "weekly review of the workflow", or wants numbers on how changes moved through
  sdlc: elapsed time, returns from review to build, idle gaps, blockers and cost.
  It reads sdlc's own event records and never writes to them.
metadata:
  version: "0.1.0"
---

# Weekly sdlc scorecard

sdlc records every stage change of every change in `.sdlc/state/*.events.jsonl`. This skill turns those records into the few numbers the runbook is tuned by. It only reads.

## Run

The script is `scripts/scorecard.mjs` in this skill's base directory. It needs Node 18 or later and no packages.

```
node <this skill's base directory>/scripts/scorecard.mjs <repo> [<repo> ...] [--since YYYY-MM-DD] [--until YYYY-MM-DD] [--utc-offset 7] [--json]
```

- Pass every repo the user worked in during the period. With no repo it reads the current directory.
- `--since` defaults to seven days ago. `--utc-offset` is the hours to add to UTC for display (7 for Vietnam).
- Never edit, move or delete anything under `.sdlc/state/`.

## Read the numbers

| Number | What it tells | When to act |
|---|---|---|
| Changes by track (S, M, L) | whether work is being cut small | more than one L per repo per week: split earlier |
| Elapsed, start to done (median, longest) | calendar time a change stays open | an S over 1 hour or an M over half a day: look at its gaps |
| Returned to build after review (failed gate only; share of reviewed changes, and returns per change) | rework that review causes. A 3 to 2 move with a passing gate is a nit fix and re-verify, counted apart | above half, or any change with three or more returns: read its findings for a missing rule |
| Longest idle gap inside a change | waiting on a person, on a long verify, or overnight | a gap over 3 hours inside working hours: find what it waited for |
| Verified events and blockers | how often the full check ran, and what stopped work | a blocker that repeats across changes belongs in `knowledge/gotchas/` |
| Cost (`spend`) | tokens or money per change | sdlc up to 3.27 always writes `spend: null` (`scripts/state.py`), so the column stays empty until sdlc fills it; record cost by hand in the change's document when the tool reports one |

The records show when stages changed, not why. Before drawing a conclusion about one change, read its document (the Review section) and the day's log.

The script also reads `.claude/worktrees/*/.sdlc/state` so that a change still in its worktree is counted, and lists under Skipped every change that has a state document but no event record. A worktree outside `.claude/worktrees` (a sibling folder) is not read: pass its path as a repo. In a separated layout, pass the workbench, where the records live.

Numbers this script cannot give: time waiting for the owner's review after the pull request opened (ask the Git host), and the wall time of each verify run (read it from the change's document or the repo's log).

## Report

Write a short report in the user's language:

1. One sentence with the main finding.
2. The summary table from the script.
3. The two or three changes that explain the finding, each with what its record shows.
4. At most three proposed runbook changes. For each: the rule, the file it would live in (a repo's rules, constitution or design system; or this plugin), and the number that should move.

A change to a repo's files is itself an sdlc change. A change to this plugin is proposed to the user as an edit; do not rewrite the plugin unasked.

Compare with last week's report when the user has one, and say which of last week's proposals moved their number.
