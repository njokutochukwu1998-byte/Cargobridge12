# OddsBridge

A lightweight mobile-friendly football odds comparison interface.

## Current status
- Static frontend committed as `index.html`.
- Connects to OddsRelay's raw odds endpoint from the browser.
- API key is entered by the user and saved only in that browser's local storage.
- Does not place bets.

## Important
Some API providers block direct browser requests with CORS. If the browser reports "Failed to fetch", the next step is a small server-side proxy that keeps the API key in an environment variable. Never commit an API key to this repository.

## Run
Open `index.html` in a browser, paste your OddsRelay API key, choose a region, and tap **Load odds**.

## GitHub Pages
In the repository settings, open **Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save.
