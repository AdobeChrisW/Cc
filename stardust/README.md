# Site guide — www.cliffordchance.com → main--1b59072c--aemcoder.aem.live

> Generated 2026-12-07 by `stardust/scripts/rollout/site-index.mjs` from the run's records. Edits here are
> overwritten; re-run it after changing the site. Read this first, then the files it points to.

This site was produced by an automated, AI-driven stardust run — a same-design migration: the old site's design was kept and only the platform changed, 2026-12-07. No person reviewed every detail; the decisions and checks are recorded in this folder and summarised below.

- **Pages:** 100 pages in `content/` (100 verified), plus 3 other documents (/footer, /, /nav).
- **Blocks:** 14 in `blocks/`. **Redirects:** 102 rows in `stardust/redirects.tsv`.

These lists hold what the run recorded. They are a starting point, not a full audit: for a go-live or quality question,
check the code and `content/` too (stray files, hard-coded hosts, scripts that call into `stardust/`).

## Ask your agent

Open this repository with a coding agent; it reads this guide first. For example:

- "What is left before we can go live?"
- "Which pages use the `contact-details` block, and what do I re-check if I change it?"
- "Build a new `landing` page from `design/`, using only declared looks."
- "Where does this site deliberately differ from www.cliffordchance.com, and why?"
- "Which features ship in an interim form, and what does each one need?"
- "Add a block for a customer quote, with its contract in `design/components/`."
- "What did `/home` contain on the old site?"
- "Where do the old URLs that changed now go?"

## Open before go-live

- D1 — site search: decide whether the search results API moves to a query index on the new host or stays on the source.
- D2 — people search: decide the people datasource (query index over all people pages, or same-origin behind the production CDN).
- D3 — client sign-in: register the new host's redirect URIs in Okta, or keep "Log in" pointing at the existing portal.
- D4 — tags and consent: set `enabled: true` per part in `stardust/martech-contract.json` (see `stardust/martech-handoff.md`), then re-run the scaffold.
- D5 — analytics collection domain: CNAME for smetrics on the new host.
- R-01 — confirm the licence for the self-hosted brand typeface (`stardust/replica/inconsistency-register.md`).
- Production domain: point the production CDN at the aem.live origin when ready to go live.
- Confirm the font licences for the new host (`fonts/LICENSING.md`).
- R-02 — People directory listing served from a query-polluted dispatcher cache (nondeterministic result state) (deferred; `stardust/replica/inconsistency-register.md`).

Dynamic features shipped in an interim form or waiting on the owner (`stardust/dynamic-features.md`):

| Feature | Status | Decision |
|---|---|---|
| header site search | interim | D1 — source search indexes insights/news only (0 results for migrated people); interim = header form submits to the source search |
| source search results API | interim | D1 datasource ownership; interim = migrated-corpus index search (row 2) |
| people search (nav "Search people", directory "Find a person") | interim | D2 people datasource; interim = form UI rebuilt, submits to the source people search |
| Okta client sign-in ("Log in") | interim | D3 Okta redirect URIs for the new host; interim = sign-in UI kept, submission to the source's Okta (no credentials handled by the site) |
| OneTrust CMP (+ its runtime iframe) | scaffolded-awaiting-owner | D4 enable consent.cmp in martech contract |
| Adobe Launch (analytics, Target at.js, ECID) | scaffolded-awaiting-owner | D4 route adobe-launch |
| GTM GTM-5XF9ZL / GA4 | scaffolded-awaiting-owner | D4 route google-tag-manager |
| Adobe Analytics / ECID, smetrics CNAME | scaffolded-awaiting-owner | D5 collector CNAME on the new host |
| Adobe Target | scaffolded-awaiting-owner | D4 target.enabled (off) |
| LinkedIn Insight / DoubleClick pixels | scaffolded-awaiting-owner | D4 (loaded by the tag managers) |
| Siteimprove analytics | scaffolded-awaiting-owner | D4 (loaded by Launch) |
| digitalData / dataLayer objects | scaffolded-awaiting-owner | none — page metadata carries the values the data layer reads |

## Deliberate differences from the old site

Anything not listed here was meant to match the old site; a difference that is not listed is a defect.

- **R-01** Proprietary brand typeface self-hosted as captured (licensing to confirm) — deferred (`stardust/replica/inconsistency-register.md`)
- **R-02** People directory listing served from a query-polluted dispatcher cache (nondeterministic result state) — deferred (`stardust/replica/inconsistency-register.md`)

## Blocks as delivered

Counted from the delivered `content/` documents. Each block's contract is `design/components/<name>.json`
(parts, author fields, looks). A variant marked `*` is used in content but not declared there; one marked `†` is
migration debt: a one-off look reproduced from the old site on the pages `stardust/replica/design-debt.json` lists.
Which page uses what: `stardust/site-index.json`, or
`node stardust/scripts/rollout/site-index.mjs --pages-using <block>`.

