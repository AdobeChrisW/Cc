---
name: "Clifford Chance"
colors:
  text-primary: "#000000"
  background: "#ffffff"
  primary: "#4053fc"
  border: "#0401001a"
  surface: "#dcdcdc"
  secondary: "#5b68f5"
  text-secondary: "#666666"
  surface-alt: "#ebebeb"
  text-subtle: "#999999"
  text-muted: "#807f83"
  surface-accent: "#e6eeff"
  accent: "#41a5db"
typography:
  h1:
    fontFamily: "\"CliffordChanceVariableVF\", Arial, sans-serif"
    fontSize: "44px"
    fontWeight: 400
  h2:
    fontFamily: "\"CliffordChanceVariableVF\", Arial, sans-serif"
    fontSize: "44px"
    fontWeight: 400
  h3:
    fontFamily: "\"CliffordChanceVariableVF\", Arial, sans-serif"
    fontSize: "32px"
    fontWeight: 400
  h5:
    fontFamily: "\"CliffordChanceVariableVF\", Arial, sans-serif"
    fontSize: "13.28px"
    fontWeight: 400
  body:
    fontFamily: "\"CliffordChanceVariableVF\", Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
rounded:
  primary: "12px"
  secondary: "8px"
  pill: "50px"
spacing:
  "4": "4px"
  "8": "8px"
  "12": "12px"
  "16": "16px"
  "20": "20px"
  "24": "24px"
  "32": "32px"
  "40": "40px"
  "48": "48px"
  "64": "64px"
  section: "40px"
  gap: "20px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.background}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  card:
    backgroundColor: "{colors.surface-accent}"
    rounded: "{rounded.primary}"
    padding: "24px"
  input:
    rounded: "{rounded.pill}"
    padding: "10px 16px"
---

# Clifford Chance

<!-- stardust:provenance
  writtenBy:        stardust:extract
  writtenAt:        2026-12-07T11:50:00Z
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/_computed-styles.json
    - stardust/current/pages/
  synthesizedInputs: []
  stardustVersion:  0.55.0
-->

## Overview

The captured Clifford Chance site is a restrained, monochrome corporate surface: a white header with a black
wordmark image, black body text on white, and one saturated electric blue (`#4053fc`) carrying links, active
states and pill buttons. Photography does the emotional work — a full-width hero carousel on the home page, a
photographic band on the People directory, and a blurred office photograph behind the name band of every lawyer
profile. Typography is a single proprietary variable face, CliffordChanceVariableVF, set light (weight 400) at large
sizes for headings.

## Colors

- **Text primary** `#000000` — body copy, headings, wordmark.
- **Background** `#ffffff` — page canvas and header.
- **Primary** `#4053fc` — links, active navigation, pill buttons; hover inverts to a white fill.
- **Secondary** `#5b68f5` — carousel call-to-action pills.
- **Surface accent** `#e6eeff` — pale blue side cards on profiles (contact, career).
- **Surface** `#dcdcdc`, **surface alt** `#ebebeb` — grey bands and form fields.
- **Text secondary / muted** `#666666`, `#807f83`, `#999999` — meta text, directory headings, A–Z letters.
- **Border** `rgba(4,1,0,0.1)` — hairline separators in lists.
- **Accent** `#41a5db` — the directory "Partners" tab marker.

## Typography

One family: CliffordChanceVariableVF (self-hosted variable WOFF2, proprietary), with an italic companion face.
Headings at 44 px (h1/h2), 32 px (h3), 30 and 24 px for card and section titles, weights 400 and 550; body and
navigation at 16 px weight 400; small labels at 13.28 px. The scale is ad hoc rather than modular.

## Layout

A centred page container with grey outer margins on wide screens; content columns split main (left) and an aside
(right) on the directory and profile pages. Section rhythm is around 40 px; grid gaps around 20 px. Mobile (360)
collapses to a single column with the aside under the main column.

## Elevation & Depth

Flat. No box-shadows were measured; separation comes from colour bands, photography and hairline borders.

## Shapes

Pill radius (50 px) on buttons and form inputs, 12 px on cards, 8 px on smaller surfaces.

## Components

- **Site header** — logo, primary navigation with hover mega-menus (People & places, Expertise, Insights,
  Briefings, Innovation, About us, Careers), Client Portal, Search.
- **Hero carousel** — home, five photographic slides with headline and pill CTA, numbered dots.
- **Insight cards** — home "Thought Leadership" 3-up image cards; "News" grid.
- **People finder** — directory: "Find a person" search form with A–Z picker beside the results.
- **Profile header** — name, role, portrait over a blurred photo band; **contact details** card; **news cards**.
- **Site footer** — black band with monogram, "Log in", Client Portal and sitemap links.

## Do's and Don'ts

- Do keep the single blue as the only chromatic accent; do keep headings light (400).
- Do keep photography full-bleed in heroes and bands.
- Don't add shadows, gradients or extra accent colours; don't bold headings beyond 550.
