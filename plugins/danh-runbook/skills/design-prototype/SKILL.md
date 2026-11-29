---
name: design-prototype
description: >
  This skill should be used to build the approved preview of a new screen or
  flow before any product code is written: "làm prototype", "preview HTML",
  "dựng preview để duyệt", "design change cho màn này", "prototype trước khi
  code", "vòng sửa prototype", or whenever the runbook calls for a design
  change. It produces a double-click HTML prototype rendered from the project's
  real components, with every state, fictional data, a dev bar, adjustable
  token parameters, design notes and review screenshots.
metadata:
  version: "0.2.0"
  inherited-from: "danh-method 0.5.0 design-prototype"
---

# Design prototype: the preview gate

A preview that renders is the shared language between the product lead and the agent: faster than a design file, more exact than words. No approved preview, no UI code.

**Where this sits in sdlc.** This is the body of a design change (see the skill `runbook`). The change's acceptance criteria are the approved prototype and its screenshots. The ship change is cut after it merges and cites them. Terms from the inherited reference files are mapped to sdlc in `../runbook/references/inherited-map.md`.

**Scope.** HTML prototypes are for web products. For a Flutter or native app the specimen is a gallery screen inside the app, built from the shared widgets with fixture data; the deliverables below stay the same, and the images come from the skill `visual-check`.

The one who builds the prototype writes no product code, changes no product route, and does not certify its own images.

## 1. Read first, in this order

1. The change's intent with its design brief (skill `design-brief`): scope, screens, states, entry routes and tasks with their step counts.
2. `../runbook/references/design-workflow.md`, Stages 3 to 5.
3. One feature of this product that was approved and shipped: its prototype, notes and real screenshots. The new one must look and behave like the same product.
4. The approved tokens, read only (`knowledge/design/tokens/`, skill `design-tokens`). Do not invent a token; if one is missing, stop and propose it through `design-tokens`.
5. The current screen, if there is one.

## 2. Structure first, surface second

1. Render the structure and the flow from the real components of the design system, through the project's own compiler, without extra styling. Do not build HTML that imitates a component. How: `references/component-rendering.md`.
2. Check before decorating: count the real steps of every entry route and task; one primary action per decision point; the 6 by 6 limit. A miss is fixed in the structure.
3. Load the compiled CSS and the real tokens. Add the token parameter panel for light and dark with export and import as Markdown or JSON (`scripts/attach-token-editor.mjs`, `scripts/token-parameters.mjs`). An export is a proposal, never a write-back.
4. Follow `references/design-rules.md`. Where the repo's `docs/sdlc/design-system.md` is more specific, the repo wins.

## 3. Deliverables

Work in `.sdlc/.work/design/<change>/`. Details in `references/prototype-spec.md`.

1. `prototype/<screen>.html` with bundled CSS and JS from the real components, provenance (source hashes) and token parameters. It opens on a double-click, needs no server and calls no network except web fonts. It has a collapsible dev bar (role, theme, page, state, proposals switch), fictional data rich enough for every state to appear naturally, drawers that open and close, and primary actions that visibly change state.
2. Every screen and state the brief lists.
3. A prototype test script for every state: at most one filled button per screen, no repeated action, the 6 by 6 limit, the step counts.
4. `DESIGN-NOTES.md` from `references/design-notes-template.md`: the checklist of routes and tasks with real step counts, components reused and new (with reasons), assumptions, questions for the product lead, and proposals outside scope (shown only behind the proposals switch).
5. Review images: the session running the change renders the prototype and captures 1440, 768 and 390 in light and dark, checks overflow, and writes the review rounds (`references/review-templates.md`):

```
node <base>/scripts/capture-screens.mjs <prototype.html> <out-dir> --states "S1:role=coach,S3:role=coach&drawer=D1"
```

It needs Playwright. Without it, use whatever browser tool the session has, or record that the images were not made.

A product decision is never made inside the prototype. Write the question in the notes and ask. When a choice is needed for the prototype to be complete, take the safest option and mark it "assumption chosen".

## 4. Revision rounds

The product lead reviews part by part. In each round:

- Change only the items named. Write "Round n: what changed" in the notes; date every new decision.
- Re-capture the screens affected and update the review with real measurements.
- An answer that is a rule and not a one-off goes to the design system or the UI rules file, proposed in the change's Review section.

## 5. Approval and hand-over

When the product lead approves:

- Copy the approved prototype, notes and images to `knowledge/design/<screen>/`, add it to `knowledge/index.md`, and record "Preview v<x> approved <date>" in the change's document. That is the design change's evidence.
- Only after the product lead approves an exported token set is a task opened to load it into the design system, rebuild the playground and the prototype, and check every caller affected. Never update product code from a preview.
- The ship change's intent links `knowledge/design/<screen>/`. A visual difference from it is a defect.
