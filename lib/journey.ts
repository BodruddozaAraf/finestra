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
 *
 * Everything marked `placeholder: true` is INVENTED to fill out the timeline
 * and must be confirmed or replaced by the client. Placeholders show in
 * development with a PLACEHOLDER tag and are dropped from production builds
 * (lib/placeholder.ts), so the live page only ever tells the true stops.
 *
 * TODO, ask the client:
 * 1. When did the Instagram shop (@finestrabangladesh) open, and when did
 *    ordering by DM start? Was it there from 2018, as a clothing shop?
 * 2. A line or two in the founder's own words about why he started it would
 *    make the hero. (Who he is, and the team, are in lib/team.ts.)
 * 3. When did delivery go nationwide (beyond Dhaka), if it was ever not?
 * 4. When did key rings join the range? (No wallets on the site: the
 *    client had them taken off in December 2026.)
 * 5. When did the first anime piece go on sale, and which series was it?
 * 6. Any other moments worth a stop: a first sell-out, a collaboration, a
 *    pop-up or market stall, a follower milestone they will stand behind.
 * 7. Is it all right to say "cash on delivery" on the site? PRODUCT.md
 *    currently rules out naming a payment method, so this page doesn't.
 * 8. A real photograph for the page (the team, the packing table, the first
 *    stock) would replace a lot of words.
 */

import { withoutPlaceholdersInProduction } from "./placeholder";

export type Milestone = {
  /** The marker on the route: a year, a month and year, or "Next". */
  when: string;
  title: string;
  body: string;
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
    when: "2019",
    title: "The shop moves into the inbox",
    body: "Instagram became the shop window as @finestrabangladesh, and ordering became a conversation: pick a piece, send a message, settle the details in the DM.",
    placeholder: true,
  },
  {
    when: "2020",
    title: "Moved to men's accessories",
    body: "The range narrowed from clothing to rings, bracelets, and pendants, and the brand found the thing it was best at.",
  },
  {
    when: "2022",
    title: "Delivering across Bangladesh",
    body: "Orders started going out well beyond Dhaka, so a customer anywhere in the country could wear what they saw in the feed.",
    placeholder: true,
  },
  {
    when: "2024",
    title: "Key rings join",
    body: "Everyday carry came onto the shelf beside the jewellery, starting with key rings.",
    placeholder: true,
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
    title: "Belts and everyday essentials",
    body: "The plan is a fuller men's lifestyle range, with fan collections continuing alongside it.",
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
