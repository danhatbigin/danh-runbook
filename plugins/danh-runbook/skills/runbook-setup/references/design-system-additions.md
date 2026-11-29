# Template: design-system additions

Add the sections below to `docs/sdlc/design-system.md` when the file lacks them. The file is project-owned; changing it needs the approval its header asks for. Take every value from the code or from a decision of the product lead. Where the project has no value yet, propose one, mark it "proposed", and ask.

```markdown
## Spatial rules
- Spacing scale: <the scale, with the token or constant names>.
- Content inset: text and bare icons sit <n> in from the edge of <outer surface>, <n> on <inner surface>,
  <n> on <row>. A box that stands inside a surface sits <n> in, so that its corner stays concentric with
  its parent's (inner radius = outer radius minus the inset).
- Radius: <the radii and which surface uses which>.
- Alignment: controls in one toolbar share one height (<n>); labels and fields in a form align on <rule>.
- Minimum target: <44 by 44 CSS px on touch screens | 48 dp on Android, 44 pt on iOS and iPadOS>.
- Minimum field text size on phones: <16px on the web>.

## Overlays
- Popover: a quick pick or a short list with at most one action per row; closes on a pick or an outside tap.
- Drawer or sheet: a record's details, a form, long content, or work kept open beside something else.
- Dialog: confirmation only.
- On a phone a popover becomes <a bottom sheet>.

## States
Every interactive element: rest, hover (pointer devices), focus-visible, pressed, disabled, loading.
Every screen: loading, empty, error, success. Each state is visible on the surface it sits on in every theme.

## Platforms and sizes
- Reference widths or devices for the visual check: <for the web: 375, 768, 1280 | for apps: one small
  phone, one large phone, one iPad in both orientations, one low-end Android phone>.
- Per platform: <Material 3 on Android; the Human Interface Guidelines on iOS and iPadOS; what this
  product keeps identical across platforms and what follows the platform>.
- Wide layouts: <what a list-detail screen becomes on a tablet; maximum content width>.

## Approved references
Screens from shipped products that the product lead approved as a model for this product. The skill
`design-brief` reads this list first and adds to it only with the product lead's approval.

| Pattern | Product and screen | Source | Why it is a model here | Approved |
|---|---|---|---|---|
| <for example: paywall> | <product, screen> | <link or tool and id> | <the one thing to borrow> | <date> |
```

A rule in "Spatial rules" that can be checked by a tool should be: name the lint or the measurement beside it, and add it in the same change when it does not exist yet.
