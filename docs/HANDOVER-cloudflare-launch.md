# Finestra: launch handover (paste this into a fresh chat)

You are continuing work on the Finestra site at `E:\Projects\Finestra`.
Goal: take it live on **https://finestrabd.com**, hosted on the **client's
Cloudflare account**, domain registered at **Hostinger**, then submit it to
Google and Bing. The user is the developer; the client is non-technical, so
keep the client's journey simple (he owns the accounts, the developer does the
work as a collaborator).

Read this whole file first. Do NOT re-derive what is already settled.

## 1. What the site is (settled, built, committed)

- Next.js **16.5.0** (App Router, Turbopack), React 19, Tailwind 4, TypeScript 7.
  `AGENTS.md` says this Next has breaking changes: read
  `node_modules/next/dist/docs/` before changing Next code.
- Catalogue lives in **Sanity** (project `2j83ka60`, dataset `production`),
  read in `lib/sanity.ts`, cached under the tag `sanity`, hourly safety
  revalidate. A signed Sanity webhook hits `app/api/revalidate/route.ts`
  (needs secret `SANITY_REVALIDATE_SECRET`).
- Nothing is sold on the site; it hands customers to Instagram/WhatsApp/
  Facebook (`lib/contact.ts`).
- Nav wordmark uses the licensed **Gellatio** font (`app/fonts/`, token
  `--font-logo`). Share card (`app/opengraph-image.tsx`) is centred "Finestra"
  in Gellatio on yellow `#f8be14`, font inlined in `lib/og-font.ts`.
- SEO already done and verified on a production build: `app/sitemap.ts`,
  `app/robots.ts`, canonical links, Open Graph/Twitter, Product + Organization
  JSON-LD, security headers, `noindex` on `*.vercel.app / *.workers.dev /
  *.pages.dev` (`next.config.ts`), Search Console / Bing verification hooks
  (`GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` env vars), site URL
  from `NEXT_PUBLIC_SITE_URL` (`lib/site.ts`).
- Cloudflare adapter added: `@opennextjs/cloudflare` 1.20.20, `wrangler`
  ^4.171, `open-next.config.ts`, `wrangler.jsonc`, scripts `npm run preview`
  / `npm run deploy`. The Worker bundle is about 1.9 MB gzipped (under the 3 MB
  free-plan limit). A local Workers preview passed: all routes 200, bad webhook
  signature 401, signed webhook 200.
