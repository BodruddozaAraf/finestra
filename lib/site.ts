/**
 * The site's own address, in one place.
 *
 * Set NEXT_PUBLIC_SITE_URL on Vercel to the real domain (for example
 * https://finestrabd.com). The sitemap, robots file, canonical links, and share
 * previews all build their absolute URLs from it. Until it is set they fall
 * back to the client's Vercel address, which is not a place to launch from.
 */

const FALLBACK = "https://finestra-tan.vercel.app";

function normalise(raw: string | undefined): string {
  const value = raw?.trim();
  if (!value) return FALLBACK;
  const withScheme = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  return withScheme.replace(/\/+$/, "");
}

export const SITE_URL = normalise(process.env.NEXT_PUBLIC_SITE_URL);

export const SITE_NAME = "Finestra";

export const SITE_DESCRIPTION =
  "Rings, bracelets, pendants, and anime pieces from Finestra Bangladesh. Eat your veggies and style up.";