| Block | What it is | Pages | Variants used |
|---|---|---|---|
| contact-details | the profile's aside | 54 | — |
| hero-carousel | home header carousel | 2 | — |
| insight-cards | Thought Leadership card carousel | 2 | — |
| news-cards | the profile's tabbed result lists, each panel a heading, result rows and a "View all" pill | 54 | — |
| news-strip | home-only News strip above the global footer | 2 | — |
| people-finder | the People directory | 45 | — |
| profile-header | the people-profile marquee | 54 | — |

In `blocks/` but used by no content document: cards, columns, hero, widget.

## Building something new

Build new pages and blocks from the design system in `design/`, not from the old site or another block's CSS.

- **Intent and rules:** `design/DESIGN.md` and `design/PRODUCT.md`.
- **Values:** the tokens in `design/tokens/`, used through `styles/tokens.css`. Never hard-code a value a token holds; after a token change, regenerate with `node stardust/scripts/stardust/design-tokens.mjs css`.
- **Blocks:** reuse a block and its declared looks before writing a new one; its contract lists the parts and the fields an author fills. Never put a `†` look on a new page.
- **A new block gets a contract:** `node stardust/scripts/stardust/design-seed.mjs blocks` drafts one for each block folder without it; complete it before the block ships.
- **Before shipping:** `node stardust/scripts/stardust/design-validate.mjs design --drift --content content` compares each contract with its block's CSS and flags debt looks on pages the register does not list; the `*` marks above add what authors put in content.

Page types (`design/context.json`):

| Page type | What it is | Built from |
|---|---|---|
| landing | — | — |
| listing | — | — |
| profile | — | — |

## Where to look

| Question | Read |
|---|---|
| What is left to do, and what was verified | `stardust/rollout/report.md`, `stardust/rollout/dashboard/index.html` |
| Why the site is built the way it is | `stardust/direction.md`, `stardust/eds-conversion-log.md` |
| What happened, day by day | `stardust/journal.md` |
| How to build a new page or block | `design/`, § Building something new above |
| How a block is authored | `design/components/<name>.md` |
| Which pages use a block, which blocks a page uses | `stardust/site-index.json`, `content/` |
| Forms, search, listings, embeds | `stardust/dynamic-features.md`, `stardust/qa/dynamics-report.md` |
| Analytics, tags and consent | `stardust/martech-handoff.md` |
| Where an old URL went | `stardust/redirects.tsv` |
| What the old page contained | `stardust/current/pages` |
| How a page was compared with the old one | `stardust/replica/gates` |

When a record under `stardust/` and the code or `content/` disagree, the code and `content/` are what was delivered;
the records describe the plan and the checks at the time.

## Words the records use

| Term | Meaning |
|---|---|
| archetype | the one page per template that was rebuilt and checked first; the other pages of the template follow it |
| template | a group of source pages sharing one layout; also the `Template` page metadata |
| sibling | a page rendered from its template's archetype (Path A′) rather than rebuilt on its own |
| Path A / A′ / B | how a page was rendered: approved archetype / sibling of an archetype / one-off render |
| canon | the shared design decisions (chrome, buttons, cards, tokens) every page reuses |
| chrome | the header and footer, authored as the `nav` and `footer` documents |
| register | the inconsistency register: the only design changes a same-design migration was allowed to make |
| residual | a measured difference from the source that was accepted, with the reason recorded |
| gate | an automated comparison of the new page with the source (pixels, text, layout) that had to pass |
| round, iter | one gate attempt; `iter3` is the third |
| Δh | page height difference between source and new page, in pixels |
| unit | a repeated element (a card, a row) whose copies were checked one by one |
| interim | works now, with a simpler mechanism than the source (for example authored rows instead of a feed) |
| scaffolded-awaiting-owner | built and switched off until the owner supplies something (an endpoint, an id, a decision) |
| decided-out | deliberately not rebuilt (for example a signed-in area that stays on the old application) |
| content-pending | code delivered, page content not yet imported |
| EW1–EW10 | editability rules: block code moves authored elements instead of rebuilding them, so the editor keeps working |
| source parity | a quality finding the old site has too; recorded, not fixed by the migration |
| contract | a block's entry in `design/components/`: its parts, the fields an author fills, its looks |
| look | a declared visual variant of a block, set by a class on the block in content |
| migration debt | a one-off look reproduced from the old site on listed pages only; new content never uses it |

## What the repo still needs from `stardust/`

- `stardust/` is listed in `.hlxignore`: nothing in it is served or loaded by a page.
- `npm run lint:tokens` runs `node stardust/scripts/stardust/design-tokens.mjs check`: keep that file, or remove the script from `package.json`.
- `npm run lint:breakpoints` runs `node stardust/scripts/replica/breakpoint-lint.mjs`: keep that file, or remove the script from `package.json`.
- Everything else is records and evidence. Keep it while questions about the migration are likely: it is what an agent reads to answer them.
- To re-run the checks, install the stardust plugin (`adobe/skills`) and run its `qa` skill against the live site. The comparison gates measure against the old site, so they only work while it is still online.
- `stardust/learnings.md` holds notes for the tool's maintainers (2 pending), not open items for this site.
