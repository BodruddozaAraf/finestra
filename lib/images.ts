/**
 * PLACEHOLDER IMAGERY for the homepage. Swap point for real Finestra photography.
 *
 * Product photographs no longer live here: the shop uploads them with each
 * product in the Studio, and they arrive on the product itself (see lib/sanity.ts).
 * What remains is the homepage's hero and editorial frames. Nothing here is
 * generated; these are openly licensed photographs hosted on Unsplash's CDN,
 * standing in for shots Finestra has not taken yet.
 */

const CDN = "https://images.unsplash.com/";

function shot(slug: string, w = 1100) {
  return `${CDN}${slug}?auto=format&fit=crop&w=${w}&q=72`;
}

export const HERO_PORTRAIT = {
  src: "/shoptheshelf.JPG",
  alt: "Two hands against a black shirt, one turning a silver eagle signet ring, a steel digital watch on the wrist.",
};

export const EDITORIAL = {
  classic: {
    src: "/everydayhand.JPG",
    alt: "A flat lay on teal velvet: a woven leather wallet, a chain necklace, a curb-chain bracelet, a steel watch and a tiger-eye ring.",
  },
  character: {
    src: "/characterhand.PNG",
    alt: "Mesh and patterned steel bracelets piled in warm light around a Finestra card.",
  },
  bench: {
    src: shot("photo-1578632307646-44afb788f005", 900),
    alt: "Three silver rings laid out in bands of light on a concrete surface.",
  },
};
