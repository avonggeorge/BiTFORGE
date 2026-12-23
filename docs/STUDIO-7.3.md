# BiTFORGE Studio 7.3 — Generative AI

Install after Studio 7.2. This patch replaces the Generative AI detail page and adds a campus help desk exercise. It leaves the existing navigation, service pages and BitAI product unchanged.

## Install

Stop the development server. Back up any local edits to `src/app/(marketing)/technology/generative-ai/page.tsx`. Put the ZIP beside `package.json` and run these commands from the project root.

```bash
unzip -o bitforge-studio-7.3-generative-ai-patch.zip
node tools/verify-generative-73.mjs
npm run typecheck && npm run build && npm run dev
```

Open [Generative AI](http://localhost:3000/technology/generative-ai) or follow the next link on Machine Learning. Use the port shown in your terminal if it differs. Hover over or tap the hummingbird to replay the light effects. Reduced motion preferences disable the animation.

No additional packages, AI provider credentials or database changes are needed.

## Review a reply

1. Choose **Try the demo** and open **Changing devices**.
2. Select the first sentence. Choose **a** after “You can use your voucher on” to see the model complete the phrase “a single device at a time.”
3. Compare each sentence with its numbered guide. Mark both checks to enable **Download reply**. The text file includes the fictional question, the reply and both guide passages.
4. Select the second sentence and choose **Rephrase**. Only the second check clears. Check the new wording before downloading again.
5. Switch questions to start a fresh review. **Reset** returns to the first question and its original wording.

| Sample | Guide coverage | Expected result |
| --- | --- | --- |
| Changing devices | Voucher limits and changing devices | Both checks unlock the text file. |
| Missing sign-in page | Opening the portal and reporting a fault | Both checks unlock the text file. |
| Double charge | Required references only | Billing must confirm the refund timeline. The partial draft cannot be exported. |
| Outage update | No repair estimate | The demo holds the draft for network operations and offers no export. |

## How the demo works

Each of the four preset questions has explicit source tags. Each fictional passage has two short example sentences. A separate word-level trigram model for each passage records the possible next words after every two-word context. The generator follows those transitions to produce four complete sentences per guide. It skips repeated contexts and caps path length to prevent loops. The choices expose the final branching point in a sentence. Rephrase cycles through the four variants.

The model runs entirely in the browser. It has a fixed vocabulary and cannot answer open-ended questions. The review checks record the visitor’s judgement. They do not perform automatic fact checking. The sample guides are illustrative and should not be used as operating policy.

No replies are sent, saved to a server or added to a ticket queue. The separate project enquiry form uses the existing contact API with category Generative AI. Live enquiry storage depends on your server configuration.

## Verify a running installation

In a second terminal at the project root, run the optional HTTP checks.

```bash
node tools/verify-generative-73.mjs http://localhost:3000
```

The verifier checks all 20 sentence variants against their intended meaning using exact wording patterns. It tests word choices, 137 combinations of drafts and checkboxes, and the 32 complete download combinations. With a URL it also checks the page, artwork, neighbouring routes, search, sitemaps and enquiry form markup. It sends no message.

## Files

- `src/app/(marketing)/technology/generative-ai/page.tsx` contains the route, page metadata, model explanation, enquiry block and navigation.
- `src/experiences/technology/generative/DraftLab.tsx` renders the hero effects, question selector, word choices, source checks and download link.
- `src/experiences/technology/generative/draft.ts` contains the fictional guides, generation logic and export rules.
- `src/experiences/technology/generative/generative.css` supplies responsive styling and animations.
- `public/technology/generative-ai.webp` contains the hummingbird illustration.
- `tools/verify-generative-73.mjs` runs the automated checks.
- `docs/STUDIO-7.3.md` contains this guide.
