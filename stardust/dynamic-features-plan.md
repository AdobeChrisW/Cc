# Dynamic features plan — cliffordchance.com

1. **Chrome (rows 1, 2)** — header block rebuilt per `stardust/chrome/header-contract.json` (hover menus at 1440, drawer at 390, search overlay); search widget over `/query-index.json` (helix-query.yaml in the code branch). Verify: chrome-compare + parity `search-query`. Effort: part of the foundation.
2. **People search + sign-in (rows 4, 5)** — form UIs rebuilt verbatim; people search submits to the source directory search, sign-in opens the source Okta flow (interim). Owner decisions D2/D3. Verify: form renders, submit target recorded in parity.json.
3. **Martech (rows 6–13)** — `martech-scaffold.mjs` writes `scripts/martech.js` from the contract, everything disabled; owner switches parts on (D4, D5). Verify: `dynamics-check.mjs` martech feature (no route/CMP host requested on `/`).
4. **RUM (row 14)** — platform default.
