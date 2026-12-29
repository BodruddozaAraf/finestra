/**
 * What delivery costs and how long it takes, defined once. The Delivery &
 * Returns page and the box on every product page both read from here, so a
 * price is only ever changed in this file.
 *
 * Every fact here and on the Delivery & Returns page came from the client in
 * writing (Messenger, 19 December 2026). Questions they have not answered yet
 * (delivery time to the Dhaka suburbs, how refunds are paid, whether the
 * at-the-door rule also covers exchanges) are left off rather than guessed.
 * Add them when the client confirms them.
 */

/** Delivery charge by zone, in taka. */
export const DELIVERY_CHARGES = [
  { zone: "Inside Dhaka", fee: "70" },
  { zone: "Dhaka suburbs", fee: "105" },
  { zone: "Outside Dhaka", fee: "130" },
];

/** Delivery time by zone. The suburbs are missing because theirs is not confirmed. */
export const DELIVERY_TIMES = [
  { zone: "Inside Dhaka", time: "usually 1 to 3 days" },
  { zone: "Outside Dhaka", time: "within a week" },
];
