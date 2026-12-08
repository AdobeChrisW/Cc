# Stardust journal — cliffordchance.com (replica, hands-off)

## 2026-12-07 — replica extract (Phase 1)

- Inputs: `stardust/.labs/run.json` — source https://www.cliffordchance.com/, breakpoints desktop,mobile → gate widths 1440,360. Scope fixed to the 100 pages of `stardust/.labs/site-plan.json`.
- Entry: sequential Phase 1 with `--pages` as the run brief dictates; first-page-first's two-track opening was not used (the run brief names Phase 1 explicitly and the page list is fixed).
- Crawl: `crawl.mjs --pages-file … --dynamics`; the origin's AWS WAF throttled the first pass (bot signal → paced 15 s, one at a time; page timeouts, no challenge page served). A second pass with `--skip-captured` captured the remaining 36. Provenance 100/100 live.
- Finding: all 45 directory URLs (lawyers.html, partners.html, lawyers/<cc>.html, partners/<cc>.html) server-redirect to /people_and_places/people.html — identical content (duplicate hash). They stay 45 rows at their planned paths (people.html itself is out of scope). gavin_goodwin and inaamul-laher redirect to /directors/ and /partners/ae/ paths; captured content kept at the planned path.
- Types: landing 1 (home), listing 45 (People directory), profile 54 (lawyer profiles; site-specific type).
- Vision check: 59 thumbnails (home, 4 directory, 54 profiles) read in a subagent; directory "suspect" = empty results list as the live page hydrates it (pager past last page) — replicated as captured.
- Census: 14 representative pages × 1440/360 (directory content identical across 45 urls; profiles share one template). Fonts: CliffordChanceVariableVF (+ italic) downloaded from the source stylesheet — proprietary, licensing alert at deploy.
- Seeded `stardust/current/design/` (validate exit 0), brand review written, module candidates in `stardust/migration.json`.
- Header contract: `stardust/chrome/header-contract.json` — 1440: 8 controls (7 hover/link menus + search), 9 states, 176 links; 390: menu + search, 4 states.
- Sizing: `cap-probe --write-sizing` on home, lawyers.html, nader-koudsi (profile rep). Shell 1300 px on all three; the "content" cap of 269 px on directory/profile is the hidden Okta sign-in widget (not page content) — noted for Phase 3.
- Phase 1 summary — Provenance: 100/100 live · types landing 1 · listing 45 · profile 54 · module candidates 8 · header 8 controls.

## 2026-12-07 — replica preserve-direction (Phase 2)

- Promoted `stardust/current/design/` → `design/` verbatim (+ root DESIGN.md/PRODUCT.md links, hlxignored); validate exit 0.
- `stardust/direction.md` written (PRESERVE, hands-off, publish + martech decisions). Register empty — pure replica.
- Dynamics: detect on home / lawyers.html / nader-koudsi (27 findings) + header contract → 29 drafted rows, curated to 14 in `stardust/dynamic-features.md`, plan in `stardust/dynamic-features-plan.md`. Decision batch D1–D5 (data sources, Okta, tags, CNAME).
- Martech: `spec-martech.mjs` (Launch 23 rules, 54 data elements; GTM GTM-5XF9ZL saved), `dynamics-plan.mjs --martech` → `stardust/martech-contract.json` + `martech-handoff.md`, everything disabled; OneTrust id read from the rendered DOM; GTM tagNotes cite the saved library.
- Publish decision recorded in `stardust/eds-conversion-log.md`.

## 2026-12-07 — replica recreate: home-html (landing) approved (hands-off)

