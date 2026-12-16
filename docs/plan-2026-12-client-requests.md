# Finestra — client requests, December 2026: phased plan

Written 2026-12-14. Each phase ends with: subagents build → lead (Claude) reviews the diff and runs it locally → **you review on localhost** → you say "deploy" → push to `main` (Cloudflare Workers Builds deploys finestrabd.com). Nothing reaches production without your go-ahead.

Legend: 🤖 Claude/subagents do it · 🧑 you (or the client) do it · ⏳ waiting on client input

---

## Phase 0 — Inputs to collect from the client (start now, in parallel) 🧑⏳

| # | Item | Needed for | Status |
|---|------|-----------|--------|
| 0.1 | New WhatsApp number | Phase 1 | ✅ **01871984222** (wa.me/8801871984222) |
| 0.2 | "Finestra Fam" Instagram highlight chat screenshots (original resolution, 8–20 of them; crop out other customers' names/photos or get their OK) | Phase 2 reviews marquee | ⏳ |
| 0.3 | 3–8 Facebook recommendations (text, first name, date) — copy from the Page's Reviews tab | Phase 2 review cards | ⏳ |
| 0.4 | Brand story for About page: founding year/month, who started it and why, first product, follower/order milestones, any photos of early days/packaging/workspace | Phase 2 About page | ⏳ |
| 0.5 | Spin & Win rules: which prizes (5%? 10%? free delivery?), how long codes stay valid, min order, does the client want odds shown | Phase 1 wheel | ⏳ (defaults built, see below) |
| 0.6 | Which email addresses (info@ / orders@ / support@) and who gets them | Phase 4 | ⏳ |
| 0.7 | Google Maps: storefront or service-area only? Public address (if any), service areas (Dhaka + nationwide?), opening hours, logo + cover photo, category preference | Phase 5 | ⏳ |
| 0.8 | Delivery & Returns terms (fees per zone, COD, delivery time, exchange rules) — still outstanding from the policy-pages TODO | Phase 3 | ⏳ |

DNS note: finestrabd.com's nameservers already point to **Cloudflare** (client's account), so all Zoho DNS records go in the Cloudflare dashboard, not Hostinger.

---

## Phase 1 — Website: conversion features 🤖 *(in progress now)*

Subagent B. Files: `lib/contact.ts`, `components/products/ContactPlate.tsx`, `components/promo/*`, `lib/spin.ts`, `app/layout.tsx`.

1. **Replace WhatsApp number** everywhere → +880 1871 984222.
2. **Pre-filled WhatsApp per product**: `https://wa.me/8801871984222?text=Can I know more about this product: <Product Name>?` (URL-encoded, product name pulled dynamically; picked options appended if simple).
3. **Instagram DM handoff**: on product pages, clicking Instagram copies the product name to the clipboard, shows a toast *"Product name copied — paste it in the DM"*, and opens the DM thread (`ig.me/m/finestrabangladesh`).
4. **Spin & Win wheel**: floating "Spin & Win" button → accessible modal with an 8-segment SVG wheel. Outcome is chosen first by weight, then the wheel animates to land exactly on it.
   - Odds: ~98.5% "Better luck next time", ~1.2% 5% OFF, ~0.3% 10% OFF (all in `lib/spin.ts`, verified with a 100k-spin simulation).
   - One spin per device via `localStorage`; a winner gets a code (e.g. `FIN5-AB12`) + "Claim on WhatsApp" button with a pre-filled message.
   - ⚠️ Honest limits to tell the client: localStorage is a *soft* lock (clearing browser data or another phone = another spin), and codes are generated in the browser, so the shop must check codes manually when someone claims (or keep a list). If the client later wants hard-locked, server-validated codes, that's a small Cloudflare KV add-on (Phase 1b, optional).
   - ✅ Decided 2026-12-14: an odds line is shown under the wheel, worked out from the weights: *"Odds of winning: about 1 in 67 spins (5% off 1.2%, 10% off 0.3%). Slices are not equally likely."*

**Review gate 1** → you check on localhost → deploy.

## Phase 2 — Website: redesign, reviews, About page 🤖 *(in progress now, content ⏳)*

Subagent A. Files: `app/globals.css`, `DESIGN.md`, `app/page.tsx`, `components/home/*`, `components/chrome/*`, new `app/about/*`, `lib/reviews.ts`, `lib/journey.ts`.

1. ✅ **Final design approved by the client 2026-12-16**: white ground, yellow sign, black lettering and footer (see DESIGN.md). On `client-preview`, waiting for reviews and other client content before going live. This replaces the earlier choice of 2026-12-15, Option 2, "Painted Hoarding" (full-width black / white / yellow bands). Applied to every page; the `/options` comparison pages are deleted. Original brief, **3-tone palette (Black / White / Yellow)**: white becomes a real third tone (body text on black, white product panels for photo visibility, white rules), through the existing token system; DESIGN.md updated.
2. ~~**Auto colour transition**~~ — dropped 2026-12-15 by the owner: photos are always shown in true colour, and there is no day/night toggle. Original idea: homepage (and catalogue) product cards develop from the screen-print look to true colour within 3 s of scrolling into view on every device — no hover/tap. Reduced-motion users see true colour immediately.
3. **Customer reviews section**: auto-scrolling marquee of Instagram chat screenshots + Facebook recommendation cards. Built now with clearly-marked placeholders that **only show on localhost**; in production the section stays hidden until real content (0.2, 0.3) is dropped in.
4. **About Us page** (`/about`): Finestra's journey as a rickshaw-banner timeline, values, CTA; linked in nav, footer, sitemap. Placeholder milestones (dev-only tag) until the client sends the story (0.4).

