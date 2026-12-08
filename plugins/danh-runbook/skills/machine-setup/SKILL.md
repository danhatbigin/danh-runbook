---
name: machine-setup
description: >
  This skill should be used when the user sets up or checks a machine for their
  projects: "setup máy mới", "setup máy Mac", "chuyển sang máy Mac", "máy này đã
  sync chưa", "kiểm tra máy này", "new machine", "bring this Mac to parity",
  "setup iOS build", or when a tool, plugin or repo that exists on their other
  machine is missing on this one. It walks the parity checklist: account sync,
  the sdlc plugin, repositories, toolchains, iOS and iPadOS builds, and the
  things that never sync.
metadata:
  version: "0.1.0"
---

# Bring a machine to parity

The aim: the user opens Claude on any of their machines and works the same way. Three layers make that true, and each syncs differently. Read `references/what-syncs.md` first; it is the map.

Work check-first: run the check, report what is present, change only what is missing, and ask before installing anything large or anything that needs an administrator password. Never ask the user to paste a secret into the chat, and never print one.

## Step 1: account layer (syncs by itself)

1. Confirm the Claude desktop app and the `claude` command are signed in with the same claude.ai account, not an API key. In a terminal: `claude --version`, then `claude plugin list`.
2. This plugin reaches a machine by one of two routes. Use one route per machine, not both, or the always-on rules load twice.
   - **Git marketplace (Claude Code, updates itself).** The repo `danhatbigin/danh-runbook` is public, so no Git credentials are needed. `claude plugin marketplace add danhatbigin/danh-runbook`, then `claude plugin install danh-runbook@danh`. Turn on auto-update: `/plugin`, **Marketplaces**, `danh`, auto-update on. A new version arrives after the next session start; `/reload-plugins` applies it.
   - **Account sync (desktop app and Cowork).** Listed as `danh-runbook@synced`. It changes only when a new `danh-runbook.plugin` is uploaded to the claude.ai account; it never updates from Git. Account plugin sync needs a recent Claude Code; if the plugin is missing, update Claude Code, restart it and list again, then check that the plugin is enabled on the account.
   Compare the installed version (`claude plugin list`) with `version` in the repo's `plugins/danh-runbook/.claude-plugin/plugin.json` on GitHub. An older one means auto-update is off or the account copy was not re-uploaded.
3. Nothing else is needed for skills, connectors and memory in the Claude apps: they follow the account.

## Step 2: the sdlc plugin

Each sdlc repo declares the sdlc marketplace and enables its plugins in the repo's `.claude/settings.json`. A plugin enabled only by a project may not be fetched on a fresh machine.

1. Open a terminal in one sdlc repo and start `claude`. Check that `/sdlc:start` exists.
2. If it does not, read the marketplace and plugin names from that repo's `.claude/settings.json` and install them at user scope with `claude plugin marketplace add <owner/repo>` and `claude plugin install <plugin>@<marketplace>` for each enabled plugin. A private marketplace needs Git credentials on this machine (`gh auth login`).
3. Record the sdlc version on this machine and compare it with `min_plugin_version` in the repo's `.sdlc/config.json`, and with `scaffold_version` in each repo's `.sdlc/scaffold.lock.json`. List every repo behind the installed sdlc; each one is brought forward with `/sdlc:upgrade` on its own branch and pull request, never by editing sdlc's files by hand.

## Step 3: repositories

1. Sign in to the Git host (`gh auth login`) with the account that can read the organisation's repositories.
2. Clone into one projects folder (`~/Projects` on a Mac). Keep each repo's folder name exactly as on the other machine, and keep sibling repos side by side: some tools read a sibling by relative path.
3. For each repo, `git status` and `git branch -vv`: nothing should exist only on the other machine. Unpushed work there is the first thing to push.
4. Paths differ between machines (`D:\Projects\...` on Windows, `~/Projects/...` on a Mac). Where a repo's docs or scripts hard-code one, note it as a ticket; prefer an environment variable or a path relative to the repo.

## Step 4: toolchains

Read the versions from each repo; do not install a version from memory. Sources: `.sdlc/config.json` (`commands`, `ci`), `package.json` (`engines`, `packageManager`), `.nvmrc`, `.fvmrc`, `pubspec.yaml` (`environment`), `.java-version`, `.ruby-version`, the README and `docs/sdlc/setup.md`.

Then, per repo, run the `install`, `lint` and `test` commands from `.sdlc/config.json` and compare the result with `.sdlc/baseline.md`. A failure that the baseline lists is not a setup problem. A new failure is; fix the machine, not the test.

## Step 5: iOS and iPadOS (Mac only)

Follow `references/mac-ios.md`. In short: Xcode and its command line tools, the simulators the design system names (at least one iPhone and one iPad), CocoaPods through the repo's Ruby version, signing through the Apple Developer team in Xcode, one debug build on a simulator, then one on a real device.

## Step 6: what never syncs

Go through the list in `references/what-syncs.md` under "Carried by hand" with the user: environment files, test fixtures, signing material, licences for local tools, local connector servers. For each, say where it is expected and whether it is present. Secrets move through the password manager or the platform's secret store, never through chat, email or a repo.

## Step 7: report

Give the user a parity table: one row per item checked, with present, fixed now, or missing and what it needs. End with the single next action on their side, if any. Suggest running the skill `sdlc-scorecard` after the first week on the new machine to see whether changes take longer there.
