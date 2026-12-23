# BiTFORGE Studio 4.2 — Software Engineering

Apply this patch to Studio 4.1. It keeps the existing Software Engineering URL, navigation, search links and contact endpoint. It adds no dependencies or database migrations.

## Installation

Stop the development server. Back up local edits to the following two files before extracting the archive.

- `src/app/(marketing)/services/software-engineering/page.tsx`
- `src/experiences/services/SignalArt.tsx`

Place the ZIP in the project root alongside `package.json` and run

```bash
unzip -o bitforge-studio-4.2-software-engineering-patch.zip
npm run typecheck && npm run build && npm run dev
```

Open [Software Engineering](http://localhost:3000/services/software-engineering). If Next.js uses another port, use the printed address instead. In a second terminal, run the page checks from the project root.

```bash
node tools/verify-software-42.mjs http://localhost:3000
```

## What to try

- Move the pointer over the artwork or tap it to replay the light pulses. The illustration stays still when reduced motion is enabled.
- Select **Try a demo**. In School portal, change Mathematics to 100 and publish. The student view should show an average of 87.3%. Choose **Edit scores** to return.
- In IT support, select a team, assign the ticket, mark it resolved and reopen it.
- In Inventory, reserve six access points. The available count should fall to 18. Choose **Release all** to restore 24.
- Switch between examples to see each one's state preserved. **Reset demo** affects only the current example. The demos use sample data in browser memory and reset when the page reloads.
- Review **What we build** and the delivery process before publishing. **Start a project** uses the existing inquiry form with the Software Engineering category. Live submissions require the existing Prisma database, Redis and rate limit settings. The included verification script checks markup, links and artwork without submitting an inquiry.

## Added files

- `public/services/software.webp`
- `src/experiences/services/software/SoftwareLab.tsx`
- `src/experiences/services/software/software.css`
- `tools/verify-software-42.mjs`
- `docs/STUDIO-4.2.md`
