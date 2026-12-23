# BiTFORGE Studio 8.3 — Government: Public services without friction

Apply after Studio 8.2. Extract into the existing project root with overwrite enabled. No new dependencies or backend changes.

```bash
npm run typecheck
node tools/verify-government-83.mjs
npm run build
npm run dev
```

Open http://localhost:3000/industries/government. Optional HTTP check: `node tools/verify-government-83.mjs http://localhost:3000`.

## Civic engine
A fictional community hall request passes four demo checks in order: permission, a sample verified contact attestation, a group size at or below 30, and an open slot. Digital and staff-assisted channels use identical conditions. Received means the request passed the teaching rules; it is not a confirmed booking. Waitlisted is illustrative only, no real waitlist exists. A review request can be recorded locally after an eligible stopped or waitlisted result, without altering the decision. No real credential validation, citizen identity, adjudication, appeal, reservation or case storage occurs. All inputs are synthetic and changes reset the case. The permission gate is a model choice, not a claim about the lawful basis for real public-sector processing.

The artwork depicts a fictional, West African-inspired civic centre rather than an actual government building. All 2036 scenarios are conceptual, not policy claims or deployed services. Other pages remain unchanged. Existing inquiry form reused; live delivery unverified.
