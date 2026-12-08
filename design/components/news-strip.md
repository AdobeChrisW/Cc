---
id: news-strip
version: 0.1.0
lifecycle: interim
---

# News strip

## 1. Requirements

## 2. Rules and reasons

home-only News strip above the global footer: a 2×2 grid of news links,
each one link holding a bold title, a line break and the summary. Not part of
blocks/footer (the global footer deliberately excludes it — only the source home page
shows it). Prototype section: footer .footer-news. Decode tier: reconstructive.

Authoring rows (one per item):
  <p><a href="…"><strong>Title</strong><br>Summary</a></p>
DA may split a link around its bold run or line break into several anchors with the
same href; they are merged back into the first one.
The section head (h2 "News" linking to the media centre) is default content before the
block, styled in place via .news-strip-container .default-content-wrapper.