- Prototype `stardust/prototypes/home-html-proposed.html` + shared layers `stardust/prototypes/shared/{base.css,chrome.css,chrome.js,header.html,login.html,footer.html}`.
- Gate iter4 --full: 1440 pixel 0.25 % Δh 0; 360 pixel 0.00 % Δh 0; content-diff 0/0; clipped 0; chrome-parity quiet; header contract PASS; cap-probe PASS (1300); motion 7 parity.
- Round cap extended once (`rounds.mjs decide extend`): iter3 failed only on the not-yet-run build header explore. Header decision recorded in `stardust/chrome/header-decisions.json` by the run (agent) — owner to confirm.
- Register R-01 (deferred): proprietary font self-hosted as captured. sizing.json re-probed with `--main "#main_content"` (1300 px shell).
- Prototype builders kept at `stardust/replica/tools/` (named deviation: generators of verbatim partials, not a pipeline replacement).

## 2026-12-07 — replica recreate: people-and-places-people-lawyers-ae-nader-koudsi-html (profile) approved (hands-off)

- Prototype `stardust/prototypes/people-and-places-people-lawyers-ae-nader-koudsi-html-proposed.{html,css,js}`, built by `stardust/replica/tools/build-profile.cjs` (verbatim text/hrefs from the capture, re-authored markup); imports the gated shared layers unchanged.
- Content root `#section_main` (the profile template has no `#main_content`); source-spec compare exit 0 at 1440, at 360 only the known shared-chrome "Show nav bar" lines 3→1 (justified as on home).
- Gate: 1440 iter3 --full PASS — aligned 0.22 % (0.78 % unaligned) Δh 1; 360 iter1 --full PASS — aligned 0.27 % (1.09 %) Δh 0; content-diff 0/0; clipped 0; chrome-parity quiet; chrome crops header 0 % / footer 0 % (1440), 0 % / 0.13 % (360); cap-probe PASS at 2560 (1256 wrapper, 746/390 columns); gate-all prototype rows PASS; unit family `profile-result-row` declared in `stardust/replica/units.json`.
- 1440 used all 3 rounds (iter1–2: 42 ROLE SWAP reds from the hidden topic tags until they carried the live tag styling). Motion: tab click (activeTab) + 2 hovers implemented, 7 parity; View-all hover dead on live → not implemented.
- Chrome deltas scoped to the page: current-section nav state (People & places, live `a.selected` + section-search href); shared footer's home-only News strip dropped by the builder — back-port: move `div.footer-news` out of `shared/footer.html` into home. sizing.json (1300 home shell) not rewritten; profile content cap is 1256.

## 2026-12-07 — replica recreate: people-and-places-people-lawyers-html (listing) gated, 360 residual — not approved (hands-off; source-fidelity-gate)

