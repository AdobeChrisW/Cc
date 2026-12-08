# Font licensing — REQUIRED BEFORE GOING LIVE

| File | Family | Foundry / owner | Status |
|---|---|---|---|
| `cliffordchance-variable-vf.woff2` | CliffordChanceVariableVF | Clifford Chance Variable, (c) 2025 Alistair McCready | proprietary, licence not confirmed |
| `cliffordchance-variable-italic-vf.woff2` | CliffordChanceVariableVFItalic | Clifford Chance Variable, (c) 2025 Alistair McCready | proprietary, licence not confirmed |

Both faces are self-hosted exactly as captured from www.cliffordchance.com (replica
inconsistency register R-01) so the migrated site matches the source. Confirm the webfont /
embedding licence covers this domain before publishing to aem.live.

To remove them: delete both `.woff2` files and the two `@font-face` rules in
`styles/fonts.css`. The `--font-brand` stacks then render the metric-matched
`cliffordchance-fallback` face (Arial / Liberation Sans / Arimo, declared in
`styles/styles.css`).
