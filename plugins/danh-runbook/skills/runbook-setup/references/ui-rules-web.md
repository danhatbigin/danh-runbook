# Template: UI rules for a web repo

Add these lines to the project-owned UI rules file in `.claude/rules/` (the one whose `paths:` cover the app's screens and components). Keep the lines the file already has; do not edit a rules file that sdlc generates from its policy.

```markdown
- Before writing UI, look the components up in <the component catalog> and read `docs/sdlc/design-system.md`.
  Reuse first; a new component, variant or token needs a stated reason and goes into the design system.
- A new screen, a new visual rule or a new shared component is settled in a design change before the
  change that ships it. The ship change links the approved images.
- Spacing, radius, type and colour come from tokens. Text and bare icons keep the content inset of the
  surface they sit on; a box inside a surface keeps the box inset, so that corners stay concentric
  (values: `docs/sdlc/design-system.md`).
- Every interactive element has hover, focus-visible, active, disabled and loading states where they
  apply, in both themes. A state shown in the gallery must be visible on the surface it sits on.
- Touch targets are at least 44 by 44 CSS px on touch screens. Fields are at least 16px on phones.
- Choose the overlay by the work it holds: a popover for a quick pick or a short list, a drawer for a
  record, a form or long content, a dialog for confirmation only (`docs/sdlc/design-system.md`).
- Design for the phone width first where the screen is used on phones: decide what each view becomes
  on a phone, do not shrink the desktop layout.
- When a shared component replaces a raw element, check the rendered class output, not the source
  string, and pass layout classes only.
- When fixing a review finding about a state or a rule, first write every case of the same kind as a
  table, add tests for the whole table, then fix.
- After changing a shared component, a frame or a screen, run <the visual check command> and look at
  the images in both themes and at every target width before asking for review. A UI review without
  the images is incomplete; say so in the review record when they could not be made.
```
