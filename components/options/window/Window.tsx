"use client";

/** TEMPORARY. Option 1, Window: black frame, square panes, yellow shutters. */

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import { Archivo } from "next/font/google";
import { taka, type Product } from "@/lib/catalogue";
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
import s from "./window.module.css";

const face = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--face",
  display: "swap",
  preload: false,
});

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className={`${face.variable} ${s.root}`}>
      <header className={s.header}>
        <Link href={homeHref("1")} className={`logo ${s.logo}`}>
          Finestra
        </Link>
        <nav aria-label="Main" className={s.nav}>
          <NavLinks n="1" />
        </nav>
        <SpinButton className={s.spin} />
      </header>
      <main>{children}</main>
      <footer className={s.footer}>
        <p className={`logo ${s.footLogo}`}>Finestra</p>
        <p className={s.footNote}>
          Men&apos;s accessories out of Bangladesh since 2018.
        </p>
        <div className={s.channels}>
          <ChannelLinks />
        </div>
      </footer>
    </div>
  );
}

function Card({ product }: { product: Product }) {
  return (
    <Link href={productHref("1", product.id)} className={s.card}>
      <span className={s.cardPhoto}>
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="(max-width: 700px) 50vw, 25vw"
          style={{ objectPosition: product.image.position }}
        />
      </span>
      <span className={s.cardText}>
        <span className={s.cardName}>{product.name.trim()}</span>
        <span className={s.cardPrice}>
          {product.soldOut ? "Sold out" : taka(product.price)}
        </span>
      </span>
    </Link>
  );
}

function HowToOrder({ yellow = false }: { yellow?: boolean }) {
  return (
    <section className={`${s.order} ${yellow ? s.orderYellow : ""}`} id="order">
      <h2 className={s.h2}>How to order</h2>
      <ol>
        <li>Pick a piece and the option you want.</li>
        <li>Send its name to the shop on Instagram, WhatsApp or Facebook.</li>
        <li>The shop replies there and takes the order.</li>
      </ol>
    </section>
  );
}

export function WindowHome({ products }: HomeProps) {
  const [all, setAll] = useState(false);
  const front = picks(products, [
    "golden-glow",
    "survey-corps-pendant",
    "the-tiger-pulse",
    "star-signet",
    "twisted-bar-pendent",
  ]);
  const anime = products.filter((p) => p.collection === "anime").slice(0, 4);
  // The first eight are ones the window above has not already shown.
  const shelf = [
    ...products.filter((p) => !front.includes(p) && !anime.includes(p)),
    ...products.filter((p) => front.includes(p) || anime.includes(p)),
  ];

  return (
    <Shell>
      <section className={s.hero}>
        <div className={s.heroText}>
          <h1 className={s.h1}>Rings, chains, and characters.</h1>
          <p>
            Men&apos;s accessories out of Bangladesh. Classic pieces and anime
            pieces, on one shelf.
          </p>
          <a href="#shop" className={s.button}>
            Shop the shelf
          </a>
        </div>
        {front.map((p, i) => (
          <Link
            key={p.id}
            href={productHref("1", p.id)}
            className={s.pane}
            style={{ "--i": i } as CSSProperties}
          >
            <Image
              src={p.image.src}
              alt={p.image.alt}
              fill
              priority
              sizes="(max-width: 800px) 50vw, 26vw"
              style={{ objectPosition: p.image.position }}
            />
            <span className={s.shutterL} aria-hidden />
            <span className={s.shutterR} aria-hidden />
            <span className={s.paneText}>
              {p.name.trim()} <b>{taka(p.price)}</b>
            </span>
          </Link>
        ))}
      </section>

      <section className={s.section} id="shop">
        <div className={s.sectionHead}>
          <h2 className={s.h2}>On the shelf</h2>
          <button
            type="button"
            className={s.textButton}
            aria-expanded={all}
            onClick={() => setAll(!all)}
          >
            {all ? "Show fewer" : `Show all ${products.length} pieces`}
          </button>
        </div>
        <div className={s.grid}>
          {(all ? shelf : shelf.slice(0, 8)).map((p) => (
            <Card key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className={s.anime} id="anime">
        <div className={s.animeText}>
          <h2 className={s.h2}>For the series you actually watch</h2>
          <p>
            Naruto, Jujutsu Kaisen, Attack on Titan, Death Note. Made to sit on
            the same hand as everything else here.
          </p>
        </div>
        <div className={s.animePanes}>
          {anime.map((p) => (
            <Card key={p.id} product={p} />
          ))}
        </div>
      </section>

      <HowToOrder />
    </Shell>
  );
}

export function WindowProduct({ product, rest }: ProductProps) {
  const view = useFrames(product);
  return (
    <Shell>
      <section className={s.product}>
        <div className={s.gallery}>
          <div className={s.mainPhoto}>
            <Image
              key={view.shown.src}
              src={view.shown.src}
              alt={view.shown.alt}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 58vw"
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
                  <Image src={f.src} alt="" fill sizes="120px" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={s.particulars}>
          <div className={s.info}>
            <h1 className={s.productName}>{product.name.trim()}</h1>
            <p className={s.productPrice}>{taka(product.price)}</p>
            <p className={s.story}>{product.story}</p>
            <Chips
              product={product}
              view={view}
              group={s.chipGroup}
              label={s.chipLabel}
              list={s.chips}
              chip={s.chip}
            />
            <dl className={s.specs}>
              <div>
                <dt>Category</dt>
                <dd>{product.categoryLabel}</dd>
              </div>
              {product.collectionLabel && (
                <div>
                  <dt>Collection</dt>
                  <dd>{product.collectionLabel}</dd>
                </div>
              )}
              <div>
                <dt>Material</dt>
                <dd>{product.material}</dd>
              </div>
            </dl>
          </div>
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

      <section className={s.section}>
        <div className={s.sectionHead}>
          <h2 className={s.h2}>More from the shelf</h2>
        </div>
        <div className={s.grid}>
          {rest.map((p) => (
            <Card key={p.id} product={p} />
          ))}
        </div>
      </section>
      <HowToOrder yellow />
    </Shell>
  );
}
