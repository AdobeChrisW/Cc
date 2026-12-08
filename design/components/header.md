---
id: header
version: 0.1.0
lifecycle: interim
---

# Header

## 1. Requirements

## 2. Rules and reasons

fixed bar, hover mega menus, mobile drawer, site finder (template-slotted).
Contract: design/components/header.json

- Mega-panel list heights (`--h`) are the values the source's menu script writes inline,
  keyed by the trigger's last path segment; an unknown panel measures its tallest column.
- Groups wrap into columns of at most 8 rows (the source's layout); order runs right-to-left.
- The current section's item is blue at rest (`is-current`, matched on the EDS path).
