# Template: deploy runbook for a mobile app

Write this to the path `deploy.runbook` names in `.sdlc/config.json` (usually `knowledge/runbooks/deploy.md`). Keep the frontmatter sdlc expects. Fill every angle-bracket value from the repo, the store consoles or the user; leave `[unknown]` rather than guess. Never write a signing key, a password or a token into this file; say where the secret is kept.

```markdown
---
type: runbook
title: Deploy
description: How this app is built, released, watched and halted on Google Play and the App Store.
---

# Deploy

Targets: Google Play (<package name>) and the App Store (<bundle id>, iPhone and iPad).
Accounts: <which Play Console account and which Apple Developer team own the app>. Who may release: <role>.
Signing: Android keystore kept in <secret store>; `android/key.properties` is never committed.
iOS signing through <Xcode automatic signing with team … | the profiles kept in …>.

## Before a release build

- Every change in the release is merged; the release branch is <naming rule>.
- Version and build number bumped once, after the last change is in: <where the version lives>.
  A fix after the bump means a new build number, so close the list of changes first.
- Full `test` command passes on the release commit; quote its last line.
- Measured on the low-end reference device (<model, RAM, chipset>) and on <the other reference devices>:
  cold start, the heaviest screen, memory after leaving video or other heavy screens. Numbers go in
  <where measurements are kept>. A release that has only been measured on a mid-range phone says so.
- Payment, subscription and ads paths walked by hand on a real device with a test account: buy, restore,
  cancel, offline, server error.
- Store listing changes, in-app products and policy declarations checked in the consoles.

## Build

- Android: `<the exact build command with flavor and defines>` on <machine>. Output: <path>.
- iOS and iPadOS: on a Mac only. `<the exact build command or the Xcode archive steps>`. Output: <path>.

## Release

- Android: upload to <internal | closed> testing first, then production as a staged rollout starting at
  <5 to 10>%. Each step needs a go-ahead from <role>.
- iOS and iPadOS: TestFlight to <group> first, then App Store review, then phased release.

## Watch

For <48> hours at each rollout step, in Android vitals and in <the crash reporter>:
- user-perceived ANR rate and crash rate against Google Play's bad-behaviour thresholds (check the
  current values in the Play Console; do not rely on a number copied here), overall and per device model
- the clusters that the release meant to fix: <names>
- purchases and entitlement errors: <where to read them>
Raise the rollout only when the release is no worse than the previous version on each line.

## Halt and recover

- Android: halt the staged rollout in the Play Console. A released build cannot be rolled back; ship a
  fix forward with a new build number.
- iOS: pause the phased release in App Store Connect; ship a fix forward, with an expedited review
  request when users are blocked.
- Server-side switches that can turn a feature off without a release: <list, or "none">.

## Learnt on deploys

<One line per release: date, version, what went wrong or was learnt.>
```
