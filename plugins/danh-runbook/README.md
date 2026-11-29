# danh-runbook

Danh's runbook for the sdlc playbook. The sdlc plugin defines the stages, gates and records of a change. This plugin defines the choices sdlc leaves to the project, once, for every project and every machine.

It never modifies the sdlc plugin or the files it generates. Everything it asks a repo to hold lives in files the repo owns.

## What is in it

| Part | Purpose |
|---|---|
| `RUNBOOK.md`, loaded at the start of every session in Claude Code and in the Claude desktop app | The standing rules: start through `/sdlc:start`, one change per pull request, design before ship, images before UI review, a cap on review rounds, fix by class, decide before optimising, full run before a pull request, what unattended work may do, close-out |
| Skill `runbook` | The full rules by sdlc stage, with the sizing table and the design-change and ship-change pattern |
| Skill `runbook-setup` | Audits a repo after `/sdlc:setup` and fills the gaps from templates: verification policy, UI rules (web and Flutter), design-system additions, deploy runbook for mobile apps |
| Skill `design-brief` | Gathers approved references, real-product screens, platform guidance and one competitor, and writes the design brief a UI change's intent carries |
| Skill `design-tokens` | Enforces the one-UI-library gate, builds the token set and scaffolds a Token Playground from the real installed components, so tokens are approved by seeing them |
| Skill `design-prototype` | Builds the approved preview of a design change: a double-click HTML prototype from real components, with every state, design notes and review screenshots |
| Skill `design-review` | Audits the UX of existing screens, and accepts a running feature against its criteria with honest statuses |
| Skill `visual-check` | Captures and measures changed screens on every target (web widths, phones, iPad, both themes) before a UI review |
| Skill `sdlc-scorecard` | Reads sdlc's event records and reports the weekly numbers the runbook is tuned by |
| Skill `machine-setup` | Brings a new machine to parity: account sync, the sdlc plugin, repositories, toolchains, iOS and iPadOS builds, and what never syncs |

## Where it comes from

danh-runbook 0.2.0 took over the design skills, the principles and the working templates of danh-method 0.5.0, which is retired. `skills/runbook/references/inherited-map.md` lists what was inherited, how its terms map to sdlc, and what was left behind and why.

## How it reaches every machine

Enable the plugin on the claude.ai account. The Claude apps load it for that account on any device. Claude Code downloads account plugins at the start of a session when it is signed in with the same account, and lists this one as `danh-runbook@synced`.

Project-specific rules stay in each repository and travel with Git.

## Installing from this repository

The account route above is the normal one. This repository is also a plugin marketplace, for a machine or a teammate that should take the runbook straight from Git. It is private, so the machine needs Git credentials that can read it (`gh auth login`).

```
/plugin marketplace add danhatbigin/danh-runbook
/plugin install danh-runbook@danh
```

Use one route per machine. With both the account copy and the marketplace copy enabled, the standing rules load twice.

## Requirements

- The sdlc plugin, installed per machine, for the repos that use it.
- Node 18 or later for the scorecard script.
- A Mac for anything iOS or iPadOS.

## Changing the runbook

A rule that should hold in one project goes into that repo, through an sdlc change. A rule that should hold everywhere goes into this plugin: edit, raise the version in `.claude-plugin/plugin.json`, and enable the new version on the account.
