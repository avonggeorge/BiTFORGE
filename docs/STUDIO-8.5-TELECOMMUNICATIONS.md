# Studio 8.5 — Telecommunications

Extract into your existing BiTFORGE project root after Studio 8.4. Overwrite the included paths only. No new dependencies or database/configuration changes.

Run `npm run typecheck`, `npm run build`, then `npm run dev`. Open /industries/telecommunications. Run `node tools/verify-telecommunications-85.mjs` for allocation tests, or supply the running local server URL to verify the route, search, sitemap and artwork.

The original generated orbital artwork is a conceptual illustration. The 2036 themes are speculative, not deployed technology or performance promises.

The local network operations lab models six failure conditions, 40–500 Mbps offered load, two best-effort policies and a critical flow of 40 Mbps restricted to paths with modeled delay ≤25 ms. The existing route uses fiber only; the proposal sorts paths by delay for critical traffic and allocates best effort by the selected policy. Apply and rollback affect only local UI state. Changes reset the applied state. The demo assumes divisible aggregate traffic and independent paths; it does not run routing protocols, predict convergence, measure latency or control real equipment. The existing inquiry uses the project's existing backend configuration.
