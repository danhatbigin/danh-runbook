# Design sources and what each is for

**Status: under research. No paid source has been chosen.** Until the user records a decision here, treat every source below as a candidate, use only what the session actually has connected, and do not tell the user that a source is "the one in use".

Two kinds of source feed design, and they enter sdlc at different points. Do not mix them up.

| Kind | What it gives | Enters sdlc through | How often |
|---|---|---|---|
| Reference | Screens and flows of real shipped products: how others solved the same problem | the design brief of one change | every UI change |
| Kit | Components, templates and assets to build from, as design files or code | `docs/sdlc/design-system.md`, adopted in a design change | once per product, then rarely |

A kit is never browsed per feature. Once a product has adopted its component base, a new screen reuses that base; a second kit beside it is a consistency defect.

## Order of use for a design brief

1. Approved references in the repo's design system.
2. The product's own shipped screens.
3. A reference library of real products, through its connector, when the session has one. With none connected, search the web for the pattern or ask the user for screenshots, and say which was used.
4. Platform guidance: Material 3 for Android, the Human Interface Guidelines for iOS and iPadOS.
5. One competitor from the target store.

## Candidates under research

| Source | Kind | What it is | Would fit |
|---|---|---|---|
| Mobbin | Reference | A library of real app and web screens and flows, with a connector for agents that returns images and links, no code | the reference step of every design brief |
| shadcn studio | Kit | Blocks and templates for shadcn/ui; a licence is already held and it has been used as a structural reference on web admin work | web products on shadcn/ui |
| Dynamic Layer | Kit | A mobile app UI kit as a design file with Flutter code | a Flutter app that needs a new component base |
| Craftwork | Kit | A marketplace of UI kits, templates, illustrations, icons, fonts and coded components, with a connector for agents | marketing pages, store graphics, illustration and icon needs |
| Setproduct | Kit | Design-file UI kits and some coded kits, bought per product | a single kit that matches a specific need |

When a source is chosen, record here: the date, who decided, the plan, and what it is used for. Prices and plan limits change; read the vendor's page on the day, do not quote them from memory.

Check before adopting a kit: whether the licence covers a team and a shared repository, not only one person; whether the code matches the stack and the architecture the repo already has; whether tablets are covered when the product targets iPad.

## Rules for any source

- Borrow the pattern (structure, order, states, behaviour). Never copy another product's artwork, illustrations, icons, wording or brand, and never copy a kit's source into a product that is meant to be the team's own work; rebuild it on the product's tokens and components.
- Do not build a private store out of a reference library: no bulk download, crawl, cache or archive of its screens, and no dataset made from its results. Keep the link, the library's own collections, and notes in your own words. Read the library's terms before any other kind of reuse.
- One account is one person. Do not share a login with a teammate or give it to an unattended job.
- Record where each reference was seen, so it can be found again.
- A reference becomes an approved reference only when the product lead says so, and it is stored as a link with the reason, not as a copied image set.
