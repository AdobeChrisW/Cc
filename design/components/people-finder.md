---
id: people-finder
version: 0.1.0
lifecycle: interim
---

# People finder

## 1. Requirements

## 2. Rules and reasons

the People directory (listing template): section marquee, the find-a-person
aside and the tabbed result lists with their pagers. Reconstructive decode: every row is
classified by content, never by index —
  h1                → finder (title | field labels + option lists | A–Z)
  h2 + h3           → hidden directory intro
  h2 + picture      → marquee
  h2                → result tab (label + count, results line | pager list)
  h3                → person (linked picture | name link + role, detail paragraphs)
Authored nodes are MOVED into the layout (EW1); unknown elements fall through a leftovers pass.
The result lists are the authored default (clean-cache) directory state; searching and
paging submit to the source's people search (dynamic feature row 4, decision D2 interim).

@ew-exempt <option> finder selects — rebuilt from the authored option lists, which stay in the
  DOM (hidden) as the editable source
@ew-exempt <a> "See my full profile" — derived affordance, href from the person's name link
@ew-exempt <select> "N results per page" — derived form control
