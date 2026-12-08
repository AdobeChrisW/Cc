---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-12-07T11:40:02Z
  againstInput: https://www.cliffordchance.com/
  readArtifacts:
    - stardust/current/design/
---

# Direction — preserve mode (same-design migration)

Mode: PRESERVE. The target spec is the captured current state of https://www.cliffordchance.com/,
promoted verbatim (no direct invocation, no creative decisions).

Promoted: stardust/current/design/ → design/ (at 2026-12-07T11:40:02Z).

Permitted deltas: ONLY the entries of stardust/replica/inconsistency-register.md
(empty — pure replica).

Fidelity: ia verbatim · design verbatim · content verbatim.

Hands-off: activated 2026-12-07T11:40:02Z by the run brief (--hands-off); every gate auto-resolves only after its quality gates pass.

Publish decision (run brief): publish — delivered pages, redirects sheet and chrome documents go live on aem.live.
Martech decision (run brief): keep the source site's analytics, tags and consent, carried over with every contract part disabled.

Link-audit decision (rollout E2, 2026-12-07): SCOPE EXTENSION → repointed to the source. The run's page scope is fixed at the 100 pages of the site plan; 396 internal targets outside it (top: /people_and_places/people 4,276 links, office and country pages, partner and lawyer profiles not in the plan) stay absolute links to www.cliffordchance.com — list with link counts in `stardust/rollout/link-audit-kept.tsv`. Every captured page is delivered; no capture gaps (`site.captureGaps` empty); 0 links still localizable; the only root-relative link (`/`) redirects to /home (200).
