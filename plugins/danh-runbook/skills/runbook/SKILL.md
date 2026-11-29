---
name: runbook
description: >
  This skill should be used at the start of any code change in a repository that
  uses the sdlc plugin, and when the user says "theo runbook", "runbook của anh",
  "chia change thế nào", "size this change", "tách PR", "bắt đầu feature mới",
  "design trước hay code trước", or asks how a piece of work should move through
  sdlc. It gives the per-stage rules of Danh's runbook: sizing, design-first UI,
  verification rounds, review caps, shipping and close-out.
metadata:
  version: "0.1.0"
---

# Danh runbook: rules by sdlc stage

sdlc defines the stages and their gates. This runbook fills in the choices sdlc leaves to the project. Where a repo's own files (`docs/sdlc/constitution.md`, `.claude/rules/`, `docs/sdlc/design-system.md`, `knowledge/`) say something more specific, the repo wins. Where sdlc policy is stricter, sdlc wins.

Never edit the plugin, `.sdlc/state/**`, `.sdlc/baseline.md`, `.sdlc/scaffold.lock.json` or the generated block in `AGENTS.md`. Change `.sdlc/config.json` through sdlc's own setup or upgrade steps; if no step owns the key, ask the user before editing it by hand.

## Before the change starts

1. Confirm the repo has `.sdlc/config.json`. If it does not, stop and offer `/sdlc:setup`, then the skill `runbook-setup`.
2. Confirm the working tree is on the default branch and clean, and that no earlier change of the same person is still unmerged on the surface this change touches. If one is, say so and ask whether to wait, or to cut from the default branch anyway. Do not stack.
3. Size the change with the table below and name the track when starting it through `/sdlc:start`.

| Signal | Size |
|---|---|
| One behaviour, a handful of files, no UI look decision, no sensitive area | S |
| One surface, several files, or any sensitive area or migration (sdlc policy makes these at least M) | M |
| A new screen or flow, or a shared component used by many screens | L, and only after its design change is approved |
| More than one surface (two apps, UI plus tooling, UI plus data model), or a rule swept across every screen | Split into separate changes first |

A sweep (one rule applied to every screen) is its own change, with the rule enforced by a lint or a measurement in the same change. A new tool under `tools/` is its own change.

## Plan

- Put the user's words in the intent verbatim, then the decision each item leads to.
- For a change that removes or replaces a component for performance or cost: state the measurement, the decision (keep or remove) and what was ruled out. Do not plan an optimisation of a component whose removal the numbers already support.
- For a UI change: run the skill `design-brief` and place its output in the change's document. No design brief, no UI plan.
- For a new screen, a new visual rule or a new shared component, plan two changes:
  1. **Design change.** Builds the screen as a specimen (in the repo's gallery, or as a standalone preview where the repo has none) from real shared components with fixture data. No data wiring, no routes that users reach. Acceptance criteria name the screenshots the product lead must approve: every state, both themes, each target width or device. Checks per round are the fast ones (typecheck, lint, the component and design tests).
  2. **Ship change.** Cut after the design change merges. Wires the approved screen to data and actions. Its intent links the approved screenshots; a visual difference from them is a defect, not a design decision.
- Write acceptance criteria that a test or a named manual check can decide. A criterion that needs eyes names the image that settles it.

## Build

- Use the commands in `.sdlc/config.json` exactly as written.
- Run a shortened verify round only if the constitution allows it, and report it as shortened. Never present a shortened round as a full pass.
- After changing a shared component, a frame or a screen, run the skill `visual-check` before the build is called done.
- When a raw element is replaced by a shared component, check the rendered result, not the source text.
- Unattended (the user is away): continue through build, verify and review-fix rounds without asking. Stop and write the handoff before a migration, a sensitive area, a CI change, a deploy, a new dependency the plan does not name, or a product decision the intent does not settle. State at the top of the handoff what was decided without the user and why.

## Review

- Attach the `visual-check` images to every UI review. If they could not be made, write "Visual check: not run" with the reason; the review is then incomplete.
- Stop at `review_rounds`. List what remains as tickets in the Review section, split by who decides (product lead, code owner).
- Fix by class: for a finding about a state or a rule, write the table of every case of the same kind (each field or state against each value), add tests for the table, then fix.
- A high finding goes where the repo keeps recurring defects. A defect that returns a second time becomes a rule in `.claude/rules/` or a lint, proposed in the same change's Review section.
- Changes in payment, auth or entitlement code get one human reviewer besides the agent reviews before they merge. Name that person in the handoff.

## Ship

- One pull request per change. Do not add a second change's commits to an open pull request; open another.
- Run the full `test` command last, after the final edit, and quote its last line.
- For a mobile release, follow the repo's deploy runbook (`deploy.runbook` in `.sdlc/config.json`). If the file is missing, stop and run `runbook-setup` for that item.
- After merge: remove the change's worktree (`git worktree remove`, then `git worktree prune`), delete the merged local branch, and record the session's cost in the change's document if the tool reports one.

## Measure

Once a week, or when the user asks how the workflow is doing, run the skill `sdlc-scorecard`. Propose at most three runbook changes from it. A runbook change in a repo is itself an sdlc change; a change to this plugin is proposed to the user as an edit to the plugin.

## Things this runbook does not decide

- How sdlc records cost (`spend` in the state file) and which values `design` in `.sdlc/config.json` accepts. Ask the sdlc maintainer; do not guess.
- Product decisions. Ask the product lead, with a recommended option.