**Review gate 2** → you review design on localhost, give tweaks → Claude iterates → when real reviews + story arrive, Claude drops them in → deploy.

> Phases 1 and 2 are being built in parallel right now and can ship together or separately.

## Phase 3 — Policy pages (carried over from earlier TODO) 🤖⏳

Delivery & Returns + Privacy Policy pages (needed for Meta ads trust and Google Merchant Center), linked in the footer. Blocked on 0.8. Privacy page mentions Cloudflare Web Analytics (cookieless) and the Spin & Win localStorage entry. Also adds a business email + phone to the footer once Phase 4 exists → fold into Phase 4's footer update.

## Phase 4 — Business email (Zoho Mail) 🧑 with 🤖 guidance — *second to last*

Checked 2026-12-14 against Zoho's pricing page: Forever Free = up to **5 users, 1 domain, 5 GB/user, 25 MB attachments**, **web + Zoho mobile apps only — no IMAP/POP/ActiveSync** (so no Outlook/Gmail-app sync on free). If the client needs Gmail-app/Outlook access, it's Mail Lite (paid).

Steps (Claude will walk you through live, and can read the Cloudflare DNS to check each record):
1. 🧑 Sign up at zoho.com/mail → Forever Free → "Sign up with a domain I already own" → finestrabd.com. Use the client's own email/phone as the owner so the account is theirs.
2. 🧑 Zoho shows a TXT (or CNAME) verification record → add it in **Cloudflare → finestrabd.com → DNS** (proxy status: DNS only) → Verify in Zoho.
3. 🧑 Create mailboxes (e.g. `info@finestrabd.com`, `orders@` as alias).
4. 🧑 Add Zoho's **MX** records exactly as Zoho shows them (mx.zoho.com / mx2 / mx3 with priorities 10/20/50 — the exact hostnames can differ by data centre, copy from Zoho), delete any other MX records. Check Cloudflare Email Routing is **off** (it owns MX if enabled).
5. 🧑 **SPF**: one TXT on the apex `v=spf1 include:zoho.com ~all` (only one SPF record allowed; merge if one exists). **DKIM**: generate in Zoho admin → add the TXT it gives → verify. **DMARC** (recommended): TXT `_dmarc` = `v=DMARC1; p=none; rua=mailto:info@finestrabd.com`.
6. 🧑 Keep the existing `google-site-verification` TXT and the Bing CNAME untouched.
7. 🤖 Add the email to the site footer/contact + JSON-LD (Organization `email`), with the phone number in the same format the Google profile will use (NAP).
8. 🧑 Test: send from Gmail → info@, reply back, check headers show SPF/DKIM pass (or mail-tester.com score).

## Phase 5 — Google Business Profile (Google Maps) 🧑 — *last*

Claude will write a click-by-click directive at that point; outline:
1. ✅ Search Console: already verified (Domain property) on 2026-12-06 — but under **your** Google account. Decide whose account owns the Business Profile: best practice is the **client's** Google account as Primary Owner with you added as Manager; then add the client as owner in Search Console too.
2. 🧑 business.google.com → Add business → "Finestra" → category *Jewelry store* (closest options; confirm in the list) → "Do you have a location customers can visit?" — **No** if they only deliver (service-area business: address hidden), Yes only if there's a real storefront with signage.
3. 🧑 Service areas (e.g. Dhaka + divisions), phone **+880 1871-984222**, website https://finestrabd.com — exactly matching the site footer (NAP consistency).
4. 🧑 Verification: usually a **video recorded live in the Google Business app on a phone** (can't upload a pre-recorded file). Show, in one continuous take: street/area signs near where they work, then the workspace, packaging/stock with Finestra branding, and a document proving they run the business (trade licence, Facebook page admin screen, or bank/bKash merchant paper). If rejected, Google says why and you can re-record.
5. 🧑 After verification: logo, cover, 10+ product photos, hours, description, products; ask happy customers for Google reviews (link from the profile).

---

## Order of work
1 → 2 (both now, parallel) → 3 (when terms arrive) → 4 Zoho → 5 Google Maps.

Sources checked for Phases 4–5: [Zoho Mail pricing](https://www.zoho.com/mail/pricing), [Zoho pricing PDF](https://www.zoho.com/mail/images/mail-pricing-usd.pdf), [Google: video verification](https://support.google.com/business/answer/14271705), [Google: verify your business](https://support.google.com/business/answer/7105241), [Search Engine Land on SAB verification](https://searchengineland.com/google-get-service-area-business-verified-461330).
