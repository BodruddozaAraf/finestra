/**
 * Spin & Win: the wheel's segments, its odds, and the arithmetic that makes the
 * wheel land where the draw says.
 *
 * The outcome is drawn first, with weighted randomness, and the wheel is then
 * turned to land inside that segment. The animation never decides anything, so
 * what the customer sees stopping under the pointer is always what they won.
 *
 * This file imports nothing, so scripts/spin-odds.mjs can run it under plain
 * Node to check the odds.
 *
 * The lock is soft. One spin per device is kept in localStorage, which a
 * customer can clear (or dodge in a private window) to spin again, and the
 * codes are made in the browser, so anyone who reads this file could invent
 * one. The shop must check every code by hand when it is claimed in a DM:
 * honour each code once, and only one that arrived from a customer who spun.
 */

export type Segment = {
  id: string;
  /** The wheel lettering, one entry per line. Kept short: Bungee is wide. */
  lines: string[];
  /** How the result reads in a sentence, e.g. "5% off". Absent for a loss. */
  prize?: string;
  /** The code's prefix, e.g. FIN5 for FIN5-AB12. Absent for a loss. */
  codePrefix?: string;
  /**
   * Relative chance. They need not add to 100, but these do, so each weight
   * reads as a percentage.
   */
  weight: number;
};

const LOSE_SEGMENTS = 6;
/** 100 less the two prizes (1.2 + 0.3), shared evenly by the six losses. */
const LOSE_WEIGHT = (100 - 1.2 - 0.3) / LOSE_SEGMENTS;

const lose = (id: string): Segment => ({
  id,
  lines: ["Better luck", "next time"],
  weight: LOSE_WEIGHT,
});

/**
 * Clockwise from the top, the order they are painted.
 *
 * Odds: 5% off 1.2%, 10% off 0.3%, no prize 98.5%. A prize is drawn about once
 * in 67 spins. To change the odds, change the weights; the wheel and the
 * script follow.
 */
export const SEGMENTS: Segment[] = [
  { id: "off5", lines: ["5% off"], prize: "5% off", codePrefix: "FIN5", weight: 1.2 },
  lose("lose1"),
  lose("lose2"),
  { id: "off10", lines: ["10% off"], prize: "10% off", codePrefix: "FIN10", weight: 0.3 },
  lose("lose3"),
  lose("lose4"),
  lose("lose5"),
  lose("lose6"),
];

/** The small print under the wheel. */
export const SPIN_TERMS =
  "One spin per device. Discounts are applied when you order through WhatsApp or Instagram DM.";

/**
 * The odds, stated under the wheel. The slices are painted equal but are not
 * equally likely, so the real chances are printed beside them. Worked out
 * from the weights, so changing a weight changes the line.
 */
export function oddsLine(segments: Segment[] = SEGMENTS): string {
  const total = segments.reduce((sum, s) => sum + s.weight, 0);
  const pct = (w: number) => `${Number(((w / total) * 100).toFixed(2))}%`;
  const prizes = segments.filter((s) => s.prize);
  const win = prizes.reduce((sum, s) => sum + s.weight, 0);
  const each = prizes.map((s) => `${s.prize} ${pct(s.weight)}`).join(", ");
  return `Odds of winning: about 1 in ${Math.round(total / win)} spins (${each}). Slices are not equally likely.`;
}

/** Where the result is kept. Bump the version to give every device a new spin. */
export const SPIN_STORAGE_KEY = "finestra:spin:v1";

export type SpinRecord = {
  segmentId: string;
  /** Present for a win. */
  code?: string;
  /** When the spin happened, ms since the epoch. */
  at: number;
};

/** A number in [0, 1). Injected so the draw can be tested without Math.random. */
export type Random = () => number;

/** Draw a segment index by weight. Pure: the same random number, the same draw. */
export function pickSegment(segments: Segment[], random: Random): number {
  const total = segments.reduce((sum, s) => sum + s.weight, 0);
  let r = random() * total;
  for (let i = 0; i < segments.length; i++) {
    r -= segments[i].weight;
    if (r < 0) return i;
  }
  // Only reachable through floating-point rounding at the very top.
  return segments.length - 1;
}

const mod = (n: number, m: number) => ((n % m) + m) % m;

/**
 * The rotation, in degrees clockwise, that brings segment `index` under a
 * pointer at the top after at least `turns` full turns from `from`.
 *
 * Segment i spans [i·w, (i+1)·w) clockwise from the top of the unturned wheel.
 * Turned by R, the point under the pointer is the wheel's angle −R, so to land
 * at angle a inside the segment the wheel must end at R ≡ −a (mod 360). The
 * landing point is a random spot in the middle 70% of the segment, never on an
 * edge where the pointer could look like it sits on the neighbour.
 */
export function landingRotation(
  index: number,
  count: number,
  random: Random,
  from = 0,
  turns = 5,
): number {
  const width = 360 / count;
  const a = index * width + width * (0.15 + random() * 0.7);
  return from + turns * 360 + mod(-a - from, 360);
}

/** The segment under the pointer for a given rotation. The inverse of the above. */
export function segmentAt(rotation: number, count: number): number {
  return Math.floor(mod(-rotation, 360) / (360 / count));
}

/** No 0/O or 1/I, so a code read out in a DM cannot be misread. */
const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/** e.g. FIN5-AB12. */
export function makeCode(prefix: string, random: Random): string {
  let tail = "";
  for (let i = 0; i < 4; i++) {
    tail += CODE_ALPHABET[Math.floor(random() * CODE_ALPHABET.length)];
  }
  return `${prefix}-${tail}`;
}

/** The previous spin on this device, if there is a readable one. */
export function readSpin(): SpinRecord | null {
  try {
    const raw = localStorage.getItem(SPIN_STORAGE_KEY);
    if (!raw) return null;
    const rec = JSON.parse(raw) as SpinRecord;
    return SEGMENTS.some((s) => s.id === rec.segmentId) ? rec : null;
  } catch {
    return null;
  }
}

export function writeSpin(rec: SpinRecord) {
  try {
    localStorage.setItem(SPIN_STORAGE_KEY, JSON.stringify(rec));
  } catch {
    // Storage refused (private mode, full): the spin still shows, it just
    // is not remembered.
  }
}

/** The message a winner sends to claim. */
export function claimMessage(prize: string, code: string) {
  return `Hi! I won ${prize} on the Finestra Spin & Win. My code is ${code}.`;
}
