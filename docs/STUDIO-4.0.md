# BiTFORGE Studio 4.0 — Explore navigation

Apply this patch to the approved Studio 3.8.1 project. It replaces the header
in src/components/layout/Shell.tsx and preserves the footer. If you customised
that file locally, merge the Header and imports or save a copy first.

## Install

Stop the development server. Put the ZIP in the project root and run the
following commands from that directory.

```bash
unzip -o bitforge-studio-4.0-navigation-patch.zip
npm run typecheck
node tools/verify-navigation-40.mjs
npm run build
npm run dev
```

No dependency, environment, database or scene changes are required.

## Review

- Open Explore on the homepage. Services opens first. On a section page
  the menu starts with that section selected.
- Hover over a section or use Up and Down. Enter or Right moves into the
  links. Left returns to the section list. Tab moves through controls.
- Press / to search. Try "network infrastructure", "IT operations",
  "AI" and "The Invitation". Enter opens the first result. Escape
  clears a query first, then closes the menu.
- Check Home & chapters on a phone. Choose a chapter and confirm that it
  lands below the sticky header. All sections returns to the main list.
- At widths up to 760 CSS pixels the menu uses two steps. The animated
  preview is hidden at widths up to 940 pixels or heights up to 520 pixels.
  Reduced motion turns off the transitions.
- Start a project uses the existing /contact/request-demo route.

For an optional live link check with the server running, use another terminal.

```bash
node tools/verify-navigation-40.mjs http://localhost:3000
```

## Maintenance

The menu reads page titles and routes from src/content/pages.json. Add a
section description in src/components/layout/navigation/directory.ts when
introducing a new group. The six chapter titles and anchors live in the
same file. Keep these aligned with HomeExperience if the story changes.
Service aliases and colours follow the existing Reveal capability list.
Network infrastructure opens Enterprise Systems and IT operations opens
Managed Services. Search runs locally in the menu. The standalone search
page retains its original behaviour.

Explore.tsx contains the interaction logic. Orbit.tsx draws the preview
with Canvas 2D when the selection or layout changes. The stylesheet is
scoped to Explore, apart from the page scroll lock while the dialog is open.

To remove this patch, restore the previous Shell.tsx and remove the
new navigation directory, this document and tools/verify-navigation-40.mjs.
