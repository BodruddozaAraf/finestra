/**
 * Finestra's story, for the About page (/about).
 *
 * What is TRUE, and where it comes from:
 * - Founded 31 October 2018 as a clothing brand; moved to men's accessories
 *   in 2020; anime accessories added in 2026; belts and everyday
 *   essentials named as the next direction. (Finestra Brand Guideline.pdf,
 *   as recorded in PRODUCT.md.)
 * - Sells through Instagram (@finestrabangladesh) and Facebook, ordering by
 *   direct message, delivering across Bangladesh. Rings, bracelets, pendants,
 *   key rings; fandom lines including Naruto, Jujutsu Kaisen,
 *   Attack on Titan, and Death Note. (The shop's Instagram.)
 * - finestrabd.com went live in December 2026.
 * - Tagline "Eat your veggies and style up"; statement "Visualize. Stylize.
 *   Execute."; values individuality, creativity, quality, accessibility,
 *   evolution. (Brand guideline.)
 * - Wallets were taken off the shelf in December 2026 and appear only as
 *   coming soon, in the "Next" stop (client, 18 December 2026).
 */

import { withoutPlaceholdersInProduction } from "./placeholder";

export type Milestone = {
  /** The marker on the route: a year, a month and year, or "Next". */
  when: string;
  title: string;
  body: string;
  /** A small ink tag beside the title, e.g. "Wallets coming soon". */
  soon?: string;
  /** The stop the visitor is standing at: drawn as a yellow panel. */
  current?: boolean;
  /** Invented or undated; never shown in production. */
  placeholder?: boolean;
};

const MILESTONES: Milestone[] = [
  {
    when: "2018",
    title: "Opened as a clothing label",
    body: "Finestra started on 31 October 2018 as a clothing brand, with the ambition of building a fashion identity of its own.",
  },
  {
    when: "2020",
    title: "Moved to men's accessories",
    body: "The range narrowed from clothing to rings, bracelets, and pendants, and the brand found the thing it was best at.",
  },
  {
    when: "2026",
    title: "The character line",
    body: "Anime pieces joined the shelf: Naruto, Jujutsu Kaisen, Attack on Titan, Death Note, and more, made to sit on the same wrist as the classics.",
  },
  {
    when: "Dec 2026",
    title: "finestrabd.com opens",
    body: "The whole shelf got a home of its own. Browse it here, then order the way you always have: in a message.",
    current: true,
  },
  {
    when: "Next",
    title: "Wallets, belts and everyday essentials",
    soon: "Wallets coming soon",
    body: "Wallets are next on the shelf, then belts, on the way to a fuller men's lifestyle range, with fan collections continuing alongside it.",
  },
];

/** The stops that may be shown in this build, in order. */
export const milestones = withoutPlaceholdersInProduction(MILESTONES);

/** What the shop makes, as a customer would name it. */
export const RANGE = ["Rings", "Bracelets", "Pendants", "Key rings"];

/** Fandom lines the shop has carried. Not exhaustive; "and more" follows. */
export const FANDOMS = [
  "Naruto",
  "Jujutsu Kaisen",
  "Attack on Titan",
  "Death Note",
];

/** The brand's five values, from the guideline, each with one line of ours. */
export const VALUES = [
  {
    name: "Individuality",
    line: "Pieces for building a look of your own, not a uniform.",
  },
  {
    name: "Creativity",
    line: "Classic menswear and the stories you love, on one shelf.",
  },
  {
    name: "Quality",
    line: "Made to be worn every day, not kept for the photo.",
  },
  {
    name: "Accessibility",
    line: "Ordering kept simple: find a piece, send a message, it comes to you.",
  },
  {
    name: "Evolution",
    line: "From clothing to accessories to characters, and still moving.",
  },
];
