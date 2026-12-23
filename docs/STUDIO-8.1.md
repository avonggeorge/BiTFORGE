# BiTFORGE Studio 8.1 — Finance: Programmable Trust

Apply after Studio 8.0. Extract the ZIP in the existing project root with overwrite enabled. No new dependencies or backend changes.

```bash
npm run typecheck
node tools/verify-finance-81.mjs
npm run build
npm run dev
```

Open http://localhost:3000/industries/finance. Optional HTTP test: `node tools/verify-finance-81.mjs http://localhost:3000`.

## Transaction lab
All amounts are fictional credits. Starting sender and recipient balances are 10,000 and 1,500. The demo evaluates credential, beneficiary policy and independent review, available funds, and rail availability in order. Any stop prevents later checks. The settlement outcome alone posts matching debit and credit; balances otherwise remain unchanged. A queued intent does not reserve funds in this model, nor automatically retry. The selected review represents a hypothetical independent decision; changes reset the entire simulation. No personal information, real payments, fraud model, actual credential service, financial advice, bank, blockchain or payment rail connection is involved. Production systems require real authorization, compliance, atomic posting, concurrency control, reconciliation, security, and validation. All 2036 applications are conceptual.

New Finance hero artwork, four future concepts, lab and engineering foundations. Other routes remain unchanged. Existing inquiry form is reused; live delivery is not verified.
