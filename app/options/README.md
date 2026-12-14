# /options — TEMPORARY

Three colour studies for bringing white into the black and yellow site as a
real third colour, for the owner to compare and pick from:

- `/options` — index, one line per option
- `/options/1` — Tin on the Board (tin panels)
- `/options/2` — Painted Hoarding (three-band rhythm)
- `/options/3` — White Signwriter (white lettering, yellow accents)

Each is a full mock homepage (header, hero, shelf, the two-hands diptych,
reviews, closing banner, footer) plus a product-page block at the foot.

**This whole folder is temporary.** Once an option is chosen, delete
`app/options/` and `components/options/` together. Nothing else in the app
imports from them. The pages are `noindex, nofollow`, are not in the sitemap,
and are not linked from the nav.

On these pages only, the live header and footer are hidden (a `<style>` keyed
on `[data-option-mock]`) so each option can show its own.
