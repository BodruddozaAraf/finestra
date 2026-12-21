/**
 * The shop's inbox. Swap point for the real handles.
 *
 * The site does not take orders. It shows the range and hands the customer to
 * the shop, so these three links are the only exit the site has, and every
 * place that offers them reads this file rather than writing its own URL.
 *
 * Order matters and is deliberate: Instagram leads because that is where the
 * audience already is, WhatsApp follows, Facebook last.
 */

import {
  FacebookLogo,
  InstagramLogo,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { SITE_URL } from "@/lib/site";

export type Channel = {
  id: "instagram" | "whatsapp" | "facebook";
  /** The channel, as a customer would name it. */
  name: string;
  /** The account, where there is one to show. */
  handle: string;
  href: string;
};

/** The shop's WhatsApp number, as wa.me wants it: country code, no local 0. */
const WHATSAPP_NUMBER = "8801871984222";

/**
 * A wa.me link, optionally with a message already typed in the chat box. The
 * customer still presses send, so nothing goes out without them.
 */
export function whatsappHref(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * The shop's own wording for a question about one piece, supplied by the
 * client: "Can I know more about this product: [Product Name]?" Given the
 * product's id, its page link follows on a line of its own, so the shop can
 * open the exact piece and the chat app can find the link to preview.
 */
export function productEnquiry(name: string, id?: string) {
  const question = `Can I know more about this product: ${name.trim()}?`;
  return id ? `${question}\n${SITE_URL}/products/${id}` : question;
}

/**
 * A Messenger link to the shop's page with a message attached. `text` is in
 * Meta's m.me documentation, but Meta does not promise it lands in the message
 * box on every device, so the product page copies the enquiry as well.
 */
export function messengerHref(message: string) {
  return `https://m.me/FinestraBangladesh?text=${encodeURIComponent(message)}`;
}

/**
 * Instagram's DM link. Instagram takes no pre-typed text the way wa.me does,
 * so the product page copies the enquiry to the clipboard before opening it.
 * ig.me/m/<handle> is Meta's documented link that opens the conversation with
 * an account directly. Meta documents it for the phone apps only; in a desktop
 * browser it redirects to instagram.com, which asks for a login first.
 */
export const INSTAGRAM_DM = "https://ig.me/m/finestrabangladesh";

export const CHANNELS: Channel[] = [
  {
    id: "instagram",
    name: "Instagram",
    handle: "finestrabangladesh",
    href: "https://www.instagram.com/finestrabangladesh",
  },
  {
    // wa.me takes the number with the country code and without the local
    // leading 0: 01871984222 becomes 8801871984222. Built from WHATSAPP_NUMBER
    // below, so the number is written once.
    id: "whatsapp",
    name: "WhatsApp",
    handle: "+880 1871 984222",
    href: whatsappHref(),
  },
  {
    id: "facebook",
    name: "Facebook",
    handle: "Finestra Bangladesh",
    href: "https://www.facebook.com/FinestraBangladesh",
  },
];

/**
 * The shop's mailboxes, one per purpose. The owner's personal address is
 * deliberately not here: it never appears on the site.
 */
export const EMAILS = {
  /** General questions. */
  info: "info@finestrabd.com",
  /** Customers with an order: delivery, returns, refunds, damaged items. */
  support: "support@finestrabd.com",
  /** Privacy requests and legal or official notices. */
  legal: "legal@finestrabd.com",
} as const;

/** The painted mark for each channel. */
export const CHANNEL_MARKS = {
  instagram: InstagramLogo,
  whatsapp: WhatsappLogo,
  facebook: FacebookLogo,
};

/** Every contact link leaves the site, so it opens beside it, not over it. */
export const OUTBOUND = { target: "_blank", rel: "noopener noreferrer" } as const;
