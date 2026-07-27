# Offer Detail Redesign

## Scope

Redesigned the existing `pages/offer.html` route only. The offers listing and the rest of the storefront were not redesigned.

## Implemented

- Cinematic responsive hero with a local Eldawody shoe asset.
- Live offer countdown.
- Copyable `CLASSIC20` offer code with success feedback.
- Offer assurances and terms.
- Filterable included-products section using the central product data.
- Existing size-selection and add-to-cart flow.
- Three-step offer guide and size-finder call to action.
- Progressive scroll reveals and subtle desktop parallax.
- Full reduced-motion fallback with all content immediately visible.

## Verification

- Responsive widths: 390, 768, 1024, and 1440 px.
- No unintended horizontal overflow at tested widths.
- All images loaded successfully.
- Header and offer controls meet a minimum 44 px touch target.
- Light and dark themes render without overflow; the selected theme persists after reload.
- Countdown, filters, copy feedback, size selection, cart update, toast, back, and forward navigation passed.
- All 20 internal destinations returned HTTP 200.
- No console warnings or errors were observed.
- No remote image or TikTok references were added.

## Future backend integration

The campaign end time, offer eligibility, promo-code validation, availability, and final discount calculation remain demo frontend behavior and should be supplied by the future commerce API.
