# Finestra

Case study: https://www.bodruddozaaraf.me/work/finestra

Online storefront prototype for Finestra Bangladesh, a men's accessories and
lifestyle brand. Next.js App Router, TypeScript, Tailwind CSS v4.

## Routes

- `/` — homepage.
- `/products` — the shelf, with category filters.
- `/products/[id]` — one page per product, prerendered from the catalogue in
  Sanity.
- `/api/revalidate` — Sanity's publish webhook; refreshes cached pages.

The site takes no orders and no payments. Every product page ends by handing the
customer to the shop's inbox — Instagram, then WhatsApp, then Facebook — and
every one of those links resolves through `lib/contact.ts`.

## Design status (2026-12-16)

The client approved the final design: white ground, yellow sign, black lettering
and footer, on every page. `DESIGN.md` describes it. It is on the
`client-preview` branch and is not live yet: it goes to `main` once the client
has sent the reviews and the remaining content.

## Project history (2026-09-20)

Three design concepts were built in parallel, each on its own branch off
`main`: `prototype-1` (Rickshaw Cinema), `prototype-2` (Kacha Bazar),
`prototype-3` (The Set). All three were also combined into one review app on
the `showcase` branch (pushed to GitHub) behind a switcher bar, for the
client to compare side by side.

**The client approved Prototype 1 (Rickshaw Cinema).** `main` has been
fast-forwarded to `prototype-1`'s tip and pushed to `origin/main`. `main` now
**is** Prototype 1 directly at the app root — no switcher, no other concepts,
no route groups. This is the branch to build on going forward, toward a live
launch.

`prototype-1`, `prototype-2`, `prototype-3`, and `showcase` still exist
(locally, and `showcase` also on GitHub) as history/reference only. They are
not being developed further and nothing was deleted.

### Deployment

`main` deploys to the `finestra` Vercel project (re-linked 2026-09-24 — the
original `finestra-showcase` project, used for the three-concept client
review, had since been deleted). Vercel's GitHub integration auto-deploys
every push to production, currently live at
https://finestra-tan.vercel.app. That URL is for the client only; it is not
yet meant for the customer base — see the loose ends below before pointing
the real audience at it.

### Loose ends before going live

- The catalogue lives in Sanity and holds the shop's real products since
  2026-10-29. Remaining launch steps are tracked in
  `docs/sanity/06-checklist.md`.
- The homepage hero and editorial photos (`lib/images.ts`) are still Unsplash
  placeholders.

## Docs map

Read these instead of re-deriving context from the code:

- `PRODUCT.md` — product and brand truth: audience, positioning, brand
  constraints, what's confirmed vs. placeholder.
- `DESIGN.md` — the design system actually built here (colour, type,
  structure, motion, state) for the approved concept.
- `.impeccable/surfaces/prototype-1.md` — why this design direction was
  chosen over the other candidates during concepting.
- `Finestra Brand Guideline.pdf` — source brand guideline.
- `docs/sanity/` — the Sanity CMS: pricing, setup steps, content model,
  webhook, the shop's how-to guide, and a progress checklist.

## Run locally

```bash
npm install
npm run dev
```

The site needs `SANITY_PROJECT_ID` in `.env.local` (see `.env.example`). The
Studio runs separately: `cd studio && npm install && npm run dev`.
