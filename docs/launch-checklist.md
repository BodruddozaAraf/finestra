# Launch checklist: custom domain and search engines

Code side is done (sitemap, robots, canonical links, structured data, share
previews, noindex on the *.vercel.app address). These steps are in dashboards.

## 1. Vercel
1. (Vercel is no longer the plan; see docs/cloudflare-deploy.md.) Project finestra > Settings > Domains > add the domain and `www.` version.
   Make one primary; Vercel redirects the other to it.
2. Set DNS at the registrar as Vercel shows (A record / CNAME), wait for the
   green tick. HTTPS is issued automatically.
3. Settings > Environment Variables (Production + Preview):
   - `NEXT_PUBLIC_SITE_URL` = `https://<the primary domain>` (no trailing slash)
   - `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` once you have them
4. Redeploy (the URL is baked in at build time).

## 2. Sanity
- sanity.io/manage > API > Webhooks > Refresh website: change the URL to
  `https://<domain>/api/revalidate`, and add `"collection"` to the filter:
  `_type in ["product", "category", "collection"]`.
- API > CORS origins: add the new domain only if the Studio or site ever
  calls Sanity from the browser (today it does not).

## 3. Search engines
- Google Search Console: add the domain property, verify (DNS TXT, or the tag
  via `GOOGLE_SITE_VERIFICATION`), Sitemaps > submit `sitemap.xml`.
- Bing Webmaster Tools: import from Search Console, or add the site and submit
  `https://<domain>/sitemap.xml`. (Bing also feeds DuckDuckGo and Yahoo.)
- Check: `/robots.txt`, `/sitemap.xml`, view-source canonical on `/`.

## 4. After launch
- Replace the Unsplash homepage photos (`lib/images.ts`).
- Swap `app/opengraph-image.tsx` for a card with the real logo artwork.
- Optionally create a Google Business Profile / link the Instagram bio.
