"use client";

import Image from "next/image";
import { useState } from "react";
import { ContactPlate } from "./ContactPlate";
import { DeliveryBox } from "./DeliveryBox";
import { FrameRail } from "./FrameRail";
import { taka, type Product } from "@/lib/catalogue";

/**
 * The broadside: the product page's layout family.
 *
 * One sheet inside one unbroken ink keyline, split into the frames on the left
 * and the particulars column on the right, with the delivery band run across the
 * foot of the same frame. It follows the diptych's rule rather than the
 * catalogue plate's: a product and its price are not two objects, so they are not
 * two frames.
 *
 * Nothing here takes an order. The column states what the product is and what it
 * costs, and hands the customer to the shop's inbox.
 *
 * The sheet is ink keylines on white, with the price on a yellow sticker.
 *
 * Photos here, as everywhere on the site, are the product's true colour:
 * this is where a customer decides, so the product is shown as it is.
 */
export function ProductBroadside({ product }: { product: Product }) {
  // The product's own shot leads; the further photos follow in the order the
  // shop set in the Studio, then the photos of individual options (the black
  // version, say), so choosing an option is just choosing its frame.
  const optionPhotos = product.options.flatMap((g) =>
    g.values.flatMap((v) => (v.image ? [v.image] : [])),
  );
  const frames = [product.image, ...product.frames, ...optionPhotos];
  // The rail shows only the product's own photos. Option photos are reached
  // through their chips, so listing them again would only double the rail.
  const railFrames = frames.slice(0, 1 + product.frames.length);

  const [frame, setFrame] = useState(0);

  const shown = frames[frame];

  // Until a newly chosen photo arrives the browser keeps the old one up, which
  // looks as if the press did nothing, so the wait is marked. The first photo
  // counts as loaded: it comes with the page.
  const [loadedSrc, setLoadedSrc] = useState(product.image.src);
  const loading = loadedSrc !== shown.src;

  // The option whose photo is showing is the one the customer has picked, so
  // the enquiry names it. Options without a photo are not choosable here.
  const chosen = product.options.flatMap((g) =>
    g.values
      .filter((v) => v.image && frames.indexOf(v.image) === frame)
      .map((v) => v.label),
  );

  return (
    <section>
      <div className="px-4 pt-5 pb-14 sm:px-7 sm:pb-20">
        <div className="border-[3px] border-[var(--hair)]">
          {/* minmax(0, …) at every width, so a long frame rail scrolls inside
              its column instead of widening it past the screen. */}
          <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)]">
            {/* The frames. */}
            <div className="border-b-[3px] border-[var(--hair)] lg:border-b-0 lg:border-r-[3px] lg:flex lg:flex-col">
              {/* On desktop the photo starts at its 6:5 shape, capped at 75vh,
                  and grows when the buying column is taller, so no white is
                  left under it. */}
              <div className="relative aspect-4/5 overflow-hidden bg-[var(--color-tin)] sm:aspect-square lg:aspect-auto lg:w-full lg:grow lg:basis-[min(75vh,45.8vw-28px)]">
                <Image
                  src={shown.src}
                  alt={shown.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                  style={{ objectPosition: shown.position }}
                  // A late event from the photo before this one finds the
                  // image still fetching, and must not end the wait.
                  onLoad={(e) => {
                    if (e.currentTarget.complete) setLoadedSrc(shown.src);
                  }}
                  onError={() => setLoadedSrc(shown.src)}
                />

                <div
                  role="status"
                  className="pointer-events-none absolute inset-0 grid place-items-center"
                >
                  {loading && (
                    <p className="late-mark flex items-center gap-3 border-[3px] border-[var(--hair)] bg-[var(--ground)] px-4 py-3">
                      <span
                        aria-hidden
                        className="block size-7 animate-spin rounded-full border-4 border-[var(--color-ink)] border-t-[var(--color-plate)] motion-reduce:animate-none"
                      />
                      <span className="banner text-[0.8rem] uppercase leading-none">
                        Loading…
                      </span>
                    </p>
                  )}
                </div>

                {/* Sold out is a painted band struck across the plate, not a
                    grey tint. State is a mark. */}
                {product.soldOut && (
                  <div className="pointer-events-none absolute inset-0 flex items-center">
                    <p className="banner w-[140%] -translate-x-[14%] -rotate-[7deg] border-y-[3px] border-[var(--color-plate)] bg-[var(--color-ink)] py-3 text-center text-[1.1rem] uppercase text-[var(--color-plate)] sm:text-[1.5rem]">
                      Sold out
                    </p>
                  </div>
                )}
              </div>

              {railFrames.length > 1 && (
                <FrameRail frames={railFrames} frame={frame} onSelect={setFrame} />
              )}
            </div>

            {/* The buying column. */}
            <div className="flex flex-col px-5 py-7 sm:px-8 sm:py-9 lg:justify-center">
              <h1 className="banner text-[1.9rem] leading-[1.02] tracking-[-0.025em] sm:text-[2.6rem]">
                {product.name}
              </h1>

              <p className="mt-4">
                <span className="price-sticker text-[1.5rem] sm:text-[1.7rem]">
                  {taka(product.price)}
                </span>
              </p>

              <p className="mt-5 max-w-[42ch] text-[1.02rem] leading-relaxed">
                {product.story}
              </p>

              {/* The one particular said nowhere else on the page: category and
                  collection are the links above the frame, and the options
                  are the chips below. */}
              {product.material && (
                <dl className="mt-4 flex flex-wrap gap-x-2 leading-relaxed">
                  <dt className="font-bold">Material</dt>
                  <dd>{product.material}</dd>
                </dl>
              )}

              {/* What the product comes in. Information, not a control: the
                  site is telling the customer, not taking an order, so there
                  is nothing to choose and nothing to get wrong. The one thing
                  an option does is show its own photo, when it has one. A
                  sold-out option is struck through, the same mark-not-colour
                  rule as the sold-out band. */}
              {product.options.map((group) => (
                <div key={group.label} className="mt-7">
                  <p className="font-bold">
                    {group.label}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {group.values.map((v) => {
                      const at = v.image ? frames.indexOf(v.image) : -1;
                      const on = at !== -1 && at === frame;
                      // Filled when chosen. A sold-out chip is struck through.
                      const chip = [
                        "block rounded-full border-[3px] px-4 py-2 text-[0.88rem] tabular-nums",
                        v.soldOut
                          ? "border-dashed border-[var(--hair)] line-through"
                          : "border-[var(--hair)]",
                        on
                          ? "bg-[var(--ink)] text-[var(--ground)]"
                          : v.image
                            ? "hover:bg-[var(--color-plate)]"
                            : "",
                      ];
                      const label = (
                        <>
                          {v.label}
                          {v.soldOut && <span className="sr-only"> (sold out)</span>}
                        </>
                      );
                      if (!v.image) {
                        return (
                          <li key={v.label} className={chip.join(" ")}>
                            {label}
                          </li>
                        );
                      }
                      return (
                        <li key={v.label}>
                          <button
                            type="button"
                            onClick={() => setFrame(at)}
                            aria-pressed={on}
                            className={`relative ${chip.join(" ")}`}
                          >
                            {label}
                            {/* On a phone the photo is often scrolled out of
                                view, so the pressed chip marks the wait too. */}
                            {on && loading && (
                              <span
                                aria-hidden
                                className="late-mark absolute inset-0 grid place-items-center rounded-full bg-[var(--ink)]"
                              >
                                <span className="block size-5 animate-spin rounded-full border-[3px] border-[var(--ground)] border-t-[var(--color-plate)] motion-reduce:animate-none" />
                              </span>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}

              <div className="pt-8">
                {product.soldOut ? (
                  <ContactPlate
                    action="Ask about this piece on"
                    note="This one is not on the shelf at the moment. Message the shop to be told when it is back."
                    productName={product.name}
                    productId={product.id}
                    options={chosen}
                  />
                ) : (
                  <ContactPlate
                    productName={product.name}
                    productId={product.id}
                    options={chosen}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Full width rather than in the buying column, which it would make
              far taller than the photo. On a phone the columns stack, so it
              still follows straight after the order buttons. */}
          {!product.soldOut && <DeliveryBox />}
        </div>
      </div>
    </section>
  );
}
