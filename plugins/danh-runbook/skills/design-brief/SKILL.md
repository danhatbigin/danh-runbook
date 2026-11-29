---
name: design-brief
description: >
  This skill should be used during the plan stage of any sdlc change that adds or
  changes UI, and when the user says "design brief", "tìm reference", "tham khảo
  app nào", "inspiration cho màn này", "màn này nên làm theo pattern nào",
  "teardown đối thủ", or asks for design references for a screen. It gathers
  approved references, real-product screens, platform guidance and one competitor,
  and writes the design brief block that the change's intent carries.
metadata:
  version: "0.3.0"
---

# Design brief for a UI change

References exist to serve one sdlc artifact: the design brief inside a change's intent or spec. Durable lessons go to one other place: `docs/sdlc/design-system.md`. Do not collect references anywhere else, and do not start a UI plan without the brief.

## Step 1: read what the product already decided

1. `docs/sdlc/design-system.md`: tokens, shared components, spatial rules, overlays, platform notes and the "Approved references" table.
2. The component catalog or gallery the design system names. List the components this screen can reuse.
3. The product requirements (`prd` in `.sdlc/config.json`) for the users and the job of this screen.

If the design system has no spatial rules or no approved references yet, say so in the brief and suggest `runbook-setup` item 5. Carry on with what exists.

## Step 2: gather references, in this order

Stop as soon as there are three good ones. More references make a weaker brief.

1. **Approved references** in the design system that match the pattern. These win over anything found later.
2. **The product's own screens** that already solve a similar problem. Consistency with them beats an outside model.
3. **Real shipped products.** Use a connected reference library when the session has one; `references/sources.md` says which source serves which purpose. Search by the pattern and the platform ("paywall iOS", "exam result screen", "list-detail iPad"), not by brand. With no such tool, search the web for the pattern, or ask the user for screenshots; say which was used.
4. **Platform guidance** for each target: Material 3 on Android; Apple's Human Interface Guidelines on iOS and iPadOS, including size classes, multitasking, pointer and keyboard on iPad. Use the session's platform design skill if one is available. Quote the guideline by name; do not restate it from memory when it can be looked up.
5. **One competitor**, the strongest app in the same category on the target store. Note what it does on this screen and what this product will do differently.

**Candidates from the product's kit.** Where the design system names a block or template kit for the product (for example a shadcn/ui block library on a web product), also pull two or three candidate blocks for the screen from that kit, through its connector when the session has one. Show them as images side by side and let the product lead pick; record the pick and the date. A candidate is a starting structure: it is rebuilt on the product's tokens and shared components, and its source is not copied.

For each reference record: product and screen, where it was seen (link, or tool and id), the platform, and the one thing to borrow. A reference describes a pattern: structure, order, states, behaviour. Never copy another product's artwork, illustrations, icons, wording or brand.

## Step 3: write the brief

Place this block in the change's intent or spec. Keep it to one screen of text.

```markdown
## Design brief

**Screen and job:** <which screen, for whom, the one thing they come to do>
**Targets:** <platforms; widths or devices; themes>

**Reuse:** <shared components and frames this screen is built from>
**New, with reason:** <any new component, variant or token, and why reuse does not work; or "none">

**References**
| # | Product and screen | Source | Borrow | Do not borrow |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| C | <competitor> | | <what it does> | <what we do differently> |

**Routes and tasks:** <each entry route and task with its real step count; three steps at most unless the product lead records an exception>
**Structure:** <regions in order, on the smallest target first; what changes on the widest; one primary action per decision point>
**States:** <loading, empty, error, success, plus the screen's own states>
**Rules that apply:** <the spatial, overlay and platform rules from the design system this screen leans on>

**Open questions for the product lead:** <each with a recommended option>
**Acceptance images:** <the exact list to approve: each state x theme x width or device>
```

## Step 4: after the product lead decides

- Record each answer with its date in the change's document.
- When the product lead says a reference is a model for the product from now on, add it to "Approved references" in `docs/sdlc/design-system.md` in the same change, with the one-line reason. Never add one without that approval.
- When an answer is a rule and not a one-off ("on a phone a week reads as an agenda"), propose the line for the design system or the UI rules file in the change's Review section.
