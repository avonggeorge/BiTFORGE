# BiTFORGE Studio 7.2 — Machine Learning

Install after Studio 7.1. This patch replaces the Machine Learning detail page and adds a browser-based forecasting exercise. The Technology overview, Artificial Intelligence page and existing shared components stay unchanged.

## Install

Stop the development server. Back up any local edits to `src/app/(marketing)/technology/machine-learning/page.tsx`. Place the downloaded ZIP beside `package.json` and run the following commands from the project root.

```bash
unzip -o bitforge-studio-7.2-machine-learning-patch.zip
node tools/verify-ml-72.mjs
npm run typecheck && npm run build && npm run dev
```

Open [Machine Learning](http://localhost:3000/technology/machine-learning) or follow the next link on Artificial Intelligence. Use the port shown in your terminal if it differs. Hover over or tap the illustration to replay its light pulses. The page respects reduced motion preferences.

No new packages, model credentials, database migrations or router configuration are required.

## Try the forecast

1. Select **Try the forecast**. The model starts with the most recent four weeks of training data, a lecture week for testing and Tuesday selected.
2. Choose any day on the chart. The figures below it show the 08:00 session count, the forecast, the observed afternoon peak and the peak on the same weekday last week.
3. Select **Late starts**, then **Inspect the biggest miss**. On Thursday there were 73 morning sessions. The model predicted a peak of 162, while the actual peak reached 315. Last Thursday’s peak was 309.
4. Change the training history. Each selection refits a straight line on 14, 28 or 42 days. Open **Inspect the fitted equation** to see the new coefficients.
5. Choose **Download data (CSV)** for the training rows, the seven test days, both predictions and their absolute errors. **Reset** restores the original settings.

## Check the results

The table shows mean absolute error in sessions per day. A lower number means a closer forecast.

| Training history | Lecture week model | Lecture week baseline | Late starts model | Late starts baseline |
| --- | ---: | ---: | ---: | ---: |
| 2 weeks | 5.9 | 51.3 | 88.6 | 8.0 |
| 4 weeks | 9.0 | 51.3 | 85.3 | 8.0 |
| 6 weeks | 19.3 | 51.3 | 81.4 | 8.0 |

The model makes a new forecast each morning using the session count at 08:00. The target is the maximum number of concurrent sessions between noon and 18:00. The baseline repeats the same weekday’s peak from week six. Both scenarios represent alternative seventh weeks and stay outside the training data.

The page fits ordinary least squares with an intercept. It rounds each forecast to the nearest whole session before calculating the absolute difference from the observed peak. The displayed coefficients are rounded for readability. To reproduce a score in a spreadsheet, average column H or I over the final seven data rows.

The examples use fictional session counts. They illustrate how a changed timetable can affect a prediction. They do not establish expected performance for a real campus or measure bandwidth. The demo runs locally and makes no requests to network equipment. The separate enquiry form uses the existing contact API with category Machine Learning. Live storage depends on your server configuration.

## Verify a running site

In a second terminal at the project root, run the optional HTTP checks.

```bash
node tools/verify-ml-72.mjs http://localhost:3000
```

The script checks all six training and test combinations, all 42 daily predictions, error calculations and CSV exports. It verifies that changing test outcomes leaves forecasts unchanged. With a URL, it also checks the page, navigation, artwork, search, sitemaps and enquiry form markup without submitting a message.

## Files

- `src/app/(marketing)/technology/machine-learning/page.tsx` contains the route, metadata, explanation, enquiry block and navigation.
- `src/experiences/technology/ml/ForecastLab.tsx` implements the animated hero, chart, controls and download link.
- `src/experiences/technology/ml/forecast.ts` contains the fictional samples, training function, metrics and CSV exporter.
- `src/experiences/technology/ml/ml.css` styles the responsive page and motion effects.
- `public/technology/machine-learning.webp` contains the hero illustration.
- `tools/verify-ml-72.mjs` verifies the model and site.
- `docs/STUDIO-7.2.md` contains this guide.
