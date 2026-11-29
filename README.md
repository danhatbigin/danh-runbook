# danh-runbook

Source of the `danh-runbook` plugin: Danh's runbook for the sdlc playbook. The plugin itself is in [`plugins/danh-runbook`](plugins/danh-runbook); its README says what each part does.

## Layout

| Path | What it is |
|---|---|
| `plugins/danh-runbook/` | The plugin: the standing rules (`RUNBOOK.md`), the session hook and six skills |
| `.claude-plugin/marketplace.json` | Lets Claude Code install the plugin straight from this repository |

## Releasing a change

1. Edit under `plugins/danh-runbook/`.
2. Raise `version` in `plugins/danh-runbook/.claude-plugin/plugin.json`.
3. Check it: `claude plugin validate plugins/danh-runbook`.
4. Commit and push.
5. For the account route, package the folder and enable the new version on the claude.ai account:
   `cd plugins/danh-runbook && zip -r ../../danh-runbook.plugin . -x "*.DS_Store"`

A rule that should hold in one project does not belong here. It goes into that project's repository, through an sdlc change.
