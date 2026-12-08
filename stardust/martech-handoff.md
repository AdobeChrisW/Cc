# Martech hand-off

Everything below is scaffolded **off**. To ship it, set `enabled: true` on `consent.cmp` and on each route in `stardust/martech-contract.json`, then re-run `deploy/scripts/martech-scaffold.mjs` and `dynamics/scripts/dynamics-check.mjs` to confirm the enabled tags load. Enabled tags load on `www.cliffordchance.com` only; preview with `?martech=on` (add `&consent=accept` to grant every category).

## Consent

- **CMP:** OneTrust · `data-domain-script` = `4ee03e1e-f127-4127-b0b8-88a1e8b4c252`
- **Model `per-tag`:** the source loads the tag manager ungated and gates each tag inside it by consent group. Keep it: leave every route `category` null.
- **Google Consent Mode:** consent-mode calls in `tags/www.googletagmanager.com-gtm-GTM-5XF9ZL.js`. Check it with the owner before gating a route on a category.
- **Categories:** no CMP configuration read — run `spec-martech.mjs` first, or decide categories with the owner.

## Routes

| id | vendor | src | CMP groups listing its host | enabled |
|---|---|---|---|---|
| adobe-launch | Adobe Launch | `https://assets.adobedtm.com/launch-EN944974f5a3944dd58c5d9b6cc3d4f023.min.js` | — | false |
| google-tag-manager | Google Tag Manager | `https://www.googletagmanager.com/gtm.js?id=GTM-5XF9ZL` | — | false |

Also seen, not routed (loaded by the tag manager or inline on the source — confirm each still fires): analytics: Google Analytics / Ads · feedback: survey / VoC badge · marketing: ad / retargeting pixel.

## Rewrite before go-live

These read the old URLs or DOM and will not match the migrated pages:
- rule `RL0ba150c288c74690884ff85620e0d81f` Download Link — selectors `a[href]`
- rule `RL5378f716deb4445db1075d0dc5656b18` LinkClicks_ContactUs or Subscribe — selectors `a`
- rule `RL5a56469c21694bab8997589596f76f07` Contact Form Submissions — paths `/contact.html`
- data element `languageOptions` — selectors `ul.ul_language_tabs a.pageColour_bg`

## Data layer

The source pages expose `dataLayer`, `digitalData`; keep the same global names.
Ask the owner for the tagging plan (solution design reference): each event, its payload and the interaction that pushes it. With it, add each push in the block that owns the interaction.

## Tag-manager notes (read by the model, not parsed)

**Google Tag Manager:**
- [object Object]

Confirm everything read by the model against the owner's tagging plan.

## Personalization (Target)

Target runs on at.js (Launch extension `adobe-target-v2`). Launch loads late on the migrated site, so above-the-fold activities apply late or flicker. `aem-martech` renders Target only through the Web SDK: moving the activities to the Web SDK is an owner project.
`target` stays off until then.
