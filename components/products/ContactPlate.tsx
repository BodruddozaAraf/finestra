"use client";

import { LozengeLink } from "@/components/ui/Lozenge";
import { copyWithToast } from "@/components/ui/Toast";
import {
  CHANNEL_MARKS,
  INSTAGRAM_DM,
  OUTBOUND,
  CHANNELS,
  messengerHref,
  productEnquiry,
  whatsappHref,
} from "@/lib/contact";

/**
 * The handoff, defined once.
 *
 * The site's job ends here: it has shown the product, and the order is placed in
 * the shop's inbox. Instagram and WhatsApp sit side by side as equal lozenges,
 * Instagram first because that is where this audience already is; Facebook
 * sits under them on the white plate.
 *
 * The copy claims nothing the brand has not supplied, so it gives no reply
 * time. Delivery charges, delivery times and how to pay are confirmed, and are
 * stated in DeliveryBox, the band that follows the buying column on a product
 * page that is not sold out.
 *
 * Given a product, the plate starts the conversation for the customer:
 * WhatsApp opens with the shop's enquiry and the product's link already typed.
 * Messenger is sent the same text in its link. Instagram takes no typed text in
 * a link, so the enquiry is copied to the clipboard on the way out, with a slip
 * saying so; Messenger gets the copy too, in case its box opens empty. Without
 * a product, all three are the plain links the footer uses.
 */
export function ContactPlate({
  action = "Order on",
  note = "Send the shop the name of the piece and the options you want.",
  productName,
  productId,
  options = [],
  className = "",
}: {
  action?: string;
  note?: string;
  /** The piece being asked about, for the pre-written enquiry. */
  productName?: string;
  /** Its id, for the product page link sent with the enquiry. */
  productId?: string;
  /** Option labels the customer has chosen, e.g. ["Black"], named in the enquiry. */
  options?: string[];
  className?: string;
}) {
  const enquiry = productName
    ? productEnquiry(
        options.length ? `${productName.trim()} (${options.join(", ")})` : productName,
        productId,
      )
    : undefined;

  const hrefFor = (id: (typeof CHANNELS)[number]["id"], href: string) => {
    if (!enquiry) return href;
    if (id === "whatsapp") return whatsappHref(enquiry);
    if (id === "instagram") return INSTAGRAM_DM;
    if (id === "facebook") return messengerHref(enquiry);
    return href;
  };

  // The copy runs synchronously in the click and the link's own default
  // (a new tab, or the Instagram app) carries on afterwards, so no popup
  // blocker is involved and the clipboard write starts while the page still
  // has focus.
  const copyFor = (id: (typeof CHANNELS)[number]["id"]) => {
    if (!enquiry || id === "whatsapp") return undefined;
    return () =>
      copyWithToast(
        enquiry,
        id === "instagram"
          ? "Message copied. Paste it in the DM"
          : "Message copied. Paste it if the chat opens empty",
      );
  };

  return (
    <div className={className}>
      <p className="banner mb-3 text-[0.8rem] uppercase leading-none">
        {action}
      </p>

      <div className="grid grid-cols-2 gap-x-4 gap-y-3.5">
        {CHANNELS.map((c) => {
          const Mark = CHANNEL_MARKS[c.id];
          // display: contents, so the wrapper is invisible to the grid and
          // only listens for the click bubbling up from the link.
          return (
            <div
              key={c.id}
              className="contents"
              onClick={copyFor(c.id)}
            >
              <LozengeLink
                href={hrefFor(c.id, c.href)}
                tone={c.id === "facebook" ? "tin" : "field"}
                className={`gap-1.5 px-2 py-4 text-[0.76rem] sm:gap-2 sm:text-[0.82rem] ${c.id === "facebook" ? "col-span-2" : ""}`}
                {...OUTBOUND}
              >
                <Mark size={18} weight="fill" className="shrink-0" />
                {c.name}
              </LozengeLink>
            </div>
          );
        })}
      </div>

      <p className="mt-4 max-w-[40ch] text-[0.95rem] leading-relaxed">
        {note}
      </p>
    </div>
  );
}
