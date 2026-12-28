# BiTFORGE Studio 10.4 — White Papers
Route: /resources/white-papers

Extract into the existing Studio 10.3 project root, replacing matching files.

## Experience
- Editorial publication shelf with real cover previews rendered from the PDF files.
- Three original conceptual design papers for the 2036 horizon, each with an abstract, thesis, three detailed sections, worked illustrative examples or design considerations, validation criteria, and clearly marked scope.
- Search by title, topic or concept; three topic filters; dedicated static readers with contents anchors and related paper navigation.
- Three complete downloadable four-page PDFs generated from the same JSON data used in the online readers.
- Existing original technology art is reused for the cover designs. No claims of completed projects, peer-reviewed research, security certification or future predictions.
- Site search and both sitemaps include the new reader routes. Previous page implementations and content remain unchanged.
- No added application dependencies or database changes.

## Verification
```bash
npm run typecheck
npm run build
npm run dev
# separate terminal
node tools/verify-white-papers-104.mjs http://localhost:3000
```
Open /resources/white-papers. Search, filter, read and download each publication. To regenerate PDFs after editing the JSON, optionally run `python tools/build-white-papers-104.py` in an environment with ReportLab, Pillow, PyMuPDF and the DejaVu Sans fonts in the script's documented location. Generated PDF/cover files are already included, so Python is not required for running the website.

Next: Studio 10.5 — Research Papers.
