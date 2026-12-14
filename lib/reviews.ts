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
 *
 * ---- Adding Facebook recommendations ----
 * Copy the recommendation text exactly as the customer wrote it (trim only),
 * with their first name and, if known, the date (YYYY-MM-DD). Ask the client
 * before using a full name. Then delete the placeholder entries.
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

export type Recommendation = {
  /** The customer's words, as written. */
  quote: string;
  /** First name only, unless the client says otherwise. */
  name: string;
  source: "facebook";
  /** ISO date, YYYY-MM-DD, when known. */
  date?: string;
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

const RECOMMENDATIONS: Recommendation[] = [
  {
    quote:
      "Placeholder recommendation. The real one goes here, word for word, as the customer wrote it on Facebook.",
    name: "Placeholder",
    source: "facebook",
    date: "2026-11-02",
    placeholder: true,
  },
  {
    quote:
      "Placeholder recommendation. A second customer's words about the piece they ordered and how it arrived.",
    name: "Placeholder",
    source: "facebook",
    placeholder: true,
  },
  {
    quote:
      "Placeholder recommendation. A third, shorter one, to check the plates still line up.",
    name: "Placeholder",
    source: "facebook",
    date: "2026-09-18",
    placeholder: true,
  },
];

/** The screenshots that may be shown in this build. */
export const reviewScreenshots = withoutPlaceholdersInProduction(SCREENSHOTS);

/** The recommendations that may be shown in this build. */
export const recommendations = withoutPlaceholdersInProduction(RECOMMENDATIONS);
