# Template: UI rules for a Flutter app (Android, iOS, iPadOS)

Add these lines to the project-owned UI rules file in `.claude/rules/` (the one whose `paths:` cover `lib/screens/**`, `lib/widgets/**` and the theme files). Keep the lines the file already has; do not edit a rules file that sdlc generates from its policy.

```markdown
- Before writing UI, read `docs/sdlc/design-system.md` and reuse the shared widgets it names. A new
  widget, variant or theme value needs a stated reason and goes into the shared set, not inline.
- A new screen, a new visual rule or a new shared widget is settled in a design change before the
  change that ships it. The ship change links the approved images.
- Colours, type, spacing, radius and shadows come from the theme and its constants. No literal colour,
  no magic number for padding outside the spacing scale.
- Every screen handles loading, empty, error and success, in light and dark, and stays usable at a
  text scale of 1.3 (Android font scale, iOS Dynamic Type).
- Tap targets are at least 48 by 48 dp on Android and 44 by 44 pt on iOS and iPadOS.
- Respect safe areas, the keyboard and the system back gesture on every screen.
- iPadOS is not a stretched phone: decide per screen what the wide layout is (two panes, a centred
  column with a maximum width, or a grid), support both orientations and multitasking sizes, and keep
  pointer and hardware-keyboard use working where the screen has lists or forms.
- Nothing animates while the user is idle unless the design system names it. A continuous animation
  on a main screen needs a measurement of frame time and idle CPU on the low-end reference device.
- No work in `build()` beyond building: no `setState`, no I/O, no decoding. A stream or box listener
  is cancelled in `dispose()`.
- When fixing a review finding about a state or a rule, first write every case of the same kind as a
  table, add tests for the whole table, then fix.
- After changing a shared widget or a screen, run <the visual check command> and look at the images
  on every reference device, in both themes, before asking for review. A UI review without the images
  is incomplete; say so in the review record when they could not be made.
```
