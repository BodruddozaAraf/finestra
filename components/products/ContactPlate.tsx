"use client";

import { LozengeLink } from "@/components/ui/Lozenge";
import { copyWithToast } from "@/components/ui/Toast";
import {
  CHANNEL_MARKS,
  INSTAGRAM_DM,
  OUTBOUND,
  PRIMARY,
  SECONDARY,
  productEnquiry,
  whatsappHref,
} from "@/lib/contact";

/**
 * The handoff, defined once.
 *
 * The site's job ends here: it has shown the product, and the order is placed in
 * the shop's inbox. Instagram and WhatsApp sit side by side as equal lozenges,
 * Instagram first because that is where this audience already is; Facebook
 * follows as a marked link, in the grammar the footer already uses.
 *
 * The copy claims nothing the brand has not supplied: no reply time, no
 * delivery time, no delivery charge, no payment method.
 *
 * Given a product, the plate starts the conversation for the customer:
 * WhatsApp opens with the shop's enquiry already typed, and Instagram, which
 * takes no typed text in a link, gets the same enquiry copied to the
 * clipboard on the way out, with a slip saying so. Without one, both are the
 * plain links the footer uses.
 */
export function ContactPlate({
  action = "Order on",
  note = "Send the shop the name of the piece and the options you want.",
  productName,
  options = [],
  className = "",
}: {
  action?: string;
  note?: string;
  /** The piece being asked about, for the pre-written enquiry. */
  productName?: string;
  /** Option labels the customer has chosen, e.g. ["Black"], named in the enquiry. */
  options?: string[];
  className?: string;
}) {
  const enquiry = productName
    ? productEnquiry(
        options.length ? `${productName.trim()} (${options.join(", ")})` : productName,
      )
    : undefined;

  const hrefFor = (id: (typeof PRIMARY)[number]["id"], href: string) => {
    if (!enquiry) return href;
    if (id === "whatsapp") return whatsappHref(enquiry);
    if (id === "instagram") return INSTAGRAM_DM;
    return href;
  };

  // The copy runs synchronously in the click and the link's own default
  // (a new tab, or the Instagram app) carries on afterwards, so no popup
  // blocker is involved and the clipboard write starts while the page still
  // has focus.
  const onInstagram = enquiry
    ? () => copyWithToast(enquiry, "Product name copied — paste it in the DM")
    : undefined;

  return (
    // data-spin-clear: the Spin & Win badge steps aside while this is at the
    // foot of the screen, so it never sits on an order button.
    <div className={className} data-spin-clear>
      <p className="banner mb-3 text-[0.76rem] uppercase leading-none">
        {action}
      </p>

      <div className="grid grid-cols-2 gap-3">
        {PRIMARY.map((c) => {
          const Mark = CHANNEL_MARKS[c.id];
          // display: contents, so the wrapper is invisible to the grid and
          // only listens for the click bubbling up from the link.
          return (
            <div
              key={c.id}
              className="contents"
              onClick={c.id === "instagram" ? onInstagram : undefined}
            >
              <LozengeLink
                href={hrefFor(c.id, c.href)}
                tone="field"
                className="gap-1.5 px-2 py-4 text-[0.76rem] sm:gap-2 sm:text-[0.82rem]"
                {...OUTBOUND}
              >
                <Mark size={18} weight="fill" className="shrink-0" />
                {c.name}
              </LozengeLink>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
        {SECONDARY.map((c) => {
          const Mark = CHANNEL_MARKS[c.id];
          return (
            <a
              key={c.id}
              href={c.href}
              {...OUTBOUND}
              className="banner flex items-center gap-2 text-[0.76rem] uppercase leading-none underline decoration-[3px] underline-offset-[6px]"
            >
              <Mark size={17} weight="fill" />
              {c.name}
            </a>
          );
        })}
      </div>

      <p className="mt-4 max-w-[40ch] text-[0.88rem] leading-relaxed opacity-75">
        {note}
      </p>
    </div>
  );
}
