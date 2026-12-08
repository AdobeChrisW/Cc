---
id: news-cards
version: 0.1.0
lifecycle: interim
---

# News cards

## 1. Requirements

## 2. Rules and reasons

the profile's tabbed result lists ("Relevant experience" / "Publications &
insights"), each panel a heading, result rows (title link, teaser, date) and a "View all" pill.

Authoring: one row per tab.
  cell 1: the tab label, a paragraph holding a link (href "#<anchor>")
  cell 2: the panel — per list: an h3 heading, then per result an h4 wrapping the result
          link, a teaser paragraph and a date paragraph; a paragraph holding a link after
          the results is that list's "View all" pill.
A single-cell row whose only content is a "#" link paragraph is read as a tab label; content
before the first label lands in the first panel. The first tab is open at rest.
