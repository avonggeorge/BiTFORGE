# BiTFORGE Studio 7.8 — Quantum Research & Technology Horizon 2036

Apply after Studio 7.7. Extract into the existing project root and allow overwrites. This deliberately updates all eight technology pages and the Technology directory. Existing foundational experiments are retained and now sit inside optional disclosures on the first seven pages. No new dependencies or backend changes.

```bash
npm run typecheck
node tools/verify-horizon-78.mjs
npm run build
npm run dev
```

Open http://localhost:3000/technology and http://localhost:3000/technology/quantum-research.

## 2036 concept direction

The eight disciplines have 24 independently authored application scenarios, with concept workflows and engineering constraints. The scenario selector changes the focused narrative on each page. Existing hero art is preserved for the first seven pages; Quantum Research has new custom artwork. The older campus/Wi-Fi experiments are now optional foundations rather than primary experiences. This is not a complete redesign of those experiments or a claim of future capabilities. The forecasts are speculative concepts, not guaranteed developments or deployed BiTFORGE services.

## Quantum lab

The initial circuit H–Z–H produces |1⟩ with ideal probability 1. H alone creates a balanced superposition; H–H returns to |0⟩. The simulator supports up to six real-amplitude H/X/Z gates. The displayed ideal Bloch sphere X–Z plane points from the origin to (2αβ, 0, α²−β²). A selected readout mixture interpolates the ideal probabilities with a fair coin; it is not a calibrated hardware noise model. A repeatable seeded pseudo-random sampler generates 100 independent simulated shots. The circuit/noise tests cover every gate sequence of length 0 through 6, at all four readout settings (4,372 states).

This is a classical teaching simulation and does not model entanglement, complex phase gates, quantum error correction, or connect to a quantum computer. The inquiry form uses the existing backend; live delivery has not been verified.

## Files

All changes are included with exact project-relative paths. The new shared horizon component, content and styles are isolated to the Technology routes. No other marketing sections are changed.

Optional HTTP verification: `node tools/verify-horizon-78.mjs http://localhost:3000`.
