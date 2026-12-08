---
name: runbook-setup
description: >
  This skill should be used when the user asks to "apply the runbook to this repo",
  "setup runbook", "cài runbook cho repo này", "áp runbook", "repo mới chạy sdlc",
  or right after `/sdlc:setup` on a new or existing repository. It audits the
  project-owned sdlc files against Danh's runbook and fills the gaps: verification
  policy, UI rules, design-system additions, the visual check and the deploy runbook.
metadata:
  version: "0.1.0"
---

# Apply the runbook pack to a repo

sdlc's setup writes sensible defaults. This skill replaces the defaults that the runbook has an opinion about. Everything it writes is a file the repo owns; nothing here touches the plugin or the files it generates.

## Rules for this skill

- Run it as an sdlc change: start it through `/sdlc:start` with the request "Apply the Danh runbook pack to this repo". Use the M track unless the audit finds one item only.
- A change to `docs/sdlc/constitution.md` needs the approval its Governance section asks for. Ask the user, record the date and the approving role.
- Change `.sdlc/config.json` only through sdlc's setup or upgrade steps. If no step owns the key, show the user the one-line change and ask before editing.
- Point at the source of truth. Do not copy token values, versions or thresholds that live in code or in a store console; link to them.
- Where a fact is not known, write `[unknown]` and list it as a question. Do not guess.

## Step 1: audit

Read `.sdlc/config.json`, `docs/sdlc/` (or the `docs_dir` it names), `.claude/rules/`, `knowledge/index.md` and the repo's README. Fill this table and show it to the user before changing anything.

| # | Item | Where it lives | State (present / partial / missing / n-a) |
|---|---|---|---|
| 1 | Verify time measured: wall time of one full run of the `test` command, and of the whole verify order | `.sdlc/baseline.md` (read only) or the setup record | |
| 2 | Verification policy: what a round may shorten while building, and that the last run before a pull request is full | `docs/sdlc/constitution.md` | |
| 3 | Review cap, 2 or 3 (sdlc 3.26 and later refuses more) | `review_rounds` in `.sdlc/config.json`, changed with `/sdlc:setup review-rounds` | |
| 3b | UI evidence guard on for a repo with UI, so Ship refuses a UI change without images | `guards.ui_evidence` in `.sdlc/config.json`, through `/sdlc:setup settings` | |
| 3c | Design mode: `builtin` (this runbook's design skills lead) or `impeccable` | `design` in `.sdlc/config.json`, through `/sdlc:setup design` | |
| 4 | UI rules of the runbook | a project-owned file in `.claude/rules/` scoped to the UI paths | |
| 5 | Design-system additions: spatial rules, overlay choice, states, platform notes, approved references | `docs/sdlc/design-system.md` | |
| 6 | Visual check: a documented way to capture and measure screens | `docs/sdlc/setup.md` or the UI rules file, plus the tool itself | |
| 7 | Deploy runbook at the path `deploy.runbook` names | usually `knowledge/runbooks/deploy.md` | |
| 8 | Recurring defects: one place where high findings are recorded | the file sdlc's review step already writes, if any | |
| 9 | Definition of Done covers visual evidence for UI changes and device evidence for mobile changes | where sdlc's setup recorded it | |

Skip items 3b, 3c, 4 to 6 and the UI part of 9 when the repo has no UI (`design-system.md` says so). Lessons and rules go into the repo (`CLAUDE.md`, `.claude/rules/`, `knowledge/`), never only into the agent's memory; sdlc 3.24 and later copies memory lessons to `knowledge/memory/`.

## Step 2: decide with the user

For each missing or partial item, propose the text from the matching template and the values taken from this repo. Ask one question per decision that is the user's: the review cap (default 2), the verify-time target (default: a build round under 5 minutes, a full run under 15), which devices or widths the visual check covers, who the second reviewer for payment code is.

## Step 3: write

Use the templates in `references/`. Adapt every placeholder in angle brackets from the repo; delete lines that do not apply.

| Item | Template |
|---|---|
| 2 | `references/constitution-verification.md` |
| 4 | `references/ui-rules-web.md` or `references/ui-rules-flutter.md` |
| 5 | `references/design-system-additions.md` |
| 6 | the skill `visual-check` describes the tool; document the command the repo ends up with |
| 7 | `references/deploy-mobile.md` for an app; for a service keep sdlc's seeded runbook and fill its `[unknown]` lines |

For item 1, when the full run takes longer than the target, do not start feature work on top of it. Open a separate change that shortens the run (parallel groups, running only what a change can reach during a build, static checks first) and keeps the full run as the only evidence that the suite passes.

For item 8, use the file the plugin already writes lessons to. If the repo has none and sdlc's review step does not create one, ask the sdlc maintainer rather than inventing a parallel file.

## Step 4: verify and record

- Run the repo's lint and the full `test` command.
- Run the visual check once on one existing screen to prove the tool works on this machine, and note which machine.
- List in the change's Review section every `[unknown]` left, and every decision the user made with its date.
- Add the new or changed documents to `knowledge/index.md` where the repo indexes its knowledge.
