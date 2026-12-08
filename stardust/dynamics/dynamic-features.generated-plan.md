<!-- stardust provenance: skill=stardust:dynamics · phase=plan draft · 2026-12-07T13:59:00.990Z · input stardust/current/_dynamics.json (3 pages, 29 findings) · target probe https://main--1b59072c--aemcoder.aem.live · reconciled against stardust/migrated -->
# Dynamic features — draft inventory (curate into `stardust/dynamic-features.md`)

One row per detected finding. Merge duplicates, drop noise, keep every axis honest. Columns: disposition = what we do · target = the delivery form (widget where no authored rows remain) · reproducibility = what it needs · status = where it stands (reference/triage.md).

| # | id | class | feature | pages | disposition | target | reproducibility | status | pattern | decision needed | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | a-unknown-third-party-host-px-ads-linkedin-com | A | unknown third-party host px.ads.linkedin.com | 3/3 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 2 | a-experimentation-adobe-target | A | experimentation: Adobe Target | 3/3 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which experiments move to the new host |  |
| 3 | a-cms-app-settings-object-digitaldata | A | CMS / app settings object digitalData | 3/3 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 4 | a-cms-app-settings-object-datalayer | A | CMS / app settings object dataLayer | 3/3 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 5 | f-form-form19-origin-home-html-3-fields | F | form "form19" → origin /home.html (3 fields) | 1/3 | rebuild-native | block | needs-backend | pending | forms | production endpoint; interim capture ships now |  |
| 6 | f-form-peoplesearchform-origin-people-and-places-people-html | F | form "peoplesearchform" → origin /people_and_places/people.html (5 fields) | 1/3 | rebuild-native | block | needs-backend | delivered-by-capture | forms | production endpoint; interim capture ships now | output already carries "_charset_" |
| 7 | f-form-form19-origin-people-and-places-people-html-3-fields | F | form "form19" → origin /people_and_places/people.html (3 fields) | 1/3 | rebuild-native | block | needs-backend | pending | forms | production endpoint; interim capture ships now |  |
| 8 | f-form-form19-origin-people-and-places-people-lawyers-ae-ahm | F | form "form19" → origin /people_and_places/people/lawyers/ae/ahmed-shafiek.html (3 fields) | 1/3 | rebuild-native | block | needs-backend | pending | forms | production endpoint; interim capture ships now |  |
| 9 | m-modal-trigger-aria-haspopup-chrome-only-button-content | M | modal trigger aria-haspopup (chrome only) → button:content | 3/3 (reach 3/100) | rebuild-native | runtime | self | pending | chrome-interaction | none (the header contract is the spec) |  |
| 10 | s-site-search-form-search-html | S | site search form → /search.html | 3/3 (reach 0/100) | index-backed | widget | self | pending | search-index-backed | none (corpus = the migrated pages; second corpora stay out) |  |
| 11 | s-site-search-form-people-and-places-people-html | S | site search form → /people_and_places/people.html | 3/3 (reach 0/100) | index-backed | widget | self | pending | search-index-backed | none (corpus = the migrated pages; second corpora stay out) |  |
| 12 | s-site-search-form-search-2019-html | S | site search form → /search-2019.html | 3/3 (reach 0/100) | index-backed | widget | self | pending | search-index-backed | none (corpus = the migrated pages; second corpora stay out) |  |
| 13 | s-first-party-api-get-content-cliffordchance-search-2019-sea | S | first-party API GET /content/cliffordchance/search-2019/search-2019-results.html | 1/3 (reach 54/100) | data-fed | block | needs-business-decision | pending | off-origin-data | datasource ownership / same-origin routing on production | **dead on target (404)** |
| 14 | s-first-party-api-get-search-2019-search-2019-results-html | S | first-party API GET /search-2019/search-2019-results.html | 1/3 (reach 108/100) | data-fed | block | needs-business-decision | pending | off-origin-data | datasource ownership / same-origin routing on production | **dead on target (404)** |
| 15 | t-unknown-third-party-host-rum-hlx-page | T | unknown third-party host rum.hlx.page | 3/3 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 16 | t-unknown-third-party-host-global-oktacdn-com | T | unknown third-party host global.oktacdn.com | 3/3 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 17 | t-tag-manager-adobe-launch | T | tag manager: Adobe Launch | 3/3 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 18 | t-unknown-third-party-host-siteimproveanalytics-com | T | unknown third-party host siteimproveanalytics.com | 3/3 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 19 | t-marketing-ad-retargeting-pixel | T | marketing: ad / retargeting pixel | 3/3 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 20 | t-consent-onetrust | T | consent: OneTrust | 3/3 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | CMP domain script reuse on the new host |  |
| 21 | t-unknown-third-party-host-10168-global-siteimproveanalytics | T | unknown third-party host 10168.global.siteimproveanalytics.io | 3/3 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 22 | t-unknown-third-party-host-www-linkedin-com | T | unknown third-party host www.linkedin.com | 3/3 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "www.linkedin.com" |
| 23 | t-analytics-google-analytics-ads | T | analytics: Google Analytics / Ads | 3/3 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 24 | t-analytics-adobe-analytics-experience-cloud-id | T | analytics: Adobe Analytics / Experience Cloud ID | 3/3 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 25 | t-analytics-adobe-analytics-experience-cloud-id-first-party- | T | analytics: Adobe Analytics / Experience Cloud ID (first-party subdomain — needs a CNAME on the new host) | 3/3 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 26 | t-tag-manager-google-tag-manager | T | tag manager: Google Tag Manager | 1/3 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 27 | v-iframe-without-src-runtime-injected-embed | V | iframe without src (runtime-injected embed) | 3/3 | embed-passthrough | embed | needs-human-capture | pending | embed-passthrough | resolve the runtime src from a rendered capture |  |
| 28 | chrome-search | S | header search: Show Search bar, Search (chrome only) | 1/1 | index-backed | widget | self | pending | search-index-backed | none (results from the query index; overlay and typeahead per the contract) |  |
| 29 | chrome-menu | M | header menu: Show nav bar (chrome only) | 1/1 | rebuild-native | runtime | self | pending | chrome-interaction | none (the header contract is the spec) |  |

## Triage

- **Ships autonomously (reproducibility `self`):** 8 row(s) — read-settings, chrome-interaction, search-index-backed.
- **One owner decision batch:** 19 row(s) — inspect the XHR, add a vendor row · which experiments move to the new host · production endpoint; interim capture ships now · datasource ownership / same-origin routing on production · which tags run on the new host; property ids · CMP domain script reuse on the new host.
- **Already delivered by the capture pipeline:** 2 row(s) — no work.
- **Host-bound on the target:** 2 of 2 probed API paths — the off-origin data work.
- **Martech:** OneTrust · 0/2 route(s) enabled by the owner — `stardust/martech-handoff.md`.

## Phases

- **tags** — 13
- **forms** — 4
- **detect** — 3
- **interactive** — 3
- **search** — 3
- **off-origin data** — 2
- **embeds** — 1
