# Dynamic features — cliffordchance.com

Curated from `stardust/dynamics/dynamic-features.generated-plan.md` (29 drafted rows; detect on home, lawyers.html,
nader-koudsi + reach from 100 crawled pages). Hands-off: every non-self row ships its interim tier and its decision
is recorded by name below (never `decided-out`).

## Listings contract

none — no listing blocks fed by an index. The People directory's result list is rendered by the source's people
search (2,214 people, not in this run's scope); the captured directory state is replicated as captured.

## Features
| # | id | feature | class | reach | disposition | target | reproducibility | status | pattern | decision / owner | evidence |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | chrome-menu (+ m-modal-trigger…) | header hover mega-menus, mobile menu, filter popup | M | 100/100 | rebuild-native | runtime | self | planned | chrome | none — header contract is the spec | stardust/chrome/header-contract.json |
| 2 | chrome-search (+ s-site-search-form-search-html, -search-2019-html) | header site search | S | 100/100 | index-backed | widget | needs-business-decision | interim | search-index-backed | D1 — source search indexes insights/news only (0 results for migrated people); interim = header form submits to the source search | form → /search.html |
| 3 | s-first-party-api-…search-2019-results (×2) | source search results API | S | 54/100 | data-fed | block | needs-business-decision | interim | off-origin-data | D1 datasource ownership; interim = migrated-corpus index search (row 2) | GET /search-2019/search-2019-results.html |
| 4 | s-site-search-form-people-and-places-people-html + f-form-peoplesearchform | people search (nav "Search people", directory "Find a person") | S/F | 45/100 + nav | data-fed | widget | needs-business-decision | interim | off-origin-data | D2 people datasource; interim = form UI rebuilt, submits to the source people search | fname,lname,tags,office |
| 5 | f-form-form19 (×3) + t-…global-oktacdn-com | Okta client sign-in ("Log in") | F | 100/100 | embed-passthrough | widget | needs-backend | interim | form-service | D3 Okta redirect URIs for the new host; interim = sign-in UI kept, submission to the source's Okta (no credentials handled by the site) | username,password,remember |
| 6 | t-consent-onetrust + v-iframe-without-src | OneTrust CMP (+ its runtime iframe) | T | 100/100 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | martech | D4 enable consent.cmp in martech contract | data-domain-script 4ee03e1e-… |
| 7 | t-tag-manager-adobe-launch | Adobe Launch (analytics, Target at.js, ECID) | T | 100/100 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | martech | D4 route adobe-launch | launch-EN944974… |
| 8 | t-tag-manager-google-tag-manager + t-analytics-google-analytics-ads | GTM GTM-5XF9ZL / GA4 | T | 100/100 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | martech | D4 route google-tag-manager | G-0V3MM1V552 |
| 9 | t-analytics-adobe-analytics-experience-cloud-id(+first-party) | Adobe Analytics / ECID, smetrics CNAME | T | 100/100 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | martech | D5 collector CNAME on the new host | smetrics.cliffordchance.com |
| 10 | a-experimentation-adobe-target | Adobe Target | A | 100/100 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | martech | D4 target.enabled (off) | tt.omtrdc.net |
| 11 | t-marketing-ad-retargeting-pixel, *-linkedin-com, px-ads-linkedin | LinkedIn Insight / DoubleClick pixels | T | 100/100 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | martech | D4 (loaded by the tag managers) | snap.licdn.com, doubleclick |
| 12 | *-siteimproveanalytics-* | Siteimprove analytics | T | 100/100 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | martech | D4 (loaded by Launch) | siteimproveanalytics.com |
| 13 | a-cms-app-settings-object-digitaldata / datalayer | digitalData / dataLayer objects | A | 100/100 | static-snapshot | content | self | scaffolded-awaiting-owner | martech | none — page metadata carries the values the data layer reads | window.digitalData |
| 14 | t-unknown-third-party-host-rum-hlx-page | EDS RUM | T | 100/100 | rebuild-native | runtime | self | delivered-by-platform | — | none — aem.js ships RUM | rum.hlx.page |

## Decision batch
- **D1 / D2 — data sources:** the site search results API and the people search (2,214 people) stay on the source; decide whether they move (query index over all people pages) or stay same-origin behind the production CDN.
- **D3 — client sign-in:** register the new host's redirect URIs in Okta, or keep "Log in" pointing at the existing portal.
- **D4 — tags and consent:** set `enabled: true` per part in `stardust/martech-contract.json` (see `stardust/martech-handoff.md`), then re-run the scaffold.
- **D5 — analytics collection domain:** CNAME for smetrics on the new host.

## Register (decided-out)
| feature | reason | production statement |
|---|---|---|
| — | none | — |

## Re-verification — rollout B2 (2026-12-07)
- Fresh evidence: `dynamics-detect.mjs --from-state stardust/state.json --reach stardust/current` (home, lawyers.html, profile ahmed-shafiek — same profile template as the nader-koudsi archetype): 27 findings; `dynamics-plan.mjs --target-origin https://main--1b59072c--aemcoder.aem.live --migrated stardust/migrated --martech stardust/martech --chrome`: 29 rows (self 8, owner batch 19, delivered-by-capture 2, host-bound 2/2).
- Row set unchanged: the only id change is the Okta "Log in" form (row 5) observed on another profile page. No new features → no new rows; every row keeps its disposition.
- Host-bound confirmed: both source search-results APIs (row 3) 404 on the target — interim stands (D1). People search form markup already in the migrated listing (row 4, `delivered-by-capture` for the UI only; the data side is still D2).
- Martech (rows 6–12): `spec-martech.mjs` on `/` + the 3 archetypes — Launch 23 rules / 54 data elements, GTM GTM-5XF9ZL library saved, OneTrust CMP id carried (`4ee03e1e-…`), CMP category config not readable publicly (owner). Contract regenerated with every part `enabled: false`; `scripts/martech.js` scaffolded (no CMP · 0 routes) — status stays `scaffolded-awaiting-owner`.
- Listings contract: still none.

## Implementation — rollout D2 (2026-12-07)
- Row 2 re-decided on evidence: the source search (`/search.html?query=`) returned 0 results for migrated people (Koudsi, Tirmizey); its corpus is insights/news, none of which is in this run's 100-page scope. A `/query-index.json` search over the migrated pages would answer differently from the source, so no `helix-query.yaml` / `/search` page was built; the header form keeps submitting to the source search (interim, D1). Row 13 follows D4 (the data layer only feeds the disabled tag managers).
- `stardust/dynamics/parity.json`: 7 features, 10 checks + the martech gate; `dynamics-check.mjs --origin https://main--1b59072c--aemcoder.aem.live` → all PASS (`stardust/qa/dynamics-report.md`).
