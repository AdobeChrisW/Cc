# Learnings — www.cliffordchance.com replica run

### Re-running inventory after delivery re-flags every sibling stale
- failure class: path-safety
- evidence: Phase H, 2026-12-07 — `rollout/inventory.mjs` re-run after G-aem rebuilt coverage rows from `stardust/migrated/` with underscore paths (`/people_and_places/...`) where the delivered rows carry hyphenated paths (`/people-and-places/...`), changed every sibling's sourceHash and marked 97 verified pages `stale`; coverage restored from git.
- proposed change: `skills/rollout/SKILL.md` § Phase H — read `rollout.json.lastRun` only; and `skills/rollout/scripts/inventory.mjs` should key rows by slug and keep the delivered path when a row is `verified`.
- status: pending

### Source page removed mid-run leaves no reference at narrow widths
- failure class: capture-gap
- evidence: `people-and-places-people-lawyers-ae-belinda-brady-html` — source answered HTTP 404 at gate-all time; 360 row needed a `no-reference` override (gates/all-360/overrides.json).
- proposed change: `skills/extract` § per-page capture — keep a frozen reference at every gate width, not only 1440, so a later source 404 still has a comparison.
- status: pending
