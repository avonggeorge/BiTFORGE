# BiTFORGE Studio 10.1 — Blog
Route: /resources/blog

Extract into the existing project root over Studio 10.0.

## Experience
- Premium technology-journal masthead and original 2036 concept artwork for the featured article.
- Six original long-form editorial perspectives: infrastructure, software, intelligence, cybersecurity, operations and future systems. These are hypothetical forward-looking articles, not verified company project reports.
- Search combines case-insensitive query terms with one of six topic filters. Clear and reset actions, results count and no-match state.
- Six independent static article URLs under /resources/blog/[slug], with title/description metadata, calculated reading time, table of contents, takeaway, related articles and relevant service links. Unknown slugs return 404.
- Existing artwork from earlier patches is reused for five article illustrations.
- XML and HTML sitemaps are updated additively with article URLs. Existing navigation and search directory remain unchanged; the blog has its own article search.
- Editorial content is local TypeScript data. No CMS, publishing account, newsletter subscription, fabricated project outcomes, external authors or dependencies are introduced. Review the articles before public launch.

## Changed files
- src/app/(marketing)/resources/blog/page.tsx
- src/app/(marketing)/resources/blog/[slug]/page.tsx
- src/experiences/resources/blog/articles.ts
- src/experiences/resources/blog/BlogDirectory.tsx
- src/experiences/resources/blog/blog.css
- src/app/sitemap.ts
- src/app/sitemap/page.tsx
- public/resources/blog/future-infrastructure.webp
- tools/verify-blog-101.mjs
- docs/STUDIO-10.1-BLOG.md

## Verification
```bash
npm run typecheck
npm run build
npm run dev
# separate terminal
node tools/verify-blog-101.mjs http://localhost:3000
```

Configure SITE_URL before production deployment so article social metadata and the XML sitemap use the correct domain.

Next: Studio 10.2 — Case Studies.
