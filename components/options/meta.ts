/**
 * TEMPORARY. The eight 60/20/10 studies at /options. Deleted with app/options
 * and the rest of components/options once one is chosen.
 *
 * Three colours only: white is the ground (60), yellow (20), black (10).
 * Photographs keep their own colours and are outside the count.
 */
export type OptionNumber = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8";

export const OPTIONS: {
  n: OptionNumber;
  name: string;
  idea: string;
}[] = [
  {
    n: "1",
    name: "Window",
    idea: "Finestra is Italian for window, so every page is one: square panes held in a black frame. Each pane at the top holds a product, and yellow shutters swing open on arrival. Clean, and the closest to a conventional shop.",
  },
  {
    n: "2",
    name: "Price Tag",
    idea: "The shop counter. Round corners, friendly lettering, and a yellow swing tag on every piece with its price. Products run in rows by category. The friendliest, and the easiest to shop by price.",
  },
  {
    n: "3",
    name: "Manga Page",
    idea: "A page of manga: white paper, black ink, slanted panels, tall condensed lettering, a full yellow spread for the anime pieces. The loudest.",
  },
  {
    n: "4",
    name: "Matchbox",
    idea: "A ring lives in a small box, so every piece here does too: a tray with the photo in it and a printed sleeve with a thumb notch. The big one at the top slides open, and each press opens the next. Anime pieces get black sleeves, on the same shelf as the classics.",
  },
  {
    n: "5",
    name: "Loadout",
    idea: "The equip screen of a game, for a real outfit. Four slots, finger, wrist, neck and keys. The visitor fills them from the shop's own pieces, sees the total, and sends the whole set to the shop on WhatsApp in one message.",
  },
  {
    n: "6",
    name: "The Index",
    idea: "The whole range as one list of names and prices. One yellow plate stays in view and shows whichever piece you are on, by pointing on a computer or by scrolling on a phone. The calmest and quickest to look through.",
  },
  {
    n: "7",
    name: "The Message",
    idea: "Ordering at Finestra is one message, so the page shows that message being written. Pick a piece and it appears in the chat with the shop's own wording, ready to send.",
  },
  {
    n: "8",
    name: "Current Site",
    idea: "The site that is live today, with the same lettering, zigzag edges, black frames and moving shelf. The photo now fills the whole opening section, and the rest of the page is white. Yellow stays for the sign at the top, the buttons and the prices, and black is for lettering, frames and the footer.",
  },
];

/** The piece the product pages open on: it has options, and several photos. */
export const SAMPLE_PRODUCT = "naruto-ring";