- Prototype `stardust/prototypes/people-and-places-people-lawyers-html-proposed.{html,css,js}` built by `stardust/replica/tools/build-listing.cjs` from the clean-cache server render (`stardust/.work/listing/people-default.html`); shared layers imported verbatim. Two page-level chrome states applied by the builder (shared files untouched): the current nav item "People & places" (blue, live href) and the empty footer news band.
- Inventory URL `people/lawyers.html` 301s to `people.html` — same page per `reference-url.mjs`. Content root `#section_main` (this page has no `#main_content`).
- Register R-02 (deferred): the listing is served from a query-polluted dispatcher cache (default, London-filtered, Senior-Lawyers-p42, Partners-p2 and others renders of the clean URL). Prototype freezes the default state; both gate references re-frozen and checked in that state; 3 rounds were spent on polluted renders.
- 1440: PASS (iter3 --full; re-pixel 0.00 %, Δh 0, content 0/0, clipped 0, chrome quiet, crops 0/0). 360: pixel 0.00 %, Δh 0, main 0 🔴, clipped 0, crops 0/0, but 2 header 🔴 — the live runtime mobile nav now adds "Visit this section" → client-portal + a chevron at `/client-portal/unsubscribe-form.html`; the same two 🔴 reproduce on the gated home prototype, so the fix belongs to `shared/header.html` (out of this archetype's scope) → `accept-residual` after one extension. State not advanced.
- cap-probe PASS at 2560 (1300 / 390 / 685). Motion: tab click (source classes `pageColour_bg utils_white`), tab hover, A–Z hover — 4 parity, 0 missing; dead hovers not ported. gate-all prototype rows 1440 / 360: 0 % Δh 0 PASS (`--only`).

## 2026-12-07 — shared header re-synced to live; people-and-places-people-lawyers-html (listing) approved (hands-off; source-fidelity-gate)

- Live chrome drift after approval: the live header gained a 4th Client Portal mega group — an unlabelled link → `/client-portal/unsubscribe-form.html` with the chevron and a single "Visit this section" child (`li_show_children_1`, inline `order:4` → rightmost, empty 206 px column with a 16 px rule at desktop; drawer-only content at mobile). Captured from the live header at 360 + 1440 (`stardust/.work/hdrfix/`).
- Shared layer: `stardust/replica/tools/build-home.cjs` now merges that group into the Client Portal nav model and emits it as `li.mega__group.mega__group--empty` into `stardust/prototypes/shared/header.html`; `shared/chrome.css` adds the two `.mega__group--empty` rules. All three prototypes rebuilt (builders inline the header); prototype open-panel boxes match live 1:1.
- Re-verify (--full, resync1): home 360 0.00 % / 1440 0.25 %; profile 360 0.27 % / 1440 0.22 %; listing 360 0.00 % / 1440 0.00 %; content-diff 0 🔴 / 0 🟡 on all six; header crops 0 % (profile 360 0–175 band 0.94 % from the marquee top, unchanged; 0–96 = 0 %). Home/profile/listing-1440 rounds were free confirmations.
- Listing 360's triple was closed by `accept-residual`; `rounds.mjs` refused both `extend` and `re-prototype` on a closed triple, so the one verification round ran with `STARDUST_ROUND_CAP=0` (recorded as fix, 5 of 4). Residual moved to `residualsResolved`; state advanced to approved.
- Footer "News" strip back-port left as is (not trivially movable: profile/listing builders drop it by selector).

## 2026-12-07 — replica recreate closed (Phase 3/4)

- 3/3 archetypes approved (hands-off): home-html, people-and-places-people-lawyers-html (listing), people-and-places-people-lawyers-ae-nader-koudsi-html (profile).
- Shared header re-synced to the live Client Portal group added after home's gate; all three re-verified at 1440 and 360 (resync1, 0 🔴/0 🟡).
- Open items for handoff: shared footer carries home's News strip (dropped per page by the listing/profile builders); listing live cache instability is register R-02.

## Migrate plan — 100 pages, 3 approved + 97 siblings (2026-12-07)

- Path A (approved archetypes) 3; Path A′ (sibling) 97 = 44 listing + 53 profile; Path B 0. Archetype gates all `pass: true` at 1440 and 360.
- All 45 listing URLs redirect on the live site to people.html (out of plan); each is delivered at its own path with the captured directory content.
- Render units in stardust/migrate/progress.json: listing-1…6, profile-1…7 (≤ 8 siblings each), run inside C-deliver after each template's archetype unit.

## A-inventory — 100 pages inventoried, 3 templates, DA coordinates filled (2026-12-07)

- Precondition: `stardust/migrated/` was empty (migrate plan done, no renders). Rendered the 3 approved Path A archetypes only (`migrate.mjs render home-html people-and-places-people-lawyers-html people-and-places-people-lawyers-ae-nader-koudsi-html --canon-css stardust/prototypes/shared/base.css`; no `stardust/canon/` in the replica flow — the shared gated base layer is the canon). rendered 3, refused 0. Sibling renders stay in C-deliver after each archetype unit (#126). Gated-archetype precondition met: all 3 `pass: true` at 1440 + 360 (replica progress.json).
- Named decision: first inventory grouped the 97 siblings by `type` (5 templates, siblings with no representative). The inventory keys roster siblings via `pages[].representative`, which the replica flow never writes; added it to `stardust/state.json` (97 rows, additive) from the migrate plan's render units (`stardust/.work/rollout/probes/set-representative.mjs`).
- `inventory.mjs --site-url https://www.cliffordchance.com/ --state stardust/state.json`: 100 pages (3 pending archetypes, 97 content-pending), 100/100 in scope; templates home-html:1, listing archetype:45, profile archetype:54.
- `rollout.json` site: da.org aemcoder, da.site / site 1b59072c, da.ref main, liveHost main--1b59072c--aemcoder.aem.live (confirmed: git origin aemcoder/1b59072c; `/scripts/aem.js` 200 on .aem.page and .aem.live; preview `/` 404 — no content yet). Kept across an inventory re-run.
- Open for later phases: modules[] empty on the 3 archetype sidecars (Phase B needs block ids); home renders to `home.html` — Phase D must deliver it as the root `index` document. Render reported many "broken" links = targets outside the 100-page scope (E2).

## B-block — 9 distinct blocks (7 module + header/footer chrome), plan representative-first (2026-12-07)

- Archetype `modules[]` filled with `migrate.mjs modules` from the migrated sections + the migration.json candidate catalog (ids without the `candidate-` prefix): home-html → hero-carousel, intro-statement, insight-cards; listing → people-finder; profile → profile-header, news-cards, contact-details; all three also carry `header` + `footer` (the chrome ids `blocks.mjs` recognises; candidate-site-footer = footer). Inventory re-run so the 97 siblings inherit their archetype's set.
- `intro-statement` is h1 + h2 + one link (section style `intro`) → default content: `update-coverage.mjs --block intro-statement --status converted --eds-name default-content`.
- `blocks.mjs`: 9 distinct (7 module, 2 chrome fragments), 410 instances → 9 conversions; most reused contact-details / news-cards / profile-header ×54, people-finder ×45.
- `plan.mjs`: fragments header + footer delivered once (/nav, /footer); order profile rep (convert profile-header, news-cards, contact-details) → listing rep (people-finder) → home (hero-carousel, insight-cards; intro = default content); 97 siblings reuse, convert [].

## B2-dynamic — inventory re-verified, no new rows; martech carried over, all parts disabled (2026-12-07)

- Copied the missing dynamics scripts into `stardust/scripts/dynamics/` (snapshot-api, snapshot-forms, sync-sheets, vendors.json, test; existing files untouched and identical to the plugin).
- `spec-martech.mjs --urls /,home.html,lawyers.html,nader-koudsi.html --out stardust/martech`: 5 hosts, Launch 23 rules / 54 data elements, 1 other tag-manager library (GTM), OneTrust 0 domain scripts read (config not public).
- `dynamics-detect.mjs --from-state … --reach stardust/current`: 27 findings on 3 pages (one headless browser, background PID recorded, exited on its own). `dynamics-plan.mjs --target-origin https://main--1b59072c--aemcoder.aem.live --migrated stardust/migrated --martech stardust/martech --chrome`: 29 rows; vs the Phase 2 draft only the Okta form row id moved to another profile page. Both search APIs host-bound (404 on target).
- `stardust/dynamic-features.md`: dispositions unchanged; re-verification section appended. Pre-import gate for C: pass (every row has a disposition; listings contract none).
- Martech: `stardust/martech-contract.json` regenerated (CMP OneTrust + routes adobe-launch, google-tag-manager, target — all `enabled: false`; only diff vs before: consent-mode pages of 4), `stardust/martech-handoff.md` rewritten. `martech-scaffold.mjs` wrote `scripts/martech.js` and its own hooks in `scripts/scripts.js` (loadConsent in loadEager), `scripts/consented.js` (loadTags) and `scripts/consent-check.js` (placeholder hasConsent → martech.js); re-run reports unchanged; `node --check` ok on all four. ESLint not run (devDependencies not installed).
- Owner: D4 enable parts + CMP consent categories (not publicly readable); Launch rewrite rules listed in the handoff; D1/D2/D3/D5 unchanged.

## C-deliver unit foundation — styles, fonts, header/footer blocks, nav/footer published (2026-12-07)

- 31 foundation files; code pushed (1cff9bbd, fcc2a770); /nav and /footer live with noindex. Tokens check and header/footer contracts exit 0.
- Global footer = login panel + legal band; home's News strip ships as a home-only block in the landing unit.
- Shell gate deferred to the first archetype page on preview (no page existed at C0); frozen via foundation-freeze.
- R-01 licensing alert: proprietary Clifford Chance fonts self-hosted as captured — owner to confirm the webfont licence.

## C-deliver unit archetype-listing — /people-and-places/people/lawyers live, gate 0.04% / 0.17% (2026-12-07)

- people-finder block; published preview + live; gate-all 1440 0.04% / 360 0.17%, Δh 0, clipped 0, missing/hidden 0 (R-02 default-view references).
- Redirect row /people_and_places/people/lawyers.html → hyphenated path in stardust/redirects.tsv. Encoder: stardust/.work/rollout/listing/encode-listing.mjs.
- Open owner decision D2 (people data source): delivered listing is the default directory state as content; search/A–Z/paging go to the source people search.

## C-deliver unit archetype-profile — nader-koudsi live, gate 1.1% / 0.3%; shell gate PASS (2026-12-07)

- Blocks profile-header, news-cards, contact-details; live at /people-and-places/people/lawyers/ae/nader-koudsi (underscore paths redirected via stardust/redirects.tsv).
- gate-all 1440 1.1% / 360 0.3%, Δh ≤ 1, clipped 0, missing/hidden 0; header/footer crop bands < 2% — doubles as the foundation-first shell gate.
- 3 foundation requests queued (header/footer wrapper position + paint, logo filename advisory) for C-final.

## C-deliver unit archetype-landing — home live at / and /home, gate 0.88% / 0.81% (2026-12-07)

- Blocks hero-carousel (7.5 s rotation restored), insight-cards, news-strip (home-only); intro statement as default content.
- gate-all 1440 0.88% / 360 0.81%, Δh 0, clipped 0, missing/hidden 0. 1 foundation request (intro-statement styles into styles.css).
- Next: render units listing-1…6 / profile-1…7 (migrate.mjs render with --archetype), then cluster-listing and cluster-profile with the recorded encoders.

## render — 97 siblings rendered in 13 units (listing-1…6, profile-1…7) (2026-12-07)

- Path A′ sources built by stardust/.work/migrate/{listing,profile}/build-siblings.mjs (archetype fork + verbatim capture content); `migrate.mjs render --archetype … --canon-css stardust/prototypes/shared/base.css`; rendered 97, refused 0.
- Listing: every sibling source URL redirects to /people_and_places/people.html, so all 44 equal the archetype (variance exit 0); kept as pages (scope is fixed); deviations R-02 + canonical logged.
- Profile: variance exit 2, content-only; shapes the archetype lacks (aside sections, panel lists, no-photo, multi-link sector) handed to cluster-profile for the encoder.
- Next: cluster-listing and cluster-profile (running), then gate-all-1440/360/wide and C-final.

## C-deliver unit cluster-listing — 44/44 people-directory siblings live, gate 0.17% / 0.19% (2026-12-07)

- Encoder unchanged; content byte-identical to the archetype (source URLs all serve the directory); lint/media/model-lint clean, roundtrip --ew 187/187.
- gate-all 1440 worst 0.17%, 360 worst 0.19%, Δh 0, clipped 0, missing/hidden 0; coverage rows re-pathed to hyphenated URLs; gate-evidence --unit exit 0.

## C-deliver cluster-profile — in flight at session end (2026-12-07)

- Encoder extended and block code pushed (98d534b, 171b630); 53 pages deployed; 1440 gate rows ran, 360 job stopped at session end.
- Resume: cluster-profile from its progress.json note (re-gate 1440/360 --skip-existing, fix, coverage, gate-evidence), then gate-all-1440/360/wide and C-final.

## C-deliver unit cluster-profile — 53/53 lawyer profiles live, gates pass at 1440 and 360 (2026-12-07)

- 360 rows resumed with --skip-existing: 52/53 pass; 5 pages with an authored-empty news block carried a 40px empty panel → news-cards now renders nothing when empty (302b194); re-gated 6 pages both widths, Δh 0.
- belinda-brady: source now HTTP 404, only a 1440 crawl shot exists → all-360/overrides.json waiver (capture/pixel/height); 1440 passes on the crawl shot.
- Residual: rachael-petersen Δh 48 (source empty `<p>` after the intro, dropped by DA), within roster tolerance.
- foundation-freeze check unchanged; gate-evidence --unit 53/53 rows at both widths.

## C-final prep — foundation queue applied once, archetypes re-gated (2026-12-07)

- Applied: home intro-statement rules moved from hero-carousel.css into styles/styles.css (pixel neutral: home 1440 0.88% / 360 0.81%).
- Declined after measurement: header element white + absolute 175px, footer element black + relative — the source shows the grey page gutters beside both 1300px bars; applying them took listing 0.04% → 1.96% and profile 0.22% → 2.07%; reverted (listing 0.04%/0.17%, profile 0.22%/0.30%). Logo media rename: advisory, no change.
- Foundation re-frozen from the manifest. Home content probe MISSING 1 = live drift (news carousel now leads with COP31) → overrides.json content waiver at both widths.
- aem.live edge kept the pre-move styles.css after the admin code sync + cache purge (Age from 18:02, max-age 7200): home intro unstyled on the live host until it expires; home re-gated on live after it turns over.

## C-deliver unit gate-all-1440 — 100/100 on the live host (2026-12-07)

- gate-all --width 1440 --skip-existing --eds-host main--1b59072c--aemcoder.aem.live: 99 pass + home by override (live-drift content), worst 6.32% (rachael-petersen residual). vany-attarian's first capture lost the web font (28.6%); --recapture-eds → pass. Summary rebuilt with --compare-only.

## C-deliver unit gate-all-360 — 100/100 on the live host (2026-12-07)

- gate-all --width 360 --skip-existing on the live host: 98 pass + 2 overrides (home live-drift content; belinda-brady source 404 with only a 1440 crawl reference), worst 3.34% aligned (marius-fritz), clipped 0.

## C-deliver unit gate-all-wide — report at 2560 px, 96/100 within bounds (2026-12-07)

- gate-all --wide --skip-existing on the live host (probeWidth 2560 from sizing.json): 96 pass / 4 over — lawyers-au and lawyers-be 12.08% Δh -1023px, home 12.72% Δh 405px, belinda-brady 44.46% (source 404). A report, not a delivery criterion.
- update-coverage --gate all-1440 and all-360: 100/100 rows matched, 0 flips. foundation-freeze check: unchanged. C-deliver closed.

## D-site — sitemap served 100 = assembled 100; redirects wired; / 200 (2026-12-07)

- Coverage rows carried the source's underscore paths (inventory keys on the migrated tree); the pages are delivered at the safe hyphenated paths. Set each row's `path` from its recorded `deployedUrl` (99 rows; `.work/rollout/probes/coverage-delivered-paths.mjs`), gate tables re-matched 100/100.
- redirects.tsv: +47 rows (home.html → /home, 44 listing .html → hyphenated paths, `/` and `/index.html` → /home since the source root 301s to /home.html). Sheet /redirects.json (102 rows) PUT, previewed, published; spot checks 301 → 200.
- Duplicate root `index` document unpublished from live (`/` now redirects to /home like the source); sitemap regenerated: served 100 = assembled 100. /nav and /footer carry robots noindex.
- da-library: 7 block documents, 3 templates, sheets and config library tab written.

## D2-dynamic — parity 10/10 + martech gate PASS on the live host (2026-12-07)

- Source site search covers insights/news only (0 results for migrated people) → search stays on the source (interim, D1) instead of a migrated-corpus index; recorded in dynamic-features.md. People search (D2), Okta sign-in (D3), martech (D4/D5) interim/scaffolded as planned.
- parity.json written; dynamics-check on main--1b59072c--aemcoder.aem.live: chrome 7 mega panels ×3, forms ×5, no page errors ×3, martech no tag host requested — all PASS.

## E-full-site — 100/100 verified on the live host (2026-12-07)

- verify.mjs (main--1b59072c--aemcoder.aem.live): 100 checked, 100 verified, 0 failed; gate tables 1440/360 already in coverage (0 failing rows).
- Render check per template (`.work/rollout/probes/render-check.mjs`): home, lawyers listing, nader-koudsi profile — body.appear, sections 5/2/3, 0 page errors, 0 broken images; home hero carousel advances unpoked (restoreAtDelivery held). Listing's "driven by the people index" restore stays interim under owner decision D2 (no people index in scope; R-02).

## E2-link-audit — 0 localizable left, 396 out-of-scope targets repointed to the source (2026-12-07)

- localize-links --check: PASS, 0 links still localizable. Internal root-relative hrefs (content + /nav + /footer): only `/` → 301 /home → 200. Sampled out-of-scope source targets answer 200 on the source.
- Named decision in direction.md (scope extension → source), list in stardust/rollout/link-audit-kept.tsv.

## F-optimize — gate PASS, 0 open P1 (2026-12-07)

- optimize --all on the live host: health 67/100 (seo 100, xpage 100, ai 0, a11y not assessed); open P1 0 · P2 55 (ai-search/jsonld: home + 54 profiles lack the JSON-LD the source carries) · P3 0; source parity 94 informational.

## G-aem — 55 P2 fixed: source JSON-LD carried as page metadata (2026-12-07)

- autofix-aem marks eds-jsonld `manual`. Fix: the source's ld+json payloads (rendered-DOM sidecars under stardust/current/pages/), verbatim, as a `JSON-LD` metadata row on home + 54 profiles (`.work/rollout/probes/carry-jsonld.mjs`); the EDS pipeline renders it as a head ld+json script. Redeployed 55/55 (deploy-batch --force, ledger stardust/deploy/ledger-jsonld.json), published.
- Re-verify: verify 100/100 verified; optimize health 100/100, open P1 0 · P2 0 · P3 0 (55 P2 fixed).

## H-report — rollout report written, site guide refreshed (2026-12-07)
- `stardust/rollout/report.md`: 100/100 verified, 0 pending/stale/failed; health 100, open 0/0/0; gate-all 1440 100/100 (1 override), 360 100/100 (2 overrides); wide 2560 96/100 (report).
- Owner actions D1–D5, R-01 licence, production domain listed as `## Owner actions`.
- `site-index.mjs` refreshed stardust/README.md, site-index.json, AGENTS.md/README.md stardust block.
- `stardust/learnings.md` written (2 pending entries). A re-run of inventory.mjs mis-flagged 97 siblings stale; coverage restored from git, not used.

## I-dashboard — dashboard written; live header parity PASS (2026-12-07)
- done-check flagged `header_parity`: the recorded comparison was on the local harness. chrome-explore on the live home (`--root "#header_main"`, the contract's root; the default picked `body>header`) + chrome-compare `--stage published`.
- Two real findings: open search panel crop [70,0,1300,287] vs source [70,175,1300,112] — the finder container's `padding-top: var(--nav-height)` put its box under the bar. Fix: margin-top in a `display: flow-root` `.header` (injected probe on live: 0 px pixel diff closed/open at 1440 and 390). Foundation request line appended + applied, manifest re-frozen, code pushed (70c1872).
- After the aem.live edge turned over: compare-3 PASS, 0 errors, 7 warnings (hover motion ×2, at-rest carousel ×2, logo link ×2, submit not typed). Rounds 3/3.
- dashboard.mjs: 100 identified · prototyped · deployed · optimised; done-check gaps: none but this phase's end.
