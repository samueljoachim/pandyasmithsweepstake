# Pandya-Smith Family World Cup Super Sweepstake

## Publish the app

1. Upload this entire folder to Netlify. The included Netlify function is required for automatic results.
2. Open the published address in Safari.
3. Enter the four real family names and complete the draw.
4. Open **More**, choose **Share family link**, and send that link to the family.

Use Netlify for this release because automatic results are relayed through the included server function.

## Apple devices

On iPhone or iPad, open the published app in Safari, tap **Share**, then **Add to Home Screen**.

On Mac, open it in Safari and choose **File → Add to Dock**.

## Automatic results

Under **More → Automatic results**, enter a football-data.org API token once on each device. The app then checks results when opened and every 30 minutes while running. Netlify relays the request because football-data.org restricts direct browser access to localhost.

The API token is deliberately excluded from family share links. Manual score and progression controls remain available as a fallback.

## What is shared

The family link includes:

- Family names
- All 48 team allocations
- Golden Boot player allocations

The link does not include results, API tokens, or later manual edits.
