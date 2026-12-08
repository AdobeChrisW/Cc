# Inconsistency register — cliffordchance.com

Pure replica: no `--register` items and no audit requested. Entries are added here (append-only) only when
recreation surfaces an inconsistency or a font/licensing item; anything not listed is out of scope for change.

## R-01 — Proprietary brand typeface self-hosted as captured (licensing to confirm)

- **Evidence:** every captured text node renders in `CliffordChanceVariableVF` (source-spec 1440/360 font table, `stardust/replica/spec/home-html-{1440,360}.json`); the source serves it as `CliffordChanceVariableVF.woff2` and `CliffordChanceVariable-ItalicVF.woff2` (captured at `stardust/current/assets/fonts/`), declared in the source's `/etc/designs/cc/css/style.css` `@font-face`.
- **Finding:** the brand face is a proprietary Clifford Chance variable font. The replica self-hosts the two captured files unchanged (same family names, no derived files); whether the font licence covers serving them from the new Edge Delivery origin is not established by the capture.
- **Minimal change:** none in this run — keep the captured files as-is; the site owner confirms the web-font licence for the new origin before go-live (deploy's licensing alert / `fonts/LICENSING.md` hand-off line). No substitute face is introduced.
- **Status:** deferred
- **Where:** all page types (shared `stardust/prototypes/shared/base.css` `@font-face`; delivery `styles/fonts.css`)

## R-02 — People directory listing served from a query-polluted dispatcher cache (nondeterministic result state)

- **Evidence:** six consecutive GETs of `/people_and_places/people/lawyers.html` (301 → `people.html`) on 2026-12-07 returned two different server renders: 3× the default state (tab totals 726 / 430 / 2215 / 100, every tab at page 1, pager links `?_charset_=UTF-8&partnersview=true&page=N`) and 3× a London-office-filtered render (totals 209 / 19 / 670 / 35, pager links carrying `office=…/london`); a third render (Senior Lawyers tab, "Results 411-420 of 430", 2643 px at 1440) was frozen by the first gate reference (`stardust/replica/gates/people-and-places-people-lawyers-html-1440/reference-freeze.txt`, first freeze). Another fetched render echoed a scanner's injected query (`submit_search_nav=Search'))+ORDER+BY+1--`) into every pager and page-size link. The extract capture (`stardust/current/pages/people-and-places-people-lawyers-html.html`) holds yet another one (Associates tab, "Results 2321-2214").
- **Finding:** the origin's cache keys the clean URL without its query string, so whichever filtered / paged request populated the entry is replayed to every visitor of the clean URL — a source defect, not a design state. The listing (tab totals, active tab, result rows, pager) is therefore nondeterministic for every instrument.
- **Minimal change:** none to the design. The prototype freezes the clean-cache default state (Partners tab active, page 1 of every tab, the totals above, the normalized `?_charset_=UTF-8&…view=true&page=N` pager links the live page script writes) as the capture-state policy prescribes for nondeterministic live elements; the delivered listing is data-driven (query index), which removes the cache defect at the source. Gate rounds are taken against a reference frozen in that default state; a live probe that lands on a polluted render is logged against this entry, never "fixed" in the prototype.
- **Status:** deferred
- **Where:** listing (people directory) — `#section_results` of `people_and_places/people.html`
