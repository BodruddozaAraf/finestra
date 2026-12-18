/**
 * Placeholder content is shown while the site is being built, and on the
 * client-preview site, and never on the live site.
 *
 * Where the client has not supplied something yet (review screenshots, the
 * dates of the shop's early milestones), the code carries clearly invented
 * stand-ins marked `placeholder: true`. They render under `next dev` and in
 * preview builds (any branch but main; see next.config.ts) with a visible
 * PLACEHOLDER tag so the layout can be judged, and are dropped from the
 * production build of main, so nothing invented reaches a customer. Swapping in the
 * real content needs no change here.
 */
export const SHOW_PLACEHOLDERS =
  process.env.NODE_ENV !== "production" ||
  process.env.FINESTRA_PLACEHOLDERS === "1";

/** Keeps real entries always, and placeholders only outside production. */
export function withoutPlaceholdersInProduction<T extends { placeholder?: boolean }>(
  items: T[],
): T[] {
  return SHOW_PLACEHOLDERS ? items : items.filter((item) => !item.placeholder);
}
