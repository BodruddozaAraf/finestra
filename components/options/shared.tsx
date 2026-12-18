"use client";

/** TEMPORARY. The behaviour the three studies share; each draws its own. */

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { openSpin } from "@/components/promo/openSpin";
import { copyWithToast } from "@/components/ui/Toast";
import type { Product } from "@/lib/catalogue";
import {
  CHANNEL_MARKS,
  CHANNELS,
  INSTAGRAM_DM,
  OUTBOUND,
  productEnquiry,
  whatsappHref,
} from "@/lib/contact";
import type { OptionNumber } from "./meta";

export type HomeProps = { products: Product[] };
export type ProductProps = {
  product: Product;
  rest: Product[];
  products: Product[];
};

export const homeHref = (n: OptionNumber) => `/options/${n}`;
export const productHref = (n: OptionNumber, id: string) =>
  `/options/${n}/product/${id}`;

/** The frames of a product, the one showing, and the option that frame is. */
export function useFrames(product: Product) {
  const optionPhotos = product.options.flatMap((g) =>
    g.values.flatMap((v) => (v.image ? [v.image] : [])),
  );
  const frames = [product.image, ...product.frames, ...optionPhotos];
  const [at, setAt] = useState(0);
  const chosen = product.options.flatMap((g) =>
    g.values
      .filter((v) => v.image && frames.indexOf(v.image) === at)
      .map((v) => v.label.trim()),
  );
  return {
    frames,
    /** The product's own photos; option photos are reached by their chips. */
    rail: frames.slice(0, 1 + product.frames.length),
    at,
    setAt,
    shown: frames[at],
    chosen,
  };
}

type Frames = ReturnType<typeof useFrames>;

/** Option chips. A chip with a photo shows it; a sold-out one is struck out. */
export function Chips({
  product,
  view,
  group: groupClass,
  label: labelClass,
  list: listClass,
  chip: chipClass,
}: {
  product: Product;
  view: Frames;
  group: string;
  label: string;
  list: string;
  chip: string;
}) {
  return product.options.map((g) => (
    <div key={g.label} className={groupClass}>
      <p className={labelClass}>{g.label}</p>
      <ul className={listClass}>
        {g.values.map((v) => {
          const at = v.image ? view.frames.indexOf(v.image) : -1;
          const body = (
            <>
              {v.label.trim()}
              {v.soldOut && <span className="sr-only"> (sold out)</span>}
            </>
          );
          return (
            <li key={v.label}>
              {v.image ? (
                <button
                  type="button"
                  className={chipClass}
                  aria-pressed={at === view.at}
                  data-sold={v.soldOut || undefined}
                  onClick={() => view.setAt(at)}
                >
                  {body}
                </button>
              ) : (
                <span className={chipClass} data-sold={v.soldOut || undefined}>
                  {body}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  ));
}

/** Instagram, WhatsApp, Facebook, carrying the shop's own enquiry wording. */
export function OrderLinks({
  product,
  chosen,
  className,
}: {
  product: Product;
  chosen: string[];
  className: string;
}) {
  const name = product.name.trim();
  const enquiry = productEnquiry(
    chosen.length ? `${name} (${chosen.join(", ")})` : name,
  );
  return CHANNELS.map((c) => {
    const Mark = CHANNEL_MARKS[c.id];
    const href =
      c.id === "whatsapp"
        ? whatsappHref(enquiry)
        : c.id === "instagram"
          ? INSTAGRAM_DM
          : c.href;
    return (
      <a
        key={c.id}
        href={href}
        {...OUTBOUND}
        className={className}
        data-channel={c.id}
        onClick={
          c.id === "instagram"
            ? () =>
                copyWithToast(
                  enquiry,
                  "Product name copied. Paste it in the DM",
                )
            : undefined
        }
      >
        <Mark size={20} weight="fill" aria-hidden />
        {c.name}
      </a>
    );
  });
}

/** The plain channel links, for a footer. */
export function ChannelLinks({ className }: { className?: string }) {
  return CHANNELS.map((c) => {
    const Mark = CHANNEL_MARKS[c.id];
    return (
      <a key={c.id} href={c.href} {...OUTBOUND} className={className}>
        <Mark size={20} weight="fill" aria-hidden />
        {c.handle}
      </a>
    );
  });
}

export function SpinButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={openSpin}
      aria-haspopup="dialog"
      className={className}
    >
      Spin &amp; Win
    </button>
  );
}

export function NavLinks({ n }: { n: OptionNumber }): ReactNode {
  return (
    <>
      <Link href={`${homeHref(n)}#shop`}>Shop</Link>
      <Link href={`${homeHref(n)}#anime`}>Anime</Link>
      <Link href={`${homeHref(n)}#order`}>How to order</Link>
    </>
  );
}

/** Named pieces for a set spot on a page. One the shop has since removed is
 * replaced by the next on the shelf, so a spot is never empty. */
export function picks(products: Product[], ids: string[]) {
  const named = ids.map((id) => products.find((p) => p.id === id));
  const spare = products.filter((p) => !ids.includes(p.id));
  return named.map((p) => p ?? spare.shift()).filter((p) => p !== undefined);
}
