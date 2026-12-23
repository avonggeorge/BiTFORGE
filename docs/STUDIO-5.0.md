# BiTFORGE Studio 5.0 — Solutions overview

This patch is for a Studio 4.9 installation. It replaces only `src/app/(marketing)/solutions/page.tsx`. Back up local edits to that file before extracting. The six solution detail pages keep their existing content. No new packages, credentials or database changes are needed.

## Installation

Stop the development server and place the ZIP beside `package.json`. Run these commands from the project root.

```bash
unzip -o bitforge-studio-5.0-solutions-patch.zip
npm run typecheck && npm run build && npm run dev
```

Open [Solutions](http://localhost:3000/solutions). Use the port printed by Next.js if it differs. Hover over the globe or tap it to replay the light effects. The page respects the device's reduced motion preference.

## Try the finder

Choose **Find a solution**. Select a goal using the buttons or the dropdown on a small screen. The panel suggests a pilot and links to three relevant service pages. These are editorial suggestions, not an assessment of a visitor's systems.

| Goal | Solution | Suggested pilot |
| --- | --- | --- |
| Connect teams and records | Enterprise Solutions | Reconcile an order across warehouse and finance records |
| Launch a digital product | Startup Solutions | Test one customer booking journey |
| Move public services online | Government Solutions | Test a permit application with a small group |
| Monitor city infrastructure | Smart Cities | Track a streetlight fault and confirm a repair |
| Reduce production downtime | Industry 4.0 | Check proposed alerts against maintenance records |
| Replace ageing infrastructure | Infrastructure Modernization | Move one low-risk workload and test recovery |

**Explore solution** opens the corresponding detail route. **All solutions** goes directly to the directory. All six directory links are present in the server-rendered HTML.

**Discuss this project** selects that solution in the enquiry section. Visitors can change the project area before submitting. **Help me choose** sends the general Solutions category. Changing the topic leaves any draft message intact. The form uses the existing contact API, which needs the site's database and rate-limit configuration for live submissions.

## Verification

Check the goals and service mappings without starting the site.

```bash
node tools/verify-solutions-50.mjs --catalog
```

With the site running, open a second terminal and run the following command from the project root.

```bash
node tools/verify-solutions-50.mjs http://localhost:3000
```

This also checks the overview, all six destinations, all nine services, search, sitemaps, artwork and enquiry markup. Neither check submits an enquiry.

## Added files

- `public/solutions/ecosystem.webp` contains the globe illustration.
- `src/experiences/solutions/catalog.ts` maps challenges to pilot projects and existing routes.
- `src/experiences/solutions/SolutionFinder.tsx` provides the interactive finder, icons, globe effects and enquiry topic.
- `src/experiences/solutions/solutions.css` styles the overview and its responsive layouts.
- `tools/verify-solutions-50.mjs` checks the catalogue and site integration.
- `docs/STUDIO-5.0.md` contains these notes.
