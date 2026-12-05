# Deploying to Cloudflare (Workers) with a Hostinger domain

The site runs as a Cloudflare Worker through `@opennextjs/cloudflare`.
Config: `wrangler.jsonc`, `open-next.config.ts`. Use the CLIENT's Cloudflare
account, so the site and domain belong to them.

## One-time setup
1. In the client's Cloudflare account: Add a site > the domain > Free plan.
   Cloudflare shows two nameservers.
2. At Hostinger (Domains > the domain > DNS / Nameservers): replace the
   nameservers with Cloudflare's two. Wait until Cloudflare says "Active"
   (minutes to a few hours). Hostinger stays the registrar; Cloudflare runs DNS.
3. `npx wrangler login` (sign in as the client's account, or one with access).
4. Secret for the Sanity webhook:
   `npx wrangler secret put SANITY_REVALIDATE_SECRET`
   (the same value as in Sanity's webhook and `.env.local`).
5. Put the final address in `.env.production` as
   `NEXT_PUBLIC_SITE_URL=https://<domain>` BEFORE building (baked in at build).

## Deploy
`npm run deploy` builds and uploads. The first run creates the two KV namespaces (page cache, tag cache) named in
`wrangler.jsonc`. No card is needed.

## Attach the domain
Cloudflare dashboard > Workers & Pages > finestra > Settings > Domains &
Routes > Add > Custom domain: `<domain>` and `www.<domain>`. DNS records and
HTTPS are created automatically. Add a redirect rule from www to the apex (or
the reverse) under Rules > Redirect Rules.

## After
- Sanity webhook URL: `https://<domain>/api/revalidate`, and add
  `"collection"` to its filter. Changes appear within about a minute.
- Then follow docs/launch-checklist.md section 3 (Search Console, Bing).

## Local check
`npm run preview` runs the Worker build locally. Needs a `.dev.vars` file with
`SANITY_REVALIDATE_SECRET=...` (git-ignored).
