# OddsBridge private live-odds connection

The GitHub Pages site is the interface only. The OddsRelay API credential must stay in a server-side secret and must never be pasted into this repository or the website.

## One-time Cloudflare Worker setup

1. Sign in to Cloudflare and open **Workers & Pages**.
2. Create a Worker named `oddsbridge-private-api`.
3. Replace its starter code with the complete contents of `oddsbridge-proxy/worker.js` in this repository, then deploy.
4. Open the Worker **Settings → Variables and Secrets**. Add these as **Secrets**:
   - `ODDSRELAY_KEY` — your OddsRelay server API key (usually starts with `or_live_`).
   - `ODDSBRIDGE_ACCESS_CODE` — a separate, long private code you create. Do not reuse your OddsRelay key.
5. Deploy/redeploy if Cloudflare asks you to.
6. Copy the Worker URL, usually `https://oddsbridge-private-api.<your-subdomain>.workers.dev`.
7. Open OddsBridge, enter that Worker URL and the separate private access code, then tap **Load Nigerian odds**.

## Security

- Never commit either secret to GitHub, HTML, JavaScript, screenshots, or chat.
- The access code is checked by the Worker. The OddsRelay key is used only server-side.
- The Worker allows requests from this GitHub Pages origin and fetches Nigeria soccer head-to-head (1X2) odds only.
- This is for your own private analysis, not to provide odds to public visitors. Follow your OddsRelay plan terms.
- If your key starts with `or_pub_`, check its permissions; this server-side setup expects a server key.

## First version limitations

This first private connection fetches Nigerian soccer 1X2 raw odds. It does not place bets, predict winners, or guarantee returns. We should verify the actual feed shape before adding bookmaker links and multiple-ticket building.
