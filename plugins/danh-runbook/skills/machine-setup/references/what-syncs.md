# What syncs between machines, and how

| Layer | What is in it | How it reaches a new machine |
|---|---|---|
| Account | Plugins and skills enabled on the claude.ai account (this runbook included), connectors, projects, memory in the Claude apps | By itself, after signing in with the same account. Claude Code downloads account plugins at the start of a session and lists them as `<name>@synced`. |
| Repository | Everything sdlc and the runbook write for a project: `.sdlc/`, `docs/sdlc/`, `.claude/rules/`, `.claude/settings.json`, `knowledge/`, `tools/`, `AGENTS.md`, `CLAUDE.md` | Git. Clone and pull. This is why project rules belong in the repo and not in a personal folder. |
| Machine | Toolchains, simulators and emulators, Docker, the sdlc plugin's local copy, personal Claude Code settings, local connector servers | Installed per machine. The skill `machine-setup` checks them. |

## Carried by hand

These are in no layer above. Check each on a new machine.

| Item | Why it does not sync | Where it should come from |
|---|---|---|
| Environment files (`.env`, `.env.local`) | Git ignores them | The password manager or the platform's secret store |
| Test fixtures and database dumps kept outside the repo | Too large or private for Git | The team's file store; set the path through an environment variable |
| Android signing (`key.properties`, keystores) | Never committed | The secret store; one owner |
| Apple signing (certificates, private keys, profiles) | Bound to a Mac's keychain | Xcode automatic signing with the team account, or an exported identity moved through the secret store |
| Store and cloud credentials (Play Console, App Store Connect, cloud projects) | Per person | Sign in on the new machine; service-account keys come from the secret store |
| Local connector servers and their licences (design libraries, desktop helpers, design-tool bridges) | Installed and licensed per machine | Reinstall from the vendor; re-enter the licence |
| Claude Code's personal settings and auto memory (`~/.claude/`) | Machine-local | Leave them machine-local. Anything that should hold everywhere belongs in this plugin or in a repo. |
| Unpushed branches, worktrees, scratch folders | Local Git state | Push before switching machines; scratch is disposable |

## The rule that keeps machines the same

If a rule, a skill or a template should apply on every machine, it lives in one of two places: this plugin (for every project) or the repo (for one project). A file edited only in a personal folder on one machine is a difference waiting to be found.

## Platform limits

- iOS and iPadOS builds, simulators and App Store uploads need a Mac.
- A check that could not run on the current machine is recorded as not run, with the machine named. It is never inferred from another platform.
- Shell differences: scripts in a repo should run from Git Bash on Windows and from zsh on a Mac. Prefer Node or Dart scripts over shell for anything longer than a line, and forward slashes in paths.
