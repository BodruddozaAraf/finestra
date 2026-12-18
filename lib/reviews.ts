/**
 * What customers have said, for the homepage's review section: screenshots
 * from the shop's Instagram ("Finestra Fam" highlight), sent by the client in
 * December 2026.
 *
 * ---- Adding more screenshots ----
 * 1. Export as .webp at 720 px wide, portrait. Keep each file under ~150 KB:
 *    most visitors are on mobile data.
 * 2. Save it in public/reviews/ as the next fam-NN.webp.
 * 3. Add an entry below with its real pixel size, so nothing shifts on load.
 *    The alt text is what a screen reader hears, so write what the message
 *    says, not "screenshot".
 */

import { withoutPlaceholdersInProduction } from "./placeholder";

export type ReviewScreenshot = {
  /** Path under /public, e.g. "/reviews/fam-01.webp". */
  src: string;
  /** What the message says, for screen readers. */
  alt: string;
  /** The file's real pixel size, portrait. */
  width: number;
  height: number;
  /** Invented stand-in; never shown in production. */
  placeholder?: boolean;
};

const shot = (n: number, height: number, alt: string): ReviewScreenshot => ({
  src: `/reviews/fam-${String(n).padStart(2, "0")}.webp`,
  width: 720,
  height,
  alt,
});

const SCREENSHOTS: ReviewScreenshot[] = [
  shot(1, 1301, "Instagram story: two rings on a Finestra bag, captioned “Thanks for the rings @finestrabangladesh”."),
  shot(2, 1288, "Instagram story: an Attack on Titan Survey Corps pendant and chain ring on a Finestra bag, tagging @finestrabangladesh."),
  shot(3, 1262, "Instagram story: Stefan’s ring from The Vampire Diaries on a customer’s hand, captioned “got Stefan’s ring from The Vampire Diaries”."),
  shot(4, 1245, "Instagram message: a photo of a beaded bracelet on a wrist, and “Thanks to you and your team and Finestra Bangladesh for this cool bracelet”."),
  shot(5, 1258, "Instagram message: a photo of the Attack on Titan pendant with its thank-you card, and “Love it”."),
  shot(6, 1237, "Instagram message: a photo of a black stone signet ring in its box, and, in Bangla, thanks for how beautiful it is and for the fast delivery."),
  shot(7, 1235, "Instagram message: a photo of a red Sharingan ring, and “Unique looking”."),
  shot(8, 1242, "Instagram message: “Received the product. Ngl it’s good”, a photo of a carved band ring on a finger, and praise for the packaging."),
  shot(9, 1426, "Instagram message: two photos of a carved band ring being worn, and “Got the ring! Looks pretty good!”"),
  shot(10, 1248, "Instagram message: a photo of a carved band ring on a hand, then “thank youuu”, “got the parcel” and “and ring was awesome, loveeee it!!!”"),
  shot(11, 1242, "Instagram message: “Got the ring, loved it so much. Searched for it everywhere but only you guys had it. Thanks. And yeah this time it’s a perfect fit.”"),
  shot(12, 1256, "Instagram message: a photo of Stefan’s Vampire Diaries ring being worn, and “Perfect fit”."),
  shot(13, 1236, "Instagram message: a photo of the blue Vampire Diaries ring on a hand, and “now its perfect. Thank u”."),
  shot(14, 1276, "Instagram story: a black bead bracelet on a wrist, captioned “This bracelet is perfect for every outfit. And the products are too good. Moreover, the price is reasonable.”"),
  shot(15, 1280, "Instagram story: a moody red-lit photo tagging @finestrabd, captioned “Upgrades”."),
  shot(16, 1385, "Instagram story: two black rings on Finestra’s thank-you card and packaging, tagging @finestrabd."),
  shot(17, 1313, "Instagram story: a silver band and a black band on a Finestra envelope, captioned “Thank you @finestrabangladesh!”"),
  shot(18, 1254, "Instagram story: a Naruto Pain keyring and a bracelet with Finestra cards and bag, captioned “@finestrabangladesh Loved It!”"),
  shot(19, 1267, "Instagram message: a photo of a mesh bracelet in Finestra packaging, and “Thanks bhaiya, got the parcel last night and quality is good”, with the shop’s reply."),
  shot(20, 1265, "Instagram message: photos of a chain spinner ring and a signet ring, and “Thank you for authentic and good product, satisfied”."),
  shot(21, 1260, "Instagram message: two photos of signet rings being worn, and “Amazing quality, loved it”."),
  shot(22, 1265, "Instagram message: photos of a black stone ring worn and on a Finestra bag, “Thanks sir it a lovely product”, and the shop’s reply."),
];

/** The screenshots that may be shown in this build. */
export const reviewScreenshots = withoutPlaceholdersInProduction(SCREENSHOTS);
