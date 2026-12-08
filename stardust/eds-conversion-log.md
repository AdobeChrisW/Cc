# EDS conversion log — cliffordchance.com

## Publish decision (2026-12-07)

Decision: **publish** (made by the run brief, recorded once). Every delivered page, the redirects sheet and the
chrome documents (nav, footer and their locale variants) go live on the aem.live origin — `deploy-batch.mjs`
without `--no-publish`, or `POST https://admin.hlx.page/live/…`.

## C0 foundation (2026-12-07)

- styles/styles.css: gated lift of `shared/base.css` (content-box reset kept: the lift's
  measured boxes depend on it; boilerplate body gate + chrome reservation kept). `:root` moved
  to `design/tokens` → `styles/tokens.css` (linked in head.html before styles.css).
- Fonts: CliffordChanceVariableVF + Italic self-hosted as captured (register R-01).
  **LICENSING ALERT**: proprietary (c) 2025 Alistair McCready — confirm the webfont licence
  before aem.live goes public; remove path in `fonts/LICENSING.md`. Fallback face
  `cliffordchance-fallback` (Arial/Liberation Sans, size-adjust 99.34%, width-matched).
- Favicon: `favicon.png` from the capture (boilerplate favicon.ico removed).
- Chrome: header + footer template-slotted from `shared/header.html` / `chrome.css` /
  `chrome.js` (mega menus with lifted panel heights, mobile drawer, site finder, client
  log-in strip, client-portal group). Decode tier: template-slotted.
- Global footer = log-in strip + legal band; the home News strip is a home-only page block.
- /nav and /footer published with `Robots | noindex`; logo at DA media/chrome/cc-logo.png.
- Harness check (local, structural only): 7 mega panels match the prototype heights; footer
  and mobile drawer crops 0-0.13 %.

## C-archetype listing (2026-12-07) — people-finder

- Page: `/people-and-places/people/lawyers` (DA/EDS paths hyphenated; redirect row
  `/people_and_places/people/lawyers.html` appended to `stardust/redirects.tsv`). Live + preview.
- Block `people-finder` (decode tier: reconstructive — rows classified by content: marquee, hidden
  intro, finder, tab rows, person rows). Decorative assets (select arrow, pager circle, portrait
  backdrop, submit image) live in `blocks/people-finder/`; editorial images in DA `media/people/`.
  6 hidden-tab portraits are a true 404 on the source → omitted (photo box keeps its backdrop).
- Encoder for siblings: `stardust/.work/rollout/listing/encode-listing.mjs <migrated.html> <out.html>
  [--source-url <url>]` (see its header); then sanitise + the chain.
- R-02: the authored rows are the clean-cache default state (Partners tab, page 1); gate references are
  the archetype's frozen default-view refs. Search, A-Z and paging submit to the source people search
  (dynamic row 4, D2 interim). restoreAtDelivery "query/index-driven listing" is NOT implemented —
  no people index exists (listings contract: none); open until D2 is decided.
- CSS rewritten mobile-first (breakpoint-lint); person names are h3 (one h1 per page: "Find a person").
- Harness note: build-harness omits `styles/tokens.css`, so qa-gate on the raw harness misreports
  (header h=0, wide cap); with the tokens link added only the DA-hosted nav logo is "broken" locally.

## C-archetype landing — home (2026-12-07)

- Delivered as the root `index` document (DA /index → served at `/`) AND at `/home` (source path
  /home.html; coverage row path). Same body. The source root 301s to /home.html; per the brief no
  `/` redirect row — D-site may instead redirect `/home` → `/` (then drop the /home document).
- Blocks (names locked): `hero-carousel` (reconstructive slides, one per heading + template shell;
  overlay "Clifford Chance" h2 = default content after the block), `insight-cards` (reconstructive,
  three cards per page, arrows + hidden pager; head h2 = default content), `news-strip` (home-only
  News band above the global footer — NOT in blocks/footer; one `<p><a><strong>title</strong><br>
  summary</a></p>` per row, split links merged). Intro statement = default content, section-metadata
  Style `intro-statement`; its CSS rides hero-carousel.css until C-final (foundation request).
- Rotation (restoreAtDelivery): hero auto-advances every 7.5 s (setInterval), selected dot grows
  8→40 px over 7.5 s linear, dot click selects + restarts. Verified unpoked on aem.page (0%→-100%).
- Encoder: `stardust/.work/rollout/landing/encode-landing.mjs <migrated.html> --out content/<p>.html
  --scope <media scope>` (Playwright DOM read; relative hrefs resolved against `_meta.json`
  jsonLd.url; keeps `&nbsp;` — collapsing it moved a line break in card 5 at 360).
- Card CTAs: the source's hidden " about <title>" suffix (span.span_find_out_more, 4 of 6 cards)
  rides the authored link `title`; the block re-adds it as a display:none span (block-roundtrip parity).
- Foundation interplay: `img { max-width: 100% }` squeezed the 1300 px hero photo at 360 — block
  sets `max-width: none`. Local harness: add `styles/tokens.css` (build-harness omits it) and pass
  `--styles` tokens+styles to block-roundtrip, else var() lookups fail and roles mis-compare.

## C-archetype profile — nader-koudsi (2026-12-07)

- Delivered `/people-and-places/people/lawyers/ae/nader-koudsi` (delivery-safe path; redirect row
  from `/people_and_places/…/nader-koudsi.html` in `stardust/redirects.tsv`). Published live.
- Blocks: `profile-header` (template-slotted: blurred background = empty-alt picture, portrait,
  h1 name, h3 role), `news-cards` (reconstructive: one row per tab — label `#anchor` link | panel
  of h3 list headings, h5 result links + teaser + date, "View all" link paragraph),
  `contact-details` (template-slotted: h2 + one list; item kind read from content → icon).
- Layout: the profile body is ONE section — summary h3 as default content + news-cards +
  contact-details; `news-cards.css` lays the section out (`main .section.news-cards-container`:
  grid 746px | 390px above 1000px, stacked below), contact-details takes column 2.
- D1 (davids-model-lint 🟡): profile-header and contact-details stay blocks — bespoke
  compositions (absolutely placed marquee with a per-profile background image; icon card in the
  aside column) that default content plus the closed section-style set cannot express.
- Hidden-on-live source nodes (topic tags, bookmark/download controls, empty blog/podcast lists,
  hidden "View more" pills, language names) are not authored.
- Encoder: `stardust/.work/rollout/profile/encode-profile.mjs` (sibling steps in its header).
- Local structural asserts: block-roundtrip --ew exit 0 against a schema copy of the prototype
  (`probes/schema-proto.mjs`: block regions tagged as sections, hidden nodes dropped, summary
  outside the block); qa-gate residuals are harness-only (proxied /nav logo image broken
  locally; profile content cap 1256px vs sizing 1300px — the replica capProbe recorded 1256 =
  1256 for this template).
- units.json `profile-result-row` build selector generalised to
  `.profile-panel:not([hidden]) .results > .result` (matches prototype and EDS).
- Published-origin gate (aem.page): 1440 aligned 1.1% (unaligned 1.66%) Δh 1 PASS, 360 aligned
  0.3% (unaligned 1.11%) Δh 0 PASS; clip 0, content MISSING 0 / HIDDEN 0, units off 0.
