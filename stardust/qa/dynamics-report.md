# Dynamics parity check — https://main--1b59072c--aemcoder.aem.live — 2026-12-07T20:32:40.313Z

Replayed 10 checks over 8 features · pass 10 · fail 0. Flows, not presence.

| feature | class | status | check | result | detail | third-party requests |
|---|---|---|---|---|---|---|
| header mega menus, mobile menu, filter popup | M | done | dom-count | PASS | 7 × header ul.mega (min 7) |  |
| header mega menus, mobile menu, filter popup | M | done | dom-count | PASS | 7 × header ul.mega (min 7) |  |
| header mega menus, mobile menu, filter popup | M | done | dom-count | PASS | 7 × header ul.mega (min 7) |  |
| header site search | S | interim | dom-count | PASS | 1 × header form.site-search[action="https://www.cliffordchance.com/search.html"] input[name=query] (min 1) |  |
| source search results API (search-2019) | S | interim | dom-count | PASS | 1 × header form[action="https://www.cliffordchance.com/search-2019.html"] (min 1) |  |
| people search (nav Search people, directory Find a person) | S | interim | dom-count | PASS | 1 × main form#peoplesearchform[action="https://www.cliffordchance.com/people_and_places/people.html"] (min 1) |  |
| people search (nav Search people, directory Find a person) | S | interim | dom-count | PASS | 1 × header form[action="https://www.cliffordchance.com/people_and_places/people.html"] (min 1) |  |
| Okta client sign-in (Log in) | F | interim | dom-count | PASS | 1 × footer form[action="https://www.cliffordchance.com/client-portal.html"] (min 1) |  |
| EDS RUM | T | done | no-page-errors | PASS | none on 3 page(s) |  |
| martech: consent + tag routing | T | scaffolded-off | martech | PASS | no tag host requested (3 gated · 0 cross-site host(s) blocked) |  |

## Features without checks

- digitalData / dataLayer objects (A) — scaffolded-awaiting-owner · owner: D4 — the data layer only feeds Launch/GTM, which stay off until the owner enables them in the martech contract; page metadata (title, description) carries its values
