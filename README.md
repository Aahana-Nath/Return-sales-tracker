# Return-aware ad and content intelligence: prototype

Clickable prototype for the Hawky.ai PM / FDE assignment. It shows how a D2C backpack brand could see
which ads, products and channels cause returns, and judge ads on net ROAS (after returns) instead of
Meta's ROAS.

Plain HTML, CSS and JavaScript. No build step, no dependencies, no backend.

## Run it

Pick one:

1. **Double-click `index.html`.** It works straight from the file system.
2. **VS Code + Live Server (recommended).** Install the "Live Server" extension (VS Code will suggest it),
   right-click `index.html`, choose **Open with Live Server**. The page reloads when you save.
3. **Terminal.** From this folder run `npm start` (uses `npx serve`) or `python3 -m http.server 5500`,
   then open http://localhost:5500.

## What is in it

| Screen | What it shows |
|---|---|
| Goal tracker | Four clickable cards. **Total returns after delivery** opens the channel split (Overall, Website, Amazon, WhatsApp, Myntra), day filters and a line chart. **Contribution margin** opens margin by channel and product with a waterfall and what-if sliders. **Meta ROAS vs net ROAS** opens an ad list; click an ad to see where its sales go. |
| Ads after returns | The ad list ranked by Meta ROAS or net ROAS, with likely cause and decision. |
| Return reasons | Product-wise sold, returned, return % and the most selected reason (click a product for the full reason mix and its returns by platform). Platform cards (Overall, Website, Amazon, WhatsApp, Myntra) filter the table; bars compare platforms by returned units and by return %. Day filters on the right. |
| Fix queue | Claim check (ad claims vs product spec), return risk watchlist, and one shared list of return reasons. |

## Files

```
index.html          page markup
css/styles.css      all styling (light and dark mode)
js/tabs.js          screen tabs
js/ads-table.js     "Ads after returns" screen and the shared `ads` array
js/returns.js       returns card: channel data (CH), day filters, chart
js/reasons.js       "Return reasons" screen: product, reason and platform data (RSP, RSMIX, RSCNT)
js/margin.js        margin card: items (MI), order value (AOV), waterfall, sliders
js/roas.js          ROAS card: net ROAS model, ad accordion, budget what-if, trend
js/tooltips.js      turns description paragraphs into hover "i" tooltips
js/actions.js       Fix queue buttons
```

Scripts are plain classic scripts that share globals, so keep the load order in `index.html`.
`roas.js` needs `ads-table.js` and `margin.js` loaded first.

## Where to change the numbers

| To change | Edit |
|---|---|
| Ads, Meta ROAS, return % per ad | `ads` array in `js/ads-table.js` (new ads also need a spend in `SP`, and a product and format in `PR` and `FM`, in `js/roas.js`) |
| Channel volumes and return rates | `CH` in `js/returns.js` |
| "Today" date used by the day filters | `BASE` in `js/returns.js` |
| Products, reason mix and platform split on the Return reasons screen | `RSP`, `RSMIX`, `RSCNT`, `RSRATE` in `js/reasons.js` (platform totals still come from `CH`) |
| Margin inputs per channel or product | `MI` in `js/margin.js` |
| Average order value (₹1,200) | `AOV` in `js/margin.js` |
| RTO share (6%), return handling cost, break-even | `netR()` and `RB` in `js/roas.js` |

## Model and assumptions

Net ROAS = revenue kept after orders that never arrive (RTO), refunds and return handling, per ₹1 of ad spend.

- Handling cost per return: ₹160 pickup + ₹60 QC and repacking (call: pickup ₹140-180).
- 12% of returned units are sold as seconds at 40% off (call).
- RTO share of orders: 6% (about 35% of orders are COD x 17-18% RTO, from the call).
- Break-even net ROAS: about 1.9x (assumption: product cost, shipping, fees).
- Decision rule in the net view: below break-even = Pause; return rate above 25% = Fix claim, then scale; otherwise Scale.
- Today's rule (from the call): scale above 3x Meta ROAS, kill below 1.8x.

## From the call vs illustrative

From the discovery call: 3.2x dashboard ROAS, 7-day click / 1-day view window, scale and kill thresholds,
about ₹28 lakh monthly Meta spend, 40% of orders with a known source, channel return rates (Website 21-22%,
Amazon 13-14%, Myntra 31%), COD share and RTO rate, pickup cost, 12% seconds, 75-80% grade A returns,
the "16-inch" vs 15.6-inch claim, the stale Myntra listing.

Illustrative (made up for the demo): daily volumes, per-ad spend and return rates, the four extra ads,
product cost, commission and ad share in the margin model, monthly trend values, the 65% and 12%
attribution bars, WhatsApp return rate.

The page itself says "Illustrative data" in a banner. Keep that when presenting.

## Limits

- All data is hard-coded in the scripts; nothing is read from Shopify, Meta or Unicommerce.
- WhatsApp-assisted orders are placed on the website store, so they are shown in their own tab but are
  not added again to the Overall total.
- Net ROAS starts from Meta's own sales figure, so any over-claiming by Meta is still inside it.
