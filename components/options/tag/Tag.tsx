"use client";

/** TEMPORARY. Option 2, Price Tag: round corners, swing tags. */

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Gabarito } from "next/font/google";
import { taka, type Product } from "@/lib/catalogue";
import { HERO_PORTRAIT } from "@/lib/images";
import {
  ChannelLinks,
  Chips,
  NavLinks,
  OrderLinks,
  SpinButton,
  homeHref,
  picks,
  productHref,
  useFrames,
  type HomeProps,
  type ProductProps,
} from "../shared";
import s from "./tag.module.css";

const face = Gabarito({
  subsets: ["latin"],
  variable: "--face",
  display: "swap",
  preload: false,
});

/** The swing tag: string, eyelet, and a price that rocks on its string. */
function SwingTag({
  children,
  size = "",
}: {
  children: ReactNode;
  size?: string;
}) {
  return (
    <span className={`${s.tag} ${size}`}>
      <span className={s.tagBody}>{children}</span>
    </span>
  );
}

function Steps() {
  return (
    <section className={s.order} id="order">
      <h2 className={s.h2}>How to order</h2>
      <ol>
        <li>Pick a piece and the option you want.</li>
        <li>Send its name to the shop on Instagram, WhatsApp or Facebook.</li>
        <li>The shop replies there and takes the order.</li>
      </ol>
    </section>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className={`${face.variable} ${s.root}`}>
      <header className={s.header}>
        <nav aria-label="Main" className={s.nav}>
          <NavLinks n="2" />
        </nav>
        <Link href={homeHref("2")} className={`logo ${s.logo}`}>
          Finestra
        </Link>
        <SpinButton className={s.spin} />
      </header>
      <main>
        {children}
        <Steps />
      </main>
      <footer className={s.footer}>
        <div className={s.footBase}>
          <p className={`hand ${s.footHand}`}>Eat your veggies and style up</p>
          <div className={s.channels}>
            <ChannelLinks />
          </div>
        </div>
      </footer>
    </div>
  );
}

function Card({ product }: { product: Product }) {
  return (
    <Link href={productHref("2", product.id)} className={s.card}>
      <span className={s.cardPhoto}>
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="(max-width: 700px) 62vw, 300px"
          style={{ objectPosition: product.image.position }}
        />
      </span>
      <SwingTag>{product.soldOut ? "Sold out" : taka(product.price)}</SwingTag>
      <span className={s.cardName}>{product.name.trim()}</span>
    </Link>
  );
}

function Row({ title, products }: { title: string; products: Product[] }) {
  return (
    <section className={s.row} aria-label={title}>
      <h3 className={s.rowTitle}>{title}</h3>
      <div
        className={s.rail}
        tabIndex={0}
        role="group"
        aria-label={`${title}, scrolls sideways`}
      >
        {products.map((p) => (
          <Card key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

export function TagHome({ products }: HomeProps) {
  const anime = products.filter((p) => p.collection === "anime");
  const classic = products.filter((p) => p.collection !== "anime");
  const labels = [...new Set(classic.map((p) => p.categoryLabel))];
  const hung = picks(products, ["golden-glow", "naruto-ring", "arctic-storm"]);
  const lowest = Math.min(...products.map((p) => p.price));

  return (
    <Shell>
      <section className={s.hero}>
        <div className={s.heroText}>
          <h1 className={s.h1}>Something good from {taka(lowest)}.</h1>
          <p>
            Rings, bracelets, pendants and anime pieces for men, out of
            Bangladesh. The price is on every one.
          </p>
          <a href="#shop" className={s.button}>
            Shop the shelf
          </a>
        </div>
        <div className={s.hangers}>
          {hung.map((p) => (
            <Link key={p.id} href={productHref("2", p.id)} className={s.hanger}>
              <span className={s.hangPhoto}>
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  fill
                  priority
                  sizes="(max-width: 900px) 45vw, 22vw"
                  style={{ objectPosition: p.image.position }}
                />
              </span>
              <span className={s.hangName}>{p.name.trim()}</span>
              <span className={s.hangPrice}>{taka(p.price)}</span>
            </Link>
          ))}
        </div>
      </section>

      <div className={s.shop} id="shop">
        <h2 className={s.h2}>On the counter</h2>
        {labels.map((label) => (
          <Row
            key={label}
            title={label}
            products={classic.filter((p) => p.categoryLabel === label)}
          />
        ))}
      </div>

      <section className={s.anime} id="anime">
        <div className={s.animeHead}>
          <h2 className={s.h2}>The anime drawer</h2>
          <p>
            Naruto, Jujutsu Kaisen, Attack on Titan, Death Note. Made to sit on
            the same hand as everything else here.
          </p>
        </div>
        <div className={s.animeGrid}>
          {anime.slice(0, 4).map((p) => (
            <Card key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className={s.everyday}>
        <div className={s.everydayPhoto}>
          <Image
            src={HERO_PORTRAIT.src}
            alt={HERO_PORTRAIT.alt}
            fill
            sizes="(max-width: 900px) 100vw, 45vw"
          />
        </div>
        <div>
          <h2 className={s.h2}>Put on first, taken off last</h2>
          <p>
            Signets, plain bands, chain bracelets, cord pendants. The pieces you
            wear without thinking about it.
          </p>
        </div>
      </section>
    </Shell>
  );
}

export function TagProduct({ product, rest }: ProductProps) {
  const view = useFrames(product);
  return (
    <Shell>
      <section className={s.product}>
        <div className={s.stage}>
          <div className={s.mainPhoto}>
            <Image
              key={view.shown.src}
              src={view.shown.src}
              alt={view.shown.alt}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 50vw"
              style={{ objectPosition: view.shown.position }}
            />
          </div>
          <SwingTag size={s.tagProduct}>{taka(product.price)}</SwingTag>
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
                  <Image src={f.src} alt="" fill sizes="80px" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={s.details}>
          <h1 className={s.productName}>{product.name.trim()}</h1>
          <p className={s.story}>{product.story}</p>
          <p className={s.material}>
            {product.categoryLabel}
            {product.collectionLabel && `, ${product.collectionLabel}`}.{" "}
            {product.material.trim()}.
          </p>
          <Chips
            product={product}
            view={view}
            group={s.chipGroup}
            label={s.chipLabel}
            list={s.chips}
            chip={s.chip}
          />
          <div className={s.buy}>
            <h2>
              {product.soldOut ? "Sold out. Ask about it" : "Order this piece"}
            </h2>
            <div className={s.buyLinks}>
              <OrderLinks
                product={product}
                chosen={view.chosen}
                className={s.button}
              />
            </div>
            <p>
              Nothing is paid for on this site. The order happens in a message
              to the shop.
            </p>
          </div>
        </div>
      </section>

      <section className={s.more}>
        <h2 className={s.h2}>More from the counter</h2>
        <div className={s.animeGrid}>
          {rest.map((p) => (
            <Card key={p.id} product={p} />
          ))}
        </div>
      </section>
    </Shell>
  );
}
