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
 * and the particulars column on the right, with a specification band run across
 * the foot of the same frame. It follows the diptych's rule rather than the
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
/** Two to five specs: category, collection, material, and up to two option groups. */
const SPEC_COLUMNS: Record<number, string> = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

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

  // The option whose photo is showing is the one the customer has picked, so
  // the enquiry names it. Options without a photo are not choosable here.
  const chosen = product.options.flatMap((g) =>
    g.values
      .filter((v) => v.image && frames.indexOf(v.image) === frame)
      .map((v) => v.label),
  );

  const specs = [
    { label: "Category", value: product.categoryLabel },
    ...(product.collectionLabel
      ? [{ label: "Collection", value: product.collectionLabel }]
      : []),
    { label: "Material", value: product.material },
    ...product.options.map((g) => ({
      label: g.label,
      value: g.values.map((v) => v.label).join(", "),
    })),
  ];

  return (
    <section>
      <div className="px-4 pt-5 pb-14 sm:px-7 sm:pb-20">
        <div className="border-[3px] border-[var(--hair)]">
          {/* minmax(0, …) at every width, so a long frame rail scrolls inside
              its column instead of widening it past the screen. */}
          <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)]">
            {/* The frames. */}
            <div className="border-b-[3px] border-[var(--hair)] lg:border-b-0 lg:border-r-[3px]">
              {/* The buying column can run taller than the photo, so the photo
                  closes with its own keyline. A shadow, not a border: where
                  the photo does meet the next rule, the two land as one. */}
              <div className="relative aspect-4/5 overflow-hidden bg-[var(--color-tin)] sm:aspect-square lg:aspect-6/5 lg:max-h-[75vh] lg:w-full lg:shadow-[0_3px_0_var(--hair)]">
                <Image
                  src={shown.src}
                  alt={shown.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                  style={{ objectPosition: shown.position }}
                />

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
                            className={chip.join(" ")}
                          >
                            {label}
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
                  <>
                    <ContactPlate
                      productName={product.name}
                      productId={product.id}
                      options={chosen}
                    />
                    <DeliveryBox className="mt-7" />
                  </>
                )}
              </div>
            </div>
          </div>

          {/* The specification band, inside the same frame. The cells are set
              in a 3px ink gap rather than given their own borders, so the
              keylines between them land correctly at every breakpoint. */}
          <dl
            className={`grid gap-[3px] border-t-[3px] border-[var(--hair)] bg-[var(--hair)] sm:grid-cols-2 ${SPEC_COLUMNS[specs.length] ?? "lg:grid-cols-4"}`}
          >
            {specs.map((s) => (
              <div
                key={s.label}
                className="bg-[var(--ground)] px-5 py-5 sm:px-6"
              >
                <dt className="banner text-[0.74rem] uppercase leading-none">
                  {s.label}
                </dt>
                <dd className="mt-2 text-[0.92rem] leading-relaxed">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
