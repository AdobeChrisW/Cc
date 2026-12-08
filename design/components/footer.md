---
id: footer
version: 0.1.0
lifecycle: interim
---

# Footer

## 1. Requirements

## 2. Rules and reasons

client log-in strip (fixed, slides down) + black legal footer (template-slotted).
Contract: design/components/footer.json

- The home page's News strip (`footer-news` in the shared prototype footer) is NOT part of
  the global footer: the listing and profile footers have no News band, so it is delivered
  as a home-only page block by the landing archetype unit.
- The sign-in form is code-built (no backend); its action points at the source client portal.