- Git: everything is committed on `main`, **nothing pushed**. Latest commits:
  `22814b6` Cloudflare prep, `ecb56c8` share card. `docs/editor-guide/` and
  `public/Finestra_logo.jpeg` are git-ignored on purpose (user's request).
  The old Vercel project (`finestra-tan.vercel.app`) still exists and auto
  deploys from GitHub pushes; it is being replaced, not extended.
- Full earlier docs: `docs/launch-checklist.md`, `docs/cloudflare-deploy.md`
  (partly superseded by this file where they disagree, e.g. R2).

## 2. Decisions already made (do not reopen)

1. Host on **Cloudflare Workers** via OpenNext. Not Vercel.
2. The site and Cloudflare billing belong to the **client's Cloudflare
   account**. The developer is an invited member.
3. Domain is `finestrabd.com`, registered at Hostinger (active, registered
   2026-12-01, expires 2027-12-01). The Hostinger connector is signed in to the
   account that owns it (user confirmed).
4. **No R2.** Use **KV for both the page cache and the tag cache** (no card
   needed). This is NOT yet changed in the code, see step 2.
5. Google Search Console and Bing Webmaster use the **developer's own
   accounts**, not the client's. Ownership can be added to the client later.
6. Share card stays plain: centred "Finestra" in Gellatio, yellow background.

## 3. What I verified in the last check (facts, not assumptions)

- **Wrangler is logged in to TWO Cloudflare accounts** (shown only as
  `A***@gmail.com's Account` id `aedae2f9401f1d9dc0059ba8f7bf8a07`, and
  `B***@gmail.com's Account` id `7abe4097d5488ec64ccf75df3eea352d`). The
  developer's own email starts with B, so **B... is most likely the developer's
  personal account and A... the client's**. This is an inference: CONFIRM IT
  with the user before deploying. `wrangler.jsonc` has no `account_id`, so
  with two accounts wrangler could deploy to the WRONG one. This is the main
  misconfiguration risk.
- The **Cloudflare MCP** (workers/KV/R2/D1 tools) showed 0 Workers and 0 KV
  namespaces, and R2 returned "enable R2 through the dashboard". It is not
  known which of the two accounts that connector is bound to. Treat it as
  unconfirmed.
- **Hostinger MCP**: `domains_portfolio_list` shows `finestrabd.com` active.
  `dns_records_list` returned 403 "Customer does not own finestrabd.com". That
  is not a blocker: DNS will move to Cloudflare. The MCP does have
  `domains_portfolio_update-nameservers` (needs `domain`, `ns1`, `ns2`), so the
  nameserver switch can be done through it, or by hand in hPanel if it fails.
- The Hostinger MCP is a generic code-mode API: use its `search` tool to find
  an operation, then `execute` with `operation` and `params`.

## 3b. CONFIRMED by the user (supersedes the inference in section 3)

- Account **A** (`aedae2f9401f1d9dc0059ba8f7bf8a07`) is the **client's**. It
  owns the site, Worker, KV, DNS and billing. **Deploy here.**
- Account **B** (`7abe4097d5488ec64ccf75df3eea352d`) is the **developer's own**
  and is a collaborator on A. Never deploy to B.
- The Cloudflare MCP exposes no account-listing tool in this setup, so which
  account it is bound to cannot be read directly. Confirm indirectly: after
  the first deploy, `workers_list` must show `finestra`. If it stays empty, the
  MCP is bound to B; then use `wrangler` for everything and use the MCP only
  for read-only checks (or ask the user to reconnect it to A).
- To pin wrangler: set `"account_id": "aedae2f9401f1d9dc0059ba8f7bf8a07"` in
  `wrangler.jsonc`, and check `npx wrangler whoami` lists A.

- CORRECTION by the user: `finestrabd.com` has NOT been added to Cloudflare
  yet. It was only bought at Hostinger; nothing has been done with it (no
  site, no DNS, no nameserver change). The developer's role in account A is
  Administrator (confirmed).
- So the very first action is NEW "Step 0" below. Then continue from Step 1.

### Step 0. Add the domain to the client's Cloudflare account (do first)
- In account A (Administrator): dashboard > Add a domain > `finestrabd.com` >
  **Free** plan > "Quick scan"/skip import. Hostinger has no real DNS records
  to carry over (the domain is unused), so nothing needs migrating.
- Cloudflare then shows **two nameservers** (like `xxx.ns.cloudflare.com`).
  Note them for Step 3. The zone stays "Pending" until Hostinger's nameservers
  are switched. The developer can do this click-through in the browser, or
  the assistant can try via the Cloudflare MCP / API if it is bound to A.
- Do not change Hostinger nameservers until the zone exists and the two
  Cloudflare nameservers are known.

## 4. (Resolved) Things that needed clearing

1. Which wrangler account is the client's? Confirm A (`aedae2f9...`) is the
   client's and B (`7abe4097...`) is the developer's. Then pin it: add
   `"account_id": "<client id>"` to `wrangler.jsonc` (account IDs are not
   secrets). Verify the Cloudflare MCP is bound to the same account.
2. Is the `finestrabd.com` zone already added in the client's Cloudflare
   account? (Free plan, "Active" status.) If not, the developer or client adds
   it in the dashboard: Add a domain, Free plan.
3. Is the developer's member role in the client's account allowed to deploy
   Workers, create KV namespaces and edit DNS? (Administrator is simplest.)

Do not deploy until 1 is settled.

## 5. Roadmap (do in this order)

### Step 1. Pin the account and domain (me)
- Add `account_id` to `wrangler.jsonc`.
- Create `.env.production` (git-ignored) with
  `NEXT_PUBLIC_SITE_URL=https://finestrabd.com`. It is baked in at build.
  Also optional `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` later.

### Step 2. Switch the cache from R2 to KV (me, code)
- `open-next.config.ts`: replace the R2 incremental cache with
  `@opennextjs/cloudflare/overrides/incremental-cache/kv-incremental-cache`
  (binding name `NEXT_INC_CACHE_KV`). Keep
  `kv-next-tag-cache` (binding `NEXT_TAG_CACHE_KV`). Note the tag cache is
  eventually consistent: a Sanity publish can take up to about 60 s to show.
- `wrangler.jsonc`: delete the `r2_buckets` block; add
  `"kv_namespaces": [{"binding":"NEXT_INC_CACHE_KV"},{"binding":"NEXT_TAG_CACHE_KV"}]`
  (wrangler auto-creates them on first deploy, or create with the CF MCP /
  `npx wrangler kv namespace create` and paste the ids).
- Rebuild (`npx opennextjs-cloudflare build`), run `npm run preview`, re-test
  routes and the signed webhook (a `.dev.vars` with the secret is needed;
  it is git-ignored). Update `docs/cloudflare-deploy.md` (R2 -> KV).
- `npx tsc --noEmit` must pass.

### Step 3. DNS to Cloudflare (developer + me)
- In the client's Cloudflare account: zone `finestrabd.com` shows two
  nameservers.
- Switch Hostinger nameservers to them: try the Hostinger MCP
  `domains_portfolio_update-nameservers` (confirm the two values with the user
  first; this change is hard to undo quickly); fall back to hPanel by hand.
- Wait until Cloudflare shows the zone "Active".

### Deploy method (user preference, decided late)
The user wants every deployment to go through GitHub (industry practice), not
local `wrangler deploy`. After the code is pushed (done: `main` was pushed
with the Cloudflare setup), use **Cloudflare Workers Builds**: in account A,
Workers & Pages > Create > import the GitHub repo, production branch `main`,
build command `npx opennextjs-cloudflare build`, deploy command
`npx wrangler deploy`. Build variables needed: `NEXT_PUBLIC_SITE_URL=
https://finestrabd.com`, `SANITY_PROJECT_ID`, `SANITY_DATASET` (the Sanity
ones are also in `wrangler.jsonc` vars). Runtime secret
`SANITY_REVALIDATE_SECRET` still goes in via `wrangler secret put` or the
dashboard (Settings > Variables and Secrets). The Worker name in the dashboard
must match `name` in `wrangler.jsonc` (`finestra`). A first local
`npm run deploy` is acceptable only to create the Worker/KV, if Workers Builds
needs it to exist first. The old Vercel project is paused by the user.

### Step 4. Secrets and deploy (developer logs in, me runs)
- `npx wrangler whoami` must show the client account is the target.
- `npx wrangler secret put SANITY_REVALIDATE_SECRET` (the developer pastes the
  value from `.env.local`; never print it in chat).
- Build and deploy with the site URL set: `npm run deploy`.
- First deploy lands on `finestra.<subdomain>.workers.dev` (noindex by design).

### Step 5. Attach the domain (me via dashboard/MCP, or developer)
- Workers & Pages > finestra > Settings > Domains & Routes > Custom domain:
  `finestrabd.com` and `www.finestrabd.com`. HTTPS is automatic.
- Add a Redirect Rule: `www` -> apex (or the reverse; pick one primary).
- `NEXT_PUBLIC_SITE_URL` must match the primary exactly.

### Step 6. Sanity webhook (developer, in sanity.io/manage)
- Webhook "Refresh website": URL `https://finestrabd.com/api/revalidate`,
  filter `_type in ["product", "category", "collection"]` (collection was
  missing), POST, API version v2025-02-19, include drafts OFF, secret = the
  same `SANITY_REVALIDATE_SECRET`.
- Test: change a price in the Studio, publish, reload within ~1 minute.

### Step 7. Verify live (me)
- `https://finestrabd.com/`, `/products`, a product page, `/robots.txt`,
  `/sitemap.xml` (URLs must start with `https://finestrabd.com`),
  `/opengraph-image`, `/manifest.json`, a 404.
- View source: canonical = finestrabd.com, JSON-LD present, no `noindex` on the
  real domain, `X-Robots-Tag: noindex` only on workers.dev.
- Old Vercel URL: decide (leave as client preview, or disconnect GitHub
  auto-deploy / pause the project).

### Step 8. Search engines (developer's own accounts)
1. Google Search Console > Add property > **Domain** `finestrabd.com`. It gives
   a DNS TXT record: add it in Cloudflare DNS (me or developer), click Verify.
2. Search Console > Sitemaps > submit `https://finestrabd.com/sitemap.xml`.
3. URL Inspection > the home page > Request indexing.
4. Bing Webmaster Tools > **Import from Google Search Console** (also covers
   DuckDuckGo/Yahoo); confirm the sitemap came across or submit it.
5. Later: add the client as an Owner in Search Console (Settings > Users and
   permissions) so nothing depends on the developer alone.

### Step 9. Housekeeping
- Push to GitHub only when the user says so (nothing is pushed yet).
- Remaining placeholders: homepage photos in `lib/images.ts` are Unsplash;
  tagline font Brittany not supplied (Yellowtail stands in);
  Gellatio web-embedding licence is unconfirmed.
- SEO/AEO tuning is explicitly a later phase.

## 6. Rules for the next assistant

- Never ask for or print passwords, tokens, or the revalidate secret. The user
  signs in to services themselves.
- Hard-to-undo actions (nameserver change, DNS edits, deploy to the client's
  account, deleting anything) need the user's explicit go-ahead first.
- Do not commit or push without being asked. Commit messages end with the
  attribution line the harness gives.
- Keep `public/Finestra_logo.jpeg` and `docs/editor-guide/` untouched and
  untracked.
- Use `npx tsc --noEmit` as the lint check (real ESLint is blocked by TS 7).
- On Windows, the OpenNext Cloudflare build works here; run builds with
  `npx opennextjs-cloudflare build`.
- Windows/PowerShell is the user's shell; give single-line commands in
  separate code blocks.
