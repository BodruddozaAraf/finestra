"use client";

/** TEMPORARY. Option 8: the site that is live today, layout for layout, with
 * white as the ground, yellow as the sign paint and black as the ink. */

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CaretLeft } from "@phosphor-icons/react";
import { openSpin } from "@/components/promo/openSpin";
import { LozengeLink } from "@/components/ui/Lozenge";
import { Chevron } from "@/components/ui/Plate";
import { taka } from "@/lib/catalogue";
import { EDITORIAL, HERO_PORTRAIT } from "@/lib/images";
import {
  ChannelLinks,
  Chips,
  OrderLinks,
  homeHref,
  useFrames,
  type HomeProps,
  type ProductProps,
} from "../shared";
import { LiveRail } from "./Rail";
import s from "./live.module.css";

const WRAP = "mx-auto max-w-[1400px] px-4 sm:px-7";
/** Homepage, sign and footer: text starts on one edge, right across the screen. */
const WIDE = "w-full px-4 sm:px-7";
const LINK =
  "banner text-[0.78rem] uppercase leading-none underline decoration-[3px] underline-offset-[6px]";

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className={`tin-band ${s.root}`}>
      <header className="field-plate sticky top-[46px] z-40">
        <div className="flex h-[58px] items-center justify-between gap-4 px-4 sm:h-[68px] sm:px-7">
          <Link
            href={homeHref("8")}
            className="logo translate-y-[10px] text-[1.9rem] leading-none sm:translate-y-[12px] sm:text-[2.3rem]"
          >
            Finestra
          </Link>
          <nav aria-label="Main" className="flex items-center sm:gap-2">
            <Link href={`${homeHref("8")}#shop`} className={s.navLink}>
              Shop
            </Link>
            <Link href="/about" className={s.navLink}>
              Story
            </Link>
            <button
              type="button"
              onClick={openSpin}
              aria-haspopup="dialog"
              className={s.spin}
            >
              Spin &amp; Win
            </button>
          </nav>
        </div>
        {/* Teeth in the sign's own yellow, hanging over whatever scrolls by. */}
        <Chevron flip className={s.signTeeth} />
      </header>
      <main>{children}</main>
      <footer className={s.footer}>
        {/* Teeth in the footer's own black, rising into the section above. */}
        <Chevron className={s.footTeeth} />
        <div
          className={`${WIDE} grid gap-8 pt-14 pb-10 md:grid-cols-[1.4fr_1fr_1fr]`}
        >
          <div>
            <p className={`logo ${s.footLogo}`}>Finestra</p>
            <p className="mt-3 max-w-[38ch] text-[0.95rem] leading-relaxed">
              Men&apos;s accessories out of Bangladesh since 2018. Rings,
              bracelets, pendants, and pieces for the characters you already
              care about.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-col items-start gap-4">
            <Link href={`${homeHref("8")}#shop`} className={LINK}>
              Shop the shelf
            </Link>
            <Link href="/about" className={LINK}>
              The route so far
            </Link>
          </nav>
          <div className="flex flex-col items-start gap-3">
            <ChannelLinks className={s.channel} />
          </div>
        </div>
        <p className={`${WIDE} pb-6 text-[0.8rem]`}>
          © {new Date().getFullYear()} Finestra Bangladesh
        </p>
      </footer>
    </div>
  );
}

const PANES = [
  {
    title: "The everyday hand",
    body: "Signets, plain bands, chain bracelets, cord pendants. The pieces you put on without thinking about it and take off last.",
    shot: EDITORIAL.classic,
  },
  {
    title: "The character hand",
    body: "Charms, keyrings, and stands for the series you actually watch. Made to sit on the same wrist as everything above.",
    shot: EDITORIAL.character,
  },
];

