/**
 * TEMPORARY. The three colour studies at /options. Deleted, with app/options
 * and the rest of components/options, once the owner picks one.
 */

export type Opt = 1 | 2 | 3;

export const OPTIONS: {
  n: Opt;
  name: string;
  short: string;
  idea: string;
}[] = [
  {
    n: 1,
    name: "Tin on the Board",
    short: "Tin panels",
    idea: "The page stays a black board. Everything you are meant to look at closely, each product, each review, the reading copy, is mounted on a white tin panel; yellow paints the headlines, keylines and buttons.",
  },
  {
    n: 2,
    name: "Painted Hoarding",
    short: "Three-band rhythm",
    idea: "Sections run as full-width painted bands, black, white and yellow, joined at chevron seams like a hoarding. Products and reviews get the white bands, yellow carries the brand and the buttons, black carries the mood.",
  },
  {
    n: 3,
    name: "White Signwriter",
    short: "White lettering, yellow accents",
    idea: "The board stays black and the paint turns white: headlines, keylines, chevrons and dots. Yellow pulls back to one mark per screen: the logo, the prices and the order buttons.",
  },
];
