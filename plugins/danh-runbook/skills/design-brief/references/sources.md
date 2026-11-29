# Design sources and what each is for

Two kinds of source feed design, and they enter sdlc at different points. Do not mix them up.

| Kind | What it gives | Enters sdlc through | How often |
|---|---|---|---|
| Reference | Screens and flows of real shipped products: how others solved the same problem | the design brief of one change | every UI change |
| Kit | Components, templates and assets to build from, as design files or code | `docs/sdlc/design-system.md`, adopted in a design change | once per product, then rarely |

A kit is never browsed per feature. Once a product has adopted its component base, a new screen reuses that base; a second kit beside it is a consistency defect.

## Order of use for a design brief

1. Approved references in the repo's design system.
2. The product's own shipped screens.
3. A reference library of real products, through its connector when the session has one. Mobbin is the reference library in use: its connector searches screens, flows and website sections and returns images with links. It returns no code and no design files; it is for patterns.
4. Platform guidance: Material 3 for Android, the Human Interface Guidelines for iOS and iPadOS.
5. One competitor from the target store.

## Kits known to the team

Adopt one only through a design change that records the licence, the version and who approved it.

| Source | What it is | Fits |
|---|---|---|
| shadcn studio | Blocks and templates for shadcn/ui, already used for web admin work | web products on shadcn/ui |
| Dynamic Layer | A mobile app UI kit as a design file with Flutter code | a Flutter app that needs a new component base |
| Craftwork | A marketplace of UI kits, templates, illustrations, icons, fonts and coded components, with a connector for agents | marketing pages, store graphics, illustration and icon needs |
| Setproduct | Design-file UI kits and some coded kits, bought per product | a single kit that matches a specific need |

Check before adopting: whether the licence covers a team and a shared repository, not only one person; whether the code matches the stack and the architecture the repo already has; whether tablets are covered when the product targets iPad. Prices and plan limits change; read the vendor's page on the day, do not quote them from memory.

## Rules for any source

- Borrow the pattern (structure, order, states, behaviour). Never copy another product's artwork, illustrations, icons, wording or brand.
- Record where each reference was seen, so it can be found again.
- A reference becomes an approved reference only when the product lead says so.
