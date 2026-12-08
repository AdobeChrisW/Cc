# Rollout report — www.cliffordchance.com → aem-eds (2026-12-07)

```
rollout — https://www.cliffordchance.com/ → aem-eds (main--1b59072c--aemcoder.aem.live)
Pages       100 total · 100 verified · 0 deployed · 0 pending · 0 content-pending · 0 stale · 0 failed
Templates   3 (home-html 1/1 · people directory listing 45/45 · lawyer profile 54/54)
Blocks      9 total · 7 converted · 2 chrome (header/footer, delivered as fragments)
Quality     health 100/100 · open P1 0 / P2 0 / P3 0 (55 P2 JSON-LD fixed in G-aem)
Pixel table prototypes 3/3 PASS at 1440 and 360 · deployed 1440 100/100 PASS (pixel-only 100/100, 1 override) · 360 100/100 PASS (pixel-only 99/100, 2 overrides) — gates/{prototypes,all}-{1440,360}/
Wide report 2560 px: 96/100 within bounds (report only, not a gate) — gates/wide-2560/summary.md
Design      drift advisory only (delivery-gates.md § Design drift)
To deliver  none
Content     0 pages awaiting content track
```

## What's missing

Nothing pending, stale or failed. Every page in the 100-page plan is published on the aem.live origin;
redirects sheet, sitemap, robots and chrome documents (nav, footer) are published too.

## Gate overrides (logged, not hidden)

- `home-html` (1440 + 360) — live-drift: the source home news carousel rotated after capture; the delivered
  page carries the captured content verbatim and passes the pixel gate against the frozen reference.
- `people-and-places-people-lawyers-ae-belinda-brady-html` (360) — no-reference: the source page now answers
  HTTP 404; its 1440 row passes against the crawl screenshot.

Wide (2560 px) report rows outside bounds: home-html, belinda-brady (source 404), lawyers/au, lawyers/be.

## Dynamic parity

From `stardust/qa/dynamics-report.md`: 10 checks over 8 features · pass 10 · fail 0 on the live host.
Search, people search and client sign-in run as interims against the source; tags and consent are
scaffolded with every martech contract part disabled.

## Owner actions

- D1 — site search: decide whether the search results API moves to a query index on the new host or stays on the source.
- D2 — people search: decide the people datasource (query index over all people pages, or same-origin behind the production CDN).
- D3 — client sign-in: register the new host's redirect URIs in Okta, or keep "Log in" pointing at the existing portal.
- D4 — tags and consent: set `enabled: true` per part in `stardust/martech-contract.json` (see `stardust/martech-handoff.md`), then re-run the scaffold.
- D5 — analytics collection domain: CNAME for smetrics on the new host.
- R-01 — confirm the licence for the self-hosted brand typeface (`stardust/replica/inconsistency-register.md`).
- Production domain: point the production CDN at the aem.live origin when ready to go live.
