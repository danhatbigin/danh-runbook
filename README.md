# danh-runbook

Source of the `danh-runbook` plugin: Danh's runbook for the sdlc playbook. The plugin itself is in [`plugins/danh-runbook`](plugins/danh-runbook); its README says what each part does.

## Layout

| Path | What it is |
|---|---|
| `plugins/danh-runbook/` | The plugin: the standing rules (`RUNBOOK.md`), the session hook and six skills |
| `.claude-plugin/marketplace.json` | Lets Claude Code install the plugin straight from this repository |

## Releasing a change

1. Edit under `plugins/danh-runbook/`.
2. Raise `version` in `plugins/danh-runbook/.claude-plugin/plugin.json`, and only there (not in `marketplace.json`). Machines get a new copy only when this string changes: a push without a new version reaches nobody.
3. Check it: `claude plugin validate plugins/danh-runbook`.
4. Commit and push. Machines on the Git marketplace route with auto-update on pick it up at their next session start.
5. For the account route (desktop app and Cowork), package the folder and upload the new version to the claude.ai account; it does not update from Git:
   `cd plugins/danh-runbook && zip -r ../../danh-runbook.plugin . -x "*.DS_Store"`
6. Add a line to the log in `docs/STATUS.md`.

The repository is public. Keep secrets, client data and anything under an NDA out of it, including `docs/STATUS.md`.

A rule that should hold in one project does not belong here. It goes into that project's repository, through an sdlc change.
