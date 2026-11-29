---
name: design-review
description: >
  This skill should be used to audit the UX of existing screens or to accept a
  running feature against its criteria: "audit UX", "review UX màn này",
  "nghiệm thu", "acceptance", "kiểm AC trên trình duyệt", "đếm số bước",
  "kiểm tra role và quyền trên UI", "feature này đạt chưa", or before a UI
  change is called done. It finds structural and consistency problems before a
  redesign, and proves on the running product that a feature meets its
  acceptance criteria, with honest statuses.
metadata:
  version: "0.2.0"
  inherited-from: "danh-method 0.5.0 design-review"
---

# Design review and acceptance

Two modes. Pick by the request; ask when it is not clear. Terms from the inherited reference files are mapped to sdlc in `../runbook/references/inherited-map.md`.

## A. UX audit of existing screens

Use before a redesign, as input to a change's intent. The aim is structure and consistency, not decoration. Write `knowledge/audits/<date>-<topic>.md` from `references/ux-audit-template.md` and add it to `knowledge/index.md`.

1. Read the real code read-only (pages, components, state) and run the product if allowed. Record the branch and commit audited.
2. Examine in this order: the business question each screen answers; data flow and sync (does the screen update after an action); visual hierarchy of shell, feature frame and block; three steps and one primary action; consistency of tokens and patterns; visual detail last.
3. Every finding: issue, cause (the mechanism, with file and line), what the user sees, solution, and a priority.
4. A claim not checked in a browser says "not verified in a browser". A claim that proved wrong is overwritten with a date, never removed silently.

## B. Acceptance of a built feature

Use in the review stage of an sdlc change for the criteria that need eyes: the manual acceptance criteria, the routes and tasks of the design brief, and the approved design. Evidence goes to `.sdlc/.work/acceptance/<change>/`; the result table goes in the change's Review section, from `references/acceptance-template.md`.

### Boundaries, stated at the top of the report

- Run against a dated copy of the database, never the demo or production one.
- Use a port of its own. Stop every process started and report it.
- Create or change data only in the copy. Contact no real person.
- Do not change product code. A defect that blocks acceptance stops the run and is reported before anything is fixed.
- Starting a server or a browser needs the user's go-ahead where the repo's local rules say so.

### Checks

1. Each acceptance criterion, done for real in a browser or on a device, with an image named after the criterion.
2. Each entry route and task: count the real steps, compare with the brief, note the primary action at each decision point.
3. Switch roles: what each role sees, order, permissions, the reason shown for a disabled action; the server refuses what the role may not do.
4. Responsive: 1440, 768 and 390 (plus others the design system names), light and dark, no horizontal overflow.
5. Contrast of at least AA (4.5:1) on badges, pills and primary buttons, measured.
6. Customer-facing surfaces show no internal data.
7. Every action: all observable effects, missing and duplicated ones alike (`../runbook/references/regression-checklist.md`, points 1 and 2).
8. The built screens against the approved design in `knowledge/design/<screen>/`, where there is one.

### Statuses

Use exactly these, with the kind of evidence beside each: PASS (test), PASS (re-checkable), PARTIAL, PASS (with defect Bn), FAIL, NOT VERIFIED, NO FIX NEEDED.

- A unit test does not prove a browser check. NOT VERIFIED is not a pass.
- Any criterion that is FAIL, PARTIAL or NOT VERIFIED means the feature is not fully accepted.
- PASS (with defect Bn) keeps the defect: its level (blocker, major, minor), its effect and who accepted it. A blocker still blocks.
- NO FIX NEEDED needs the requirement or the evidence that explains it.
- After a fix, add "Round n: fixed and re-checked", and re-run the items affected and every place that shares the changed component or token.
- Before running, state whether the demo clock is kept or moved, and the time zone. Never change time silently.

### Report, ten lines at most

How many criteria, routes and tasks pass out of the total; defects with their level; where the images are; whether every process was stopped; what the product lead must decide.

Acceptance is not merge-ready. Merge-ready also needs the full `test` command, every criterion with evidence, and no open blocker; then the owner's review. Hand-over format: `references/acceptance-handoff-template.md`.
