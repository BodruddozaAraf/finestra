/**
 * What customers have said, for the homepage's review section.
 *
 * NOTHING IN HERE IS REAL YET. The client is sending the material; until then
 * every entry is a placeholder (`placeholder: true`). Placeholders render in
 * development only, with a PLACEHOLDER tag; in production they are dropped,
 * and with no real entries the section renders nothing at all. See
 * lib/placeholder.ts.
 *
 * ---- Adding the real Instagram screenshots ("Finestra Fam" highlight) ----
 * 1. Crop each screenshot to the chat itself (no status bar or keyboard if it
 *    can be helped) and blur or cover the customer's handle and photo unless
 *    they have agreed to be shown.
 * 2. Export as .webp (or .jpg) at 720 × 1280, portrait 9:16. Other portrait
 *    sizes work; give their real pixel size below so nothing shifts on load.
 *    Keep each file under ~150 KB: most visitors are on mobile data.
 * 3. Save them in public/reviews/ as fam-01.webp, fam-02.webp, … in the order
 *    they should run.
 * 4. Add one entry per file to SCREENSHOTS below, for example
 *      { src: "/reviews/fam-01.webp", width: 720, height: 1280,
 *        alt: "Instagram chat: a customer says the Naruto pendant arrived and fits well." },
 *    The alt text is what a screen reader hears, so write what the message
 *    says, not "screenshot".
 * 5. Delete the placeholder entries and public/reviews/placeholder-*.svg.
 */

import { withoutPlaceholdersInProduction } from "./placeholder";

export type ReviewScreenshot = {
  /** Path under /public, e.g. "/reviews/fam-01.webp". */
  src: string;
  /** What the message says, for screen readers. */
  alt: string;
  /** The file's real pixel size, portrait (about 9:16). */
  width: number;
  height: number;
  /** Invented stand-in; never shown in production. */
  placeholder?: boolean;
};

const SCREENSHOTS: ReviewScreenshot[] = Array.from({ length: 6 }, (_, i) => ({
  src: `/reviews/placeholder-${i + 1}.svg`,
  alt: `Placeholder chat screenshot ${i + 1}, standing in for a real customer message.`,
  width: 360,
  height: 640,
  placeholder: true,
}));

/** The screenshots that may be shown in this build. */
export const reviewScreenshots = withoutPlaceholdersInProduction(SCREENSHOTS);
