---
name: visual-check
description: >
  This skill should be used after changing a screen, a shared component or a theme
  value and before any UI review, and when the user says "visual check", "chụp màn
  hình kiểm tra", "nhìn pixel", "kiểm tra UI trước review", "check trên iPad",
  "chụp light dark", or asks whether a UI change was looked at on screen. It
  captures the changed screens on every target and measures the spatial rules, so
  that a review judges images and not source text.
metadata:
  version: "0.1.0"
---

# Visual check before a UI review

A reviewer that reads only the diff misses what the screen shows. This skill produces the images and the measurements that the build and review stages of an sdlc change need. It never replaces the product lead's eyes on a new design; it makes sure there is something to look at.

## What to capture

Read the targets from "Platforms and sizes" in `docs/sdlc/design-system.md`. When the file names none, use these and say so:

| Product | Targets |
|---|---|
| Web | widths 375, 768 and 1280; light and dark |
| Phone app | one small phone and one large phone per platform; light and dark; text scale 1.0 and 1.3 |
| iPad | one iPad in portrait and landscape; a split-view width when the screen has a list or a form |

Capture every screen or specimen the change touches, in each state the change affects (at least rest, one error or empty state, and any open overlay).

## How to capture

Use the repo's own tool first. Look for it in `docs/sdlc/setup.md`, the UI rules file and `tools/`. Run it exactly as documented.

When the repo has no tool:

- **Web.** Start the app the way the repo documents, against test data and never against a shared or production database. Drive a headless browser to each route or gallery specimen at each width and theme and save one PNG per combination. Stop every process the check started. For a static page or an HTML prototype, `../design-prototype/scripts/capture-screens.mjs` does this and writes an overflow report (it needs Playwright).
- **Flutter, Android.** Run the app on an emulator or a connected device and save screenshots with `adb exec-out screencap -p`. Set dark mode and font scale through the device settings or `adb shell cmd uimode night yes` and `adb shell settings put system font_scale 1.3`; restore both afterwards.
- **Flutter or native, iOS and iPadOS.** On a Mac only. Boot the reference simulators and save screenshots with `xcrun simctl io <device> screenshot <file>`. Switch appearance with `xcrun simctl ui <device> appearance dark`. On a machine that is not a Mac, record "iOS and iPadOS: not run (no Mac)" and leave the criterion open; do not infer the iOS result from Android.
- **Shared widgets.** Where the repo has golden tests, update and read the goldens for the changed widgets as well.

Where images go depends on whether anyone will cite them:

- Images a product lead approves (a design change's acceptance, a token or gallery approval) and images a ship change cites go in the change's work folder, `<work>/ui/` (`.sdlc/state/<change>/ui/` in an integrated repo; `scaffold.py paths <change>` names it), and are committed, because the record must outlive the session.
- Where `.sdlc/config.json` turns on `guards.ui_evidence`, sdlc's `ship.py` refuses a UI change without a before and an after image of each screen in the change's `## UI mapping`, named `<screen>-before.png` and `<screen>-after.png` in `<work>/ui/`. Make those two for every mapped screen in the same run, beside the full set.
- Every other shot (a build-time check, a re-capture during a fix round) goes under `.sdlc/.work/shots/<change>/`, which git ignores.

Name each file `<screen>-<state>-<target>-<theme>.png`. The change's document lists the images and their folder.

**Browser for captures on Windows.** Playwright's bundled Chromium often does not match the installed Playwright version (seen with `chromium-1248` and Playwright 1.65). Launch the installed Edge with `chromium.launch({ channel: 'msedge' })` instead of downloading a browser, and install Playwright in a scratch folder outside the repo when the plan names no new dependency.

Starting a dev server, an emulator or a simulator needs the user's go-ahead where the repo's local rules say so. Ask once for the whole check.

## What to measure

Open every image and look at it. Then check, by tool where the repo has one and by eye otherwise:

1. Nothing overflows or is clipped; no horizontal scroll on the web.
2. Text and bare icons keep the content inset of their surface; boxes keep the box inset; corners are concentric.
3. Controls in one row share a height and a baseline; left and right padding match.
4. Every tap target meets the minimum for the platform.
5. Each state is visible on its surface in every theme; text meets the contrast the design system asks for.
6. Fields on a phone are not smaller than the minimum text size.
7. Safe areas, the keyboard and the home indicator do not cover content.
8. On iPad the wide layout is the one the brief describes, in both orientations.
9. The screen matches the approved images of its design change, where there is one.

## What to record

In the change's document, before asking for review:

- the command used and the machine it ran on
- the count of images and where they are
- each finding with the image that shows it, and whether it was fixed
- every target that was not captured, with the reason

If nothing could be captured, write "Visual check: not run" and the reason. The UI review is then incomplete, and the Review section must say so.
