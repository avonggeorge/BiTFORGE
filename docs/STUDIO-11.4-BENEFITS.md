# Studio 11.4 — Beyond the Paycheck

Incremental patch after Studio 11.3. Extract at the existing project root. No new dependencies or migrations.

- /careers/benefits: original conceptual workplace artwork, six proposed benefits themes, current publication status, FAQs and an interactive priorities planner.
- Select up to three areas. The planner generates two discussion questions per selected topic in selection order. Deselect or clear to revise. Download a plain-text guide.
- React state is session-only; refreshing or leaving resets it. No data is stored or submitted. No enrollment, benefits calculator, employment agreement, financial advice or automatic eligibility determination.
- No compensation, leave, insurance, allowances, flexibility, facilities or other employment benefits are confirmed or promised. Owner approval of real role-specific written terms is needed before publishing actual benefits.
- Existing career navigation, global search and sitemaps remain intact.

Validation:
```bash
npm run typecheck
npm run build
node tools/verify-benefits-114.mjs
npm run start
# In another terminal:
node tools/verify-benefits-114.mjs http://localhost:3000
```
