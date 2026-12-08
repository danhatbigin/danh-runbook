---
name: design-tokens
description: >
  This skill should be used when a product needs its design tokens defined,
  extracted or re-approved before UI work: "duyệt token", "token playground",
  "design tokens", "chọn màu và font cho sản phẩm", "design system v2",
  "đổi token", "chọn shadcn hay HeroUI", or at the first design change of a new
  product. It enforces the UI-library gate, builds the token set, and scaffolds
  a Token Playground rendered from the real installed components so that the
  product lead approves tokens by seeing them, once.
metadata:
  version: "0.2.0"
  inherited-from: "danh-method 0.5.0 design-tokens"
---

# Design tokens: approve them on real components

The product lead approves tokens by seeing and adjusting them on the real components of the project, in light and dark, on a Token Playground. Approved once, the set is what every prototype and every screen uses. Never ask for approval on raw CSS or JSON, or on a hand-made page without real components.

**Where this sits in sdlc.** Token work is a design change (see the skill `runbook`): its acceptance is the approved playground, and it merges before the first prototype of the product. Run it again when tokens change materially. Terms from the inherited reference files are mapped to sdlc in `../runbook/references/inherited-map.md`.

**Scope.** The scripts support web projects on shadcn/ui or HeroUI. For a Flutter or native app there is no playground script: tokens live in the theme file the design system names, and the equivalent evidence is a gallery screen in the app that shows the shared widgets in both themes, captured with the skill `visual-check`. Say so; do not force the web scripts onto an app.

Scripts are in `scripts/` under this skill's base directory.

## 0. Optional lookup tool

Run `node <base>/scripts/check-uipro.mjs --json`. If ui-ux-pro-max is present, note its `searchScript` and `designSystemSkill` for step 2. If it is absent, do not install it silently: ask once, with the reasons in `references/install-ui-ux-pro-max.md`. On a no, continue by hand and write "no ui-ux-pro-max lookup" in the notes. Do not ask again in the same session.

## 1. Hard gate: one UI library, installed

1. `node <base>/scripts/check-ui-packages.mjs --root <project> --json` reports what the project has.
2. A project uses exactly one of shadcn/ui or HeroUI, never both. If `docs/sdlc/design-system.md` does not name it, show the scan and ask the user to choose.
3. `node <base>/scripts/check-ui-packages.mjs --root <project> --ui <shadcn|heroui> --json`. On `ready: false`, stop. Report what is missing, ask permission to install it (`references/install-ui-packages.md`), install on the change's branch, and check again. Never switch to the other library quietly, and never fall back to a hand-made HTML page.
4. On `ready: true`, record the choice in `docs/sdlc/design-system.md`.

## 2. The token set

| Situation | Source |
|---|---|
| A codebase exists | The real token CSS files (`globals.css`, `*-tokens.css`, `@theme`). Use them as they are; do not rewrite them. |
| The client has a brand guideline | Its colours, fonts and icon style |
| Nothing yet | The product type and the feeling it should create; see `../runbook/references/design-workflow.md`, Stage 2 |

For a new set:

- Primary in five shades (hover, active, disabled and so on). Proportions 60 neutral, 30 secondary, 10 accent.
- Fonts mapped by role: display, heading, body, UI label. Check at display size where there is a marketing surface. Limit the weights to those in use. Decide the icon direction (outline or filled, stroke).
- Three layers: primitive, semantic, component, with a `dark` block. With shadcn/ui the semantic layer has every pair in `references/shadcn-token-map.md`.
- Radius by role (card, tile, popover, item), inner radius = outer radius minus the padding; not one number per screen.
- With ui-ux-pro-max, use its suggestions as material to argue with; the rules above decide.

**Approve a direction before tuning values.** The first round shows two or three complete directions side by side on the same components (each with its reference and one line on the feeling it aims for), and the product lead picks one. Only then tune single values, and batch every remark of a round into one revision. Ask for the hard constraints up front (borders or none, contrast floor, icon set, nav pattern) so they are not found one per round. Token sets approved one value at a time took 7 rounds on one product and 3 on another.

## 3. Build the Token Playground

```
node <base>/scripts/scaffold-playground.mjs --root <project> --ui <shadcn|heroui> --css <tokens.css>
```

It renders the real installed components beside live controls (theme colour, radius, fonts, light and dark, density, shadow) and exports the adjusted set as CSS, JSON and Markdown. Details: `references/token-playground.md`. The export is a proposal; it does not write back to the design system.

Optional appendix: `scripts/render-token-page.mjs` writes a static token table with WCAG AA contrast checks (`references/token-page-spec.md`). It is a reference page, never the approval evidence.

Then:

1. Capture the playground at 1440, 768 and 390 in light and dark (`../design-prototype/scripts/capture-screens.mjs`, or the skill `visual-check`).
2. Read the contrast checks. A pair under AA is not fixed silently: write it in the notes with a proposal ("primary-foreground to #FAFAF8 gives 6.1:1").
3. Where code exists and ui-ux-pro-max is available, list hard-coded colours and spacing with its validator and add the result to the notes.

## 4. Approval

Send the product lead three to five lines: what to open; how many pairs pass AA in each theme; what needs a decision (failing pairs, a colour with no dark value, a font with no file); whether ui-ux-pro-max was used; confirmation that real components are rendered.

When approved, in the same design change:

- Write `knowledge/design/tokens/TOKENS-NOTES.md`: version, date, who approved, source files with their commit or hash.
- Point `docs/sdlc/design-system.md` at the approved set and add the document to `knowledge/index.md`.
- From then on prototypes and screens use only these tokens. A new token means coming back to this skill, not adding one inside a prototype.

When tokens change later: rebuild, write "Changes since v<n>" in the notes, get approval again, and re-check every prototype and shipped screen that uses a changed token (skill `design-review`).
