---
id: insight-cards
version: 0.1.0
lifecycle: interim
---

# Insight cards

## 1. Requirements

## 2. Rules and reasons

Thought Leadership card carousel: pages of three cards (photo, title,
teaser, pill CTA), paged by prev/next arrows; stacks into one column on small screens.
Schema: stardust/eds-schema/home.json section "tl".
Decode tier: reconstructive (cards repeat; one card per heading, any row shape).

Authoring rows (one per card):
  cell 1: picture
  cell 2: h2 title, teaser <p>, CTA <p><strong><a>Find out more</a></strong></p>
The section head ("Thought Leadership" h2) is default content before the block, styled in
place via .insight-cards-container .default-content-wrapper.
A CTA whose link title extends its label ("Find out more about <title>") gets the extension
as a display:none span, as on the source (its per-card accessible label).
The source's page pager (one link per page, visually hidden) is generated for parity and
works like the arrows.
@ew-exempt derived — the hidden CTA suffix (from the link title) and the pager page numbers
