# Danh runbook for sdlc (always on)

The sdlc plugin defines the playbook: its stages, gates and records. This runbook defines how Danh's projects run on that playbook. It never changes the plugin or a file the plugin owns (`.sdlc/state/**`, `.sdlc/baseline.md`, `.sdlc/scaffold.lock.json`, the generated block in `AGENTS.md`).

These rules apply in a repository that has `.sdlc/config.json`, and in a codebase that an sdlc workbench lists (separated layout, sdlc 3.21 and later: the sdlc files live in `<project>-workbench` around the codebase). Elsewhere, see the last section.

1. Start and resume all work through `/sdlc:start`. A direct prompt, a pasted plan or a prompt file is input for the change's intent, not a way around the stages. sdlc carries its own adapted process skills under the `sdlc:` name (brainstorming, test-driven development and others). Where another plugin offers the same skill under its own name, use the `sdlc:` one inside a change, so that the stage gates and the records stay in one place.
2. One change is one branch cut from the default branch and one pull request. Never stack a change on an unmerged one. Split a change that touches more than one surface (two apps, UI plus tooling, UI plus data model) before it starts.
3. UI is settled before it ships. A UI change's intent carries a design brief (skill `design-brief`). A new screen or a visual rule is settled first in a design change whose acceptance is a set of approved screenshots; the ship change cites those screenshots.
4. Before asking for a UI review, capture and measure the screens (skill `visual-check`). A UI review without images is incomplete, and the review record says so.
5. Review stops at the repo's `review_rounds` (2 or 3). At sdlc's `Review cap` question, a new real defect gets one more round and a fix that breeds new findings gets `Cut scope`. What remains becomes tickets in the change's Review section.
6. Fix a finding by its class: list every case of the same kind, test the whole list, then fix. Record a high finding where the repo keeps its recurring defects, so that it becomes a rule.
7. Decide whether a component stays or goes from measurements, before optimising it. The intent states the decision and the numbers behind it.
8. Shortened verify rounds are allowed while building only where the repo's constitution allows them. The last run before a pull request is the full `test` command from `.sdlc/config.json`.
9. Unattended work may continue through build, verify and review-fix rounds. It stops and writes a handoff before anything sdlc policy marks as needing a go-ahead: migrations, sensitive areas, CI, deploys, and product decisions the intent does not settle.
10. Closing a change includes removing its worktree, deleting its merged branch and recording what it cost when the tool reports it.

11. Report honestly: what was skipped, what is unverified and who takes it, what the risks are. A skipped or blocked check is never reported as a pass.

In a repository without `.sdlc/config.json`: say so, and offer `/sdlc:setup` followed by the skill `runbook-setup` before feature work.

In a session that has no sdlc commands (the Claude desktop app, Cowork, a chat): do not change product code in an sdlc repository directly, including a quick fix the product lead asks for after review; a direct commit after review forced a third review round on MiVida. Do the work that feeds a change instead: research, references and the design brief, a UX audit, a prototype in a scratch folder, the weekly scorecard, a runbook edit. When the outcome is a code change, write it as the request for `/sdlc:start` and say which repository it belongs to. Work that is not headed for a code change (writing, analysis, planning) is not bound by these rules.

Skills in this plugin: `runbook` (the full rules by stage), `runbook-setup` (apply the pack to a repo), `design-brief`, `design-tokens`, `design-prototype`, `design-review`, `visual-check`, `sdlc-scorecard`, `machine-setup`.
