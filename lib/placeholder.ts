/**
 * Placeholder content is shown while the site is being built and never on
 * the live site.
 *
 * Where the client has not supplied something yet (review screenshots, the
 * dates of the shop's early milestones), the code carries clearly invented
 * stand-ins marked `placeholder: true`. They render under `next dev` with a
 * visible PLACEHOLDER tag so the layout can be judged, and are dropped from
 * a production build, so nothing invented reaches a customer. Swapping in the
 * real content needs no change here.
 */
export const SHOW_PLACEHOLDERS = process.env.NODE_ENV !== "production";

/** Keeps real entries always, and placeholders only outside production. */
export function withoutPlaceholdersInProduction<T extends { placeholder?: boolean }>(
  items: T[],
): T[] {
  return SHOW_PLACEHOLDERS ? items : items.filter((item) => !item.placeholder);
}