export function LiveHome({ products }: HomeProps) {
  return (
    <Shell>
      <section className={s.hero}>
        <div className={s.heroPhoto}>
          <Image
            src={HERO_PORTRAIT.src}
            alt={HERO_PORTRAIT.alt}
            fill
            priority
            sizes="(max-width: 639px) 108vw, 66vw"
            className="object-cover"
          />
        </div>
        <div className={`${WIDE} ${s.heroText}`}>
          <div className="paint-in">
            <h1 className="banner text-[1.95rem] leading-[0.94] tracking-[-0.025em] sm:text-[2.7rem] md:text-[3.2rem] lg:text-[4.35rem]">
              <span className="block">Rings, chains,</span>
              <span className="block">and characters.</span>
            </h1>
            <svg
              viewBox="0 0 520 74"
              className={s.ribbon}
              role="img"
              aria-label="Eat your veggies and style up"
            >
              <path
                id="live-ribbon"
                d="M8,54 C130,14 330,14 512,44"
                fill="none"
              />
              <text className="hand" fill="currentColor" fontSize="40">
                <textPath href="#live-ribbon" startOffset="2%">
                  Eat your veggies and style up
                </textPath>
              </text>
            </svg>
            <p className={s.heroLead}>
              Men&apos;s accessories out of Bangladesh. Classic pieces and anime
              pieces, on one shelf.
            </p>
            <div className="mt-8">
              <LozengeLink
                href="#shop"
                tone="field"
                className="px-9 py-4 text-[0.9rem]"
              >
                Shop the shelf
              </LozengeLink>
            </div>
          </div>
        </div>
      </section>

      <LiveRail
        id="shop"
        title="On the shelf this week"
        products={products.filter((p) => p.onShelf)}
      />

      <section>
        <div className="border-y-[3px] border-black">
          <div className="border-b-[3px] border-black px-4 py-7 sm:px-7 sm:py-9">
            <h2 className="banner text-[1.85rem] leading-[1.02] tracking-[-0.02em] sm:text-[2.7rem]">
              Two hands, one shelf
            </h2>
          </div>
          <div className="grid md:grid-cols-2">
            {PANES.map((pane) => (
              <article key={pane.title} className={s.pane}>
                <div className={s.panePhoto}>
                  <Image
                    src={pane.shot.src}
                    alt={pane.shot.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-[50%_85%]"
                  />
                </div>
                <div className="px-4 py-7 sm:px-7 sm:py-9">
                  <h3 className="banner text-[1.15rem] leading-tight sm:text-[1.35rem]">
                    {pane.title}
                  </h3>
                  <p className="mt-3 max-w-[48ch] leading-relaxed">
                    {pane.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={s.closing}>
        <p className={s.motto}>Visualize. Stylize. Execute.</p>
        <div className={s.closingRow}>
          <p className="max-w-[40ch] text-[0.95rem] leading-relaxed">
            Orders happen in a message. Find the shop on Instagram, WhatsApp, or
            Facebook.
          </p>
          <LozengeLink
            href="#shop"
            tone="field"
            className="px-9 py-4 text-[0.9rem]"
          >
            Shop the shelf
          </LozengeLink>
        </div>
      </section>
    </Shell>
  );
}

export function LiveProduct({ product, rest }: ProductProps) {
  const view = useFrames(product);
  const restTitle = rest.every((p) => p.category === product.category)
    ? `The rest of the ${product.categoryLabel.toLowerCase()}`
    : "More from the shelf";
  const specs = [
    { label: "Category", value: product.categoryLabel },
    ...(product.collectionLabel
      ? [{ label: "Collection", value: product.collectionLabel }]
      : []),
    { label: "Material", value: product.material },
    ...product.options.map((g) => ({
      label: g.label,
      value: g.values.map((v) => v.label.trim()).join(", "),
    })),
  ];

  return (
    <Shell>
      <div className={`${WRAP} flex items-center justify-between pt-7`}>
        <Link
          href={`${homeHref("8")}#shop`}
          className={`${LINK} flex items-center gap-2 py-2`}
        >
          <CaretLeft size={13} weight="bold" aria-hidden />
          The whole shelf
        </Link>
      </div>

      <section className={`${WRAP} pt-5 pb-12 sm:pb-16`}>
        <div className="border-[3px] border-black">
          <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)]">
            <div className="border-b-[3px] border-black lg:border-r-[3px] lg:border-b-0">
              <div className="relative aspect-4/5 overflow-hidden sm:aspect-square lg:aspect-6/5 lg:max-h-[75vh] lg:w-full">
                <Image
                  key={view.shown.src}
                  src={view.shown.src}
                  alt={view.shown.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                  style={{ objectPosition: view.shown.position }}
                />
              </div>
              {view.rail.length > 1 && (
                <div className={s.thumbs}>
                  {view.rail.map((f, i) => (
                    <button
                      key={f.src}
                      type="button"
                      aria-label={`Photo ${i + 1} of ${view.rail.length}`}
                      aria-pressed={i === view.at}
                      onClick={() => view.setAt(i)}
                    >
                      <Image src={f.src} alt="" fill sizes="92px" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col px-5 py-7 sm:px-8 sm:py-9 lg:justify-center">
              <h1 className="banner text-[1.9rem] leading-[1.02] tracking-[-0.025em] sm:text-[2.6rem]">
                {product.name.trim()}
              </h1>
              <p className="mt-4">
                <span className="price-sticker text-[1.5rem]">
                  {taka(product.price)}
                </span>
              </p>
              <p className="mt-5 max-w-[42ch] text-[1.02rem] leading-relaxed">
                {product.story}
              </p>
              <Chips
                product={product}
                view={view}
                group={s.chipGroup}
                label={s.chipLabel}
                list={s.chips}
                chip={s.chip}
              />
              <p className="banner mt-8 mb-3 text-[0.8rem] uppercase leading-none">
                {product.soldOut ? "Sold out. Ask about it on" : "Order on"}
              </p>
              <div className={s.orderLinks}>
                <OrderLinks
                  product={product}
                  chosen={view.chosen}
                  className={s.orderLink}
                />
              </div>
              <p className="mt-4 max-w-[44ch] text-[0.95rem] leading-relaxed">
                Send the shop the name of the piece and the options you want.
              </p>
            </div>
          </div>
          <dl className={s.specs}>
            {specs.map((spec) => (
              <div key={spec.label}>
                <dt className="banner text-[0.76rem] uppercase leading-none">
                  {spec.label}
                </dt>
                <dd className="mt-2 text-[0.95rem] leading-relaxed">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <LiveRail
        title={restTitle}
        products={rest}
        className="border-t-[3px] border-black"
      />

      <section className="field-plate">
        <Chevron />
        <div className={`${WRAP} py-12 sm:py-16`}>
          <h2 className="banner text-[1.7rem] leading-[0.98] tracking-[-0.02em] sm:text-[2.4rem]">
            How to order
          </h2>
          <div className="mt-7 grid max-w-[80ch] gap-5 leading-relaxed sm:grid-cols-2 sm:gap-10">
            <p>
              Nothing is bought or paid for on this site. It shows the range;
              the order itself happens in a message to the shop.
            </p>
            <p>
              Instagram, WhatsApp, or Facebook, whichever you already use. Send
              the name of the piece and the options you want.
            </p>
          </div>
        </div>
      </section>
    </Shell>
  );
}
