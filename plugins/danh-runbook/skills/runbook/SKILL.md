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
  version: "0.2.0"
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
- For a UI change: run the skill `design-brief` and place its output in the change's document. No design brief, no UI plan. sdlc's own `## UI mapping` (each screen mapped to the design system's components and tokens) is still required; the brief says where the screen comes from, the mapping says what it is built of.
- For a new screen, a new visual rule or a new shared component, plan two changes:
  1. **Design change.** Builds the screen as a specimen (in the repo's gallery, or as a standalone preview where the repo has none) from real shared components with fixture data, following the skill `design-prototype`; tokens are approved first through the skill `design-tokens`. No data wiring, no routes that users reach. Acceptance criteria name the screenshots the product lead must approve: every state, both themes, each target width or device. Checks per round are the fast ones (typecheck, lint, the component and design tests).
  2. **Ship change.** Cut after the design change merges. Wires the approved screen to data and actions. Its intent links the approved screenshots; a visual difference from them is a defect, not a design decision.
- Write acceptance criteria that a test or a named manual check can decide. A criterion that needs eyes names the image that settles it.
- Settle structure before surface (`references/structural-checklist.md`): every entry route and task is counted in real steps, three at most unless the product lead records an exception; one primary action per decision point; at most six blocks on a screen and six items in a block.
- A change that writes data states its invariants and a write map (every writer, caller and job that touches each table) before any code (`references/data-invariants-template.md`). Without written invariants there is nothing to sweep and nothing to test against, and fixes arrive one case per review round.
- Scope that grows during a change is a new change. When criteria added after the plan reach half the planned count, add a new surface (data, persistence, a second flow), or turn a design change into one that wires data, stop: finish what the plan named, ship it, and write the rest as the request for the next `/sdlc:start`. A change that grows from 10 to 30 criteria over five days reaches the owner as a review nobody can finish.
- An approval covers exactly what was shown. Do only the items the user named; never widen scope on an approval.
- Open questions go to the product lead with a recommended option each. Product and UX decisions are the product lead's; technical and merge decisions are the owner's. One does not imply the other.

## Build

- Classify a failure before fixing it (`references/failure-taxonomy.md`): environment, flaky, pre-existing, spec, test or code. Collect every failure from compiler, lint, tests and review into one ledger first, then fix by root-cause group. Only a code failure inside the change's scope counts against the fix budget.
- Run the repo's formatter on new and changed test files before they are locked (`cargo fmt`, `dart format`, `prettier` and so on, as the `lint` command implies). A formatting change after the lock is a test change that must be logged; in one week it caused about 40 logged deviations that changed no assertion.
- A test is never changed to fit the code. When a locked test and the code disagree, fix the code or raise the spec question to the user.
- Do not destroy work in progress: no reset, checkout, stash or clean over uncommitted work. Undo with a new commit. sdlc's guardrails enforce the destructive cases; `references/git-safety.md` has the rest (one branch or worktree per agent, shared environments).
- Facts from Git and the code outrank a prompt's snapshot, which outranks a handoff. The user's decisions on scope outrank the current prompt, which outranks the requirements document. On an unexpected HEAD, stop and keep the work as it is.
- Trace a defect to its mechanism before fixing: is it X; how is X handled and why does that cause the symptom; how does the platform or a reference implementation do X well. No blind fixes.
- Use the commands in `.sdlc/config.json` exactly as written.
- Run a shortened verify round only if the constitution allows it, and report it as shortened. Never present a shortened round as a full pass.
- After changing a shared component, a frame or a screen, run the skill `visual-check` before the build is called done.
- When a raw element is replaced by a shared component, check the rendered result, not the source text.
- Unattended (the user is away): continue through build, verify and review-fix rounds without asking. Stop and write the handoff before a migration, a sensitive area, a CI change, a deploy, a new dependency the plan does not name, or a product decision the intent does not settle. State at the top of the handoff what was decided without the user and why.

## Review

- Attach the `visual-check` images to every UI review. If they could not be made, write "Visual check: not run" with the reason; the review is then incomplete.
- Stop at `review_rounds`. List what remains as tickets in the Review section, split by who decides (product lead, code owner). sdlc (3.26 and later) enforces the cap with a hook and its `Review cap` question: one more fix round, `Cut scope`, a waiver, or stop. Answer by the finding: a real new defect gets one more round; highs that come from the previous round's fixes, or another variant of a class already open, get `Cut scope`, as sdlc recommends. An unattended run cannot pass the cap, because the hook holds every edit until the user answers. Where extra rounds were granted every time (meeting-translator waited 19 and 44 hours for that answer), propose `/sdlc:setup review-rounds 3` to the product lead; 3 is sdlc's top. While a change waits at the cap, the session moves to the next ready change.
- Fix by class: for a finding about a state or a rule, write the table of every case of the same kind (each field or state against each value), add tests for the table, then fix.
- A high finding goes where the repo keeps recurring defects. A defect that returns a second time becomes a rule in `.claude/rules/` or a lint, proposed in the same change's Review section.
- Changes in payment, auth or entitlement code get one human reviewer besides the agent reviews before they merge. Name that person in the handoff.
- Review the whole pull request against its invariants, not the diff of the last fix. Label each finding new, returning or rejected, with its level of evidence (`references/regression-checklist.md`).
- For an L change that writes data, review converges or brakes (`references/review-convergence.md`): done means two clean passes in a row on the same commit; three rounds that still produce a new major finding mean the contract is incomplete, so go back to the intent and its invariants, do not patch a fourth time.
- Reviewers do not edit code. They read the diff and report.
- Acceptance of what needs eyes follows the skill `design-review`, mode B.

## Report

- Reports are tables: issue, cause, result, solution (`references/report-formats.md`). Every report states what was skipped and what the risks are.
- Statuses are honest. A skipped check outside documentation makes the result partial. An environment-blocked or spec-blocked check is not green. CI that did not run is not CI that passed. An old pass does not stand for a new HEAD.
- Anything left unverified has an owner by role and a due date. If nobody took it, write "not taken".

## Ship

- One pull request per change. Do not add a second change's commits to an open pull request; open another.
- The owner receives one review package with the evidence (`references/review-package-template.md`), not findings one message at a time. Aim for two owner review rounds at most, and count them.
- Run the full `test` command last, after the final edit, and quote its last line.
- For a mobile release, follow the repo's deploy runbook (`deploy.runbook` in `.sdlc/config.json`). If the file is missing, stop and run `runbook-setup` for that item.
- After merge: remove the change's worktree (`git worktree remove`, then `git worktree prune`), delete the merged local branch, and record the session's cost in the change's document if the tool reports one. At the start of each session, run `git worktree list` and prune entries marked prunable; a worktree left behind also hides its change's event record from the scorecard until it merges.

## Measure

Once a week, or when the user asks how the workflow is doing, run the skill `sdlc-scorecard`. Propose at most three runbook changes from it. A runbook change in a repo is itself an sdlc change; a change to this plugin is proposed to the user as an edit to the plugin.

## Unattended work and handoff

End a session, and any stop during unattended work, with a handoff in the shape of `references/handoff-template.md`: real state from Git, what was decided without the user and why, what is unverified and who takes it, and the short command that resumes the work.

## People

When a person joins a repo, write their operator profile from `references/operator-profile-template.md` to `knowledge/people/<name>.md`: who they are (designer or developer), how to communicate with them, which gates they must pass, their Git limits and tools. Read it at the start of a session with that person. A designer is asked product questions in plain language and is never handed a command to run without one line of explanation.

## References

The reasons behind these rules, with the original wording, are in `references/principles.md`; use it when two rules seem to conflict. `references/design-workflow.md` has the design stages in full. `references/inherited-map.md` maps the terms of the inherited files to sdlc and lists what was not inherited.

## Things this runbook does not decide

- How sdlc records cost (`spend` in the state file) and which values `design` in `.sdlc/config.json` accepts. Ask the sdlc maintainer; do not guess.
- Product decisions. Ask the product lead, with a recommended option.
