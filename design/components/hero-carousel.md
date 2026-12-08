---
id: hero-carousel
version: 0.1.0
lifecycle: interim
---

# Hero carousel

## 1. Requirements

## 2. Rules and reasons

home header carousel: full-width slides (photo, scrim, headline, lede, CTA),
auto-advancing every 7.5 s with a pill-dot progress pager.
Schema: stardust/eds-schema/home.json (prototype section .hero, outside #main_content).
Decode tier: reconstructive (one slide per heading) + template-slotted slide shell.

Authoring rows (one per slide):
  cell 1: picture — the slide photo
  cell 2: h2 headline, optional lede <p>, CTA <p><strong><a>…</a></strong></p>
The overlay title ("Clifford Chance") is default content after the block in the same
section, styled in place via .hero-carousel-container .default-content-wrapper.

Rotation (restoreAtDelivery): auto-advances every 7.5 s (setInterval); the selected dot
grows 8 → 40 px over 7.5 s linear; a dot click selects its slide and restarts the timer.
