# BiTFORGE Studio 7.5 — Cybersecurity Technology

Apply after Studio 7.4. Extract into the existing project root, replacing the Cybersecurity technology page. No new npm dependencies.

```bash
npm run typecheck
node tools/verify-cyber-75.mjs
npm run build
npm run dev
```

Open http://localhost:3000/technology/cybersecurity.

Optional route and asset checks with a running server:

```bash
node tools/verify-cyber-75.mjs http://localhost:3000
```

## Access lab

The fictional campus gateway has three roles (guest, staff and network admin), four resources, and three independent controls. The public web and learning portal are available to all roles. Staff records are restricted to verified staff; the network console is restricted to verified network administrators. An infrastructure administrator does not automatically have access to personnel records.

Select a verified or unverified hypothetical session, toggle controls, and inspect any matrix cell. The gateway denies a request whenever any enabled control blocks it. The default configuration separates guests but lacks role and verification enforcement. With a verified session, two of the twelve decisions grant excess permissions. With an unverified session, four grant excess permissions. Enable the role and verification controls to eliminate all modeled excess permissions. Required public access is always maintained by design.

All role labels and verification states are synthetic inputs assumed to be supplied by a trusted identity system. This is an illustrative access decision model, not an actual firewall, identity provider, security product or VLAN implementation. It performs no network requests, scanning or enforcement. It omits protocols, real authentication, monitoring, compromise and hardware limitations. No security guarantee follows from this model.

The hero artwork is a static WebP with finite CSS light sweeps replayable by pointer/touch, and reduced-motion support. The existing inquiry component is reused; live enquiry delivery depends on backend configuration and has not been confirmed.

## Patch files

- `src/app/(marketing)/technology/cybersecurity/page.tsx`
- `src/experiences/technology/cyber/PolicyLab.tsx`
- `src/experiences/technology/cyber/policy.ts`
- `src/experiences/technology/cyber/cyber.css`
- `public/technology/cybersecurity.webp`
- `tools/verify-cyber-75.mjs`
- `docs/STUDIO-7.5.md`

Next: Edge Computing.
