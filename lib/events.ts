/**
 * Where Finestra has been in person: the stalls it has run and the events it
 * has backed. Shown in full on /about (#in-person), with a slideshow of the
 * stalls on the homepage.
 *
 * Source: the client's "Stall and Sponsorships" Drive folder, files named by
 * the client in December 2026. Event names, hosts and roles are as printed on
 * each poster or stall banner; a year appears only where the poster gives one.
 *
 * Most stalls were shared with Nefarious, a watch brand, as a partnership: two
 * brands setting out their pieces on one table.
 *
 * public/events/stalls/ holds the client's photos whole, uncropped (client,
 * 19 December 2026: the crops cut off the Nefarious side of shared tables).
 * On bracu-winter-fest.webp one other maker's box-lid wordmark is painted out. public/events/posters/ holds the posters whole, as the hosts made them.
 */

export type Stall = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Short name, lettered large. */
  code: string;
  place: string;
  note: string;
};

export const STALLS: Stall[] = [
  {
    src: "/events/stalls/nsu.webp",
    width: 1600,
    height: 1303,
    alt: "A shared stall: a yellow Finestra table banner reading Since 2018, boxes of jewellery and framed car prints on top, a tall Finestra banner on the right and a Nefarious banner on the left.",
    code: "NSU",
    place: "North South University",
    note: "Shared with Nefarious",
  },
  {
    src: "/events/stalls/bracu-winter-fest.webp",
    width: 1600,
    height: 1198,
    alt: "Finestra's stall at Winter Fest: rings, bracelets and framed prints on a blue-draped table, with a tall yellow Finestra banner beside it.",
    code: "BRACU",
    place: "BRAC University",
    note: "Winter Fest, stall 11",
  },
  {
    src: "/events/stalls/bracu.webp",
    width: 1600,
    height: 1114,
    alt: "Stall 10: glass cases of rings and watches on a blue-draped table, between a tall Finestra banner reading Visualize Stylize Execute and a Nefarious banner.",
    code: "BRACU",
    place: "BRAC University",
    note: "Stall 10, shared with Nefarious",
  },
  {
    src: "/events/stalls/iub.webp",
    width: 1600,
    height: 1200,
    alt: "A white booth with cases of watches and rings on a black table, Nefarious banners inside and a Finestra banner at the front.",
    code: "IUB",
    place: "Independent University, Bangladesh",
    note: "Shared with Nefarious",
  },
  {
    src: "/events/stalls/aiba.webp",
    width: 1080,
    height: 810,
    alt: "An outdoor stall under a tree, its table draped in a green Army IBA Savar cloth, with glass-lidded jewellery boxes between a Nefarious banner and a tall Finestra banner.",
    code: "AIBA",
    place: "Army IBA, Savar",
    note: "Shared with Nefarious",
  },
  {
    src: "/events/stalls/ncc-club.webp",
    width: 1600,
    height: 1280,
    alt: "A dark stall lit by ring lights, under a round Finestra and Nefarious sign, with key rings, rings and watches behind a Finestra | Nefarious table banner.",
    code: "NCC",
    place: "NCC Club",
    note: "After dark, shared with Nefarious",
  },
];

export type Sponsorship = {
  event: string;
  host: string;
  role: string;
  /** Only where the poster prints one. */
  when?: string;
  poster: { src: string; width: number; height: number };
};

const poster = (name: string, width = 1080, height = 1080) => ({
  src: `/events/posters/${name}.webp`,
  width,
  height,
});

/** Largest part played first. */
export const SPONSORSHIPS: Sponsorship[] = [
  { event: "Hult Prize OnCampus", host: "Hult Prize at Army IBA", role: "Title sponsor", poster: poster("hult-prize", 1080, 1083) },
  { event: "CaseCraft", host: "Army IBA Research & Development Club", role: "Co-sponsor", poster: poster("casecraft") },
  { event: "AAC Spring Carnival", host: "Aperture & Canvas", role: "Co-sponsor", when: "2021", poster: poster("aperture-and-canvas", 1080, 764) },
  { event: "The Binary Hunt", host: "Army IBA BIT Club", role: "Official gift partner", when: "22 September", poster: poster("binary-hunt", 1080, 1350) },
  { event: "Research Ideation 2.0", host: "Army IBA Research & Development Club", role: "Gift partner", poster: poster("research-ideation-2", 1080, 1350) },
  { event: "Inflow 2.0", host: "BUP Finance Society", role: "Accessories partner", when: "2024", poster: poster("inflow") },
  { event: "BizzQ", host: "Army IBA Marketing & Innovation Club", role: "Accessories partner", poster: poster("bizzq") },
  { event: "Research Ideation", host: "Army IBA Research & Development Club", role: "Accessories partner", poster: poster("research-ideation") },
  { event: "Futsal Fiesta", host: "Army IBA Sports Club", role: "Event partner", poster: poster("futsal-fiesta") },
  { event: "Short Pitch Cricket Tournament, Season 2", host: "Army IBA Sports Club", role: "Event partner", poster: poster("short-pitch-cricket") },
];

/** Every host, once, for the running strip. */
export const HOSTS = [
  "North South University",
  "BRAC University",
  "Independent University, Bangladesh",
  "Army IBA, Savar",
  "NCC Club",
  ...SPONSORSHIPS.map((s) => s.host),
].filter((h, i, all) => all.indexOf(h) === i);

/** What an organiser's WhatsApp message starts as. */
/**
 * Stalls run in all, as the client counts them (December 2026). More than the
 * photographs in STALLS, which are only the ones with a picture to show.
 */
export const STALLS_RUN = 9;

export const EVENT_ENQUIRY =
  "Hi Finestra, I'd like to talk about a stall or sponsorship for our event.";
