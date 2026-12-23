# BiTFORGE Studio 4.1 — Services and Network Infrastructure

Install over Studio 4.0. Back up any edits to the six existing files listed
below before extracting. No package installation or database migration is needed.

## Installation

Stop the development server. Place the archive in the project root, then run

```bash
unzip -o bitforge-studio-4.1-services-patch.zip
npm run typecheck
npm run build
npm run dev
```

Open http://localhost:3000/services and
http://localhost:3000/services/network-infrastructure.

In a second terminal, check the running site from the project root.

```bash
node tools/verify-navigation-40.mjs http://localhost:3000
node tools/verify-services-41.mjs http://localhost:3000
```

## Review

- Use Explore, the homepage Reveal, the sitemap or search to open Network Infrastructure.
  Enterprise Systems keeps its own page. The existing Managed Services URL is unchanged.
- On Services, try all three filters and return to All services. There are nine cards.
  The other eight detail pages retain the prior shared layout.
- On Network Infrastructure, switch between Office, Campus and Multi-site.
  The diagrams are simplified examples. They do not describe installed client networks.
- Expand a capability and follow Start a project to the form. Confirm the service
  descriptions, operational scope and contact address before publishing.
- On both pages the BitAI control sits beside Explore so it cannot cover form fields.
  The WebP illustrations have a short Canvas light animation. Move the pointer
  across the art or tap it to replay. Reduced motion leaves the art still.

## Enquiries

Both forms use the existing /api/v1/contact route. The categories are Services
and Network Infrastructure. The route stores submissions in the inquiry table.
It requires the existing Prisma database, Redis and RATE_LIMIT_SECRET settings.
The separate email link opens the visitor's email client using info@bitforge.com.
No notification service was added. Verify a real submission in your configured
test environment before launch.

## Existing files replaced

- src/app/(marketing)/services/page.tsx
- src/app/(marketing)/services/managed-services/page.tsx
- src/components/layout/navigation/directory.ts
- src/content/pages.json
- src/three/studio/revealChoreography.ts
- tools/verify-navigation-40.mjs

New files implement the network route, shared services components, two WebP
assets, a verification script and these notes. The homepage change updates
the network link target only. To revert, restore the six files above from
Studio 4.0 and remove the new files listed in the archive.
