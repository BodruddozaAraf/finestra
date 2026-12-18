"use client";

/** TEMPORARY. Option 4, Matchbox: every piece in a tray with a printed sleeve. */

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Paytone_One } from "next/font/google";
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
import s from "./matchbox.module.css";

const face = Paytone_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--face",
  display: "swap",
  preload: false,
});

/** How long the lid takes to close before the next piece is put in the tray. */
const SHUT_MS = 420;

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className={`${face.variable} ${s.root}`}>
      <header className={s.header}>
        <Link href={homeHref("4")} className={`logo ${s.logo}`}>
          Finestra
        </Link>
        <nav aria-label="Main" className={s.nav}>
          <NavLinks n="4" />
        </nav>
        <SpinButton className={s.spin} />
      </header>
      <main>{children}</main>
      <footer className={s.footer}>
        <p className={`hand ${s.footHand}`}>Eat your veggies and style up</p>
        <div className={s.channels}>
          <ChannelLinks />
        </div>
      </footer>
    </div>
  );
}

function Box({ product, big = false }: { product: Product; big?: boolean }) {
  return (
    <Link
      href={productHref("4", product.id)}
      className={`${s.box} ${big ? s.boxBig : ""}`}
      data-anime={product.collection === "anime" || undefined}
    >
      <span className={s.boxPhoto}>
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes={
            big
              ? "(max-width: 900px) 100vw, 50vw"
              : "(max-width: 900px) 50vw, 25vw"
          }
          style={{ objectPosition: product.image.position }}
        />
      </span>
      <span className={s.boxSleeve}>
        <span className={s.boxName}>{product.name.trim()}</span>
        <span className={s.boxPrice}>
          {product.soldOut ? "Sold out" : taka(product.price)}
        </span>
      </span>
    </Link>
  );
}

function HeroBox({ products }: { products: Product[] }) {
  const [at, setAt] = useState(0);
  const [shut, setShut] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const piece = products[at];
  const next = products[(at + 1) % products.length];

  const openNext = () => {
    if (shut) return;
    setShut(true);
    timer.current = setTimeout(() => {
      setAt((at + 1) % products.length);
      setShut(false);
    }, SHUT_MS);
  };

  return (
    <section className={s.hero}>
      <div className={s.heroSleeve}>
        <h1 className={s.h1}>Good things come in small boxes.</h1>
        <p>
          Rings, bracelets, pendants and anime pieces for men, out of
          Bangladesh.
        </p>
        <a href="#shop" className={s.button}>
          See every box
        </a>
      </div>
      <div className={s.heroTray}>
        {/* The next piece waits underneath, so the lid never opens on a blank. */}
        <Image
          key={next.id}
          src={next.image.src}
          alt=""
          fill
          sizes="(max-width: 900px) 100vw, 55vw"
          style={{ objectPosition: next.image.position }}
        />
        <Image
          key={`${piece.id}-top`}
          src={piece.image.src}
          alt={piece.image.alt}
          fill
          priority
          sizes="(max-width: 900px) 100vw, 55vw"
          style={{ objectPosition: piece.image.position }}
        />
        <span className={s.lid} data-shut={shut || undefined} aria-hidden />
      </div>
      <div className={s.heroStriker}>
        <Link href={productHref("4", piece.id)} className={s.heroPiece}>
          {piece.name.trim()} <b>{taka(piece.price)}</b>
        </Link>
        <button type="button" onClick={openNext} className={s.nextBox}>
          Open another
        </button>
        <span className="sr-only" aria-live="polite">
          {shut ? "" : `Showing ${piece.name.trim()}, ${taka(piece.price)}`}
        </span>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section className={s.order} id="order">
      <div className={s.orderPhoto}>
        <Image
          src={HERO_PORTRAIT.src}
          alt={HERO_PORTRAIT.alt}
          fill
          sizes="(max-width: 900px) 100vw, 45vw"
        />
      </div>
      <div className={s.orderText}>
        <h2 className={s.h2}>How to order</h2>
        <ol>
          <li>Pick a piece and the option you want.</li>
          <li>Send its name to the shop on Instagram, WhatsApp or Facebook.</li>
          <li>The shop replies there and takes the order.</li>
        </ol>
      </div>
    </section>
  );
}

export function MatchboxHome({ products }: HomeProps) {
  const [filter, setFilter] = useState("All");
  const hero = picks(products, [
    "golden-glow",
    "naruto-ring",
    "the-tiger-pulse",
    "survey-corps-pendant",
  ]);
  const labels = [...new Set(products.map((p) => p.categoryLabel))];
  // Classics and characters take turns, because they share one shelf.
  const anime = products.filter((p) => p.collection === "anime");
  const classic = products.filter((p) => p.collection !== "anime");
  const mixed = classic.flatMap((p, i) =>
    i % 3 === 1 && anime[(i - 1) / 3] ? [p, anime[(i - 1) / 3]] : [p],
  );
  const shelf = [...mixed, ...anime.filter((p) => !mixed.includes(p))];
  const shown = shelf.filter(
    (p) =>
      filter === "All" ||
      (filter === "Anime"
        ? p.collection === "anime"
        : p.categoryLabel === filter),
  );

  return (
    <Shell>
      <HeroBox products={hero} />

      <section className={s.shelf} id="shop">
        <div className={s.shelfHead} id="anime">
          <h2 className={s.h2}>Every box on the shelf</h2>
          <div className={s.filters} role="group" aria-label="Show">
            {["All", ...labels, "Anime"].map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={filter === l}
                onClick={() => setFilter(l)}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
        <div className={s.grid}>
          {shown.map((p, i) => (
            <Box key={p.id} product={p} big={i === 0 && shown.length > 2} />
          ))}
          {filter === "All" && (
            <p className={s.slip}>
              <span>Yellow sleeve, classic piece.</span>
              <span>Black sleeve, anime piece.</span>
            </p>
          )}
        </div>
      </section>

      <Steps />
    </Shell>
  );
}

export function MatchboxProduct({ product, rest }: ProductProps) {
  const view = useFrames(product);
  return (
    <Shell>
      <section className={s.product}>
        <div className={s.tray}>
          <Image
            key={view.shown.src}
            src={view.shown.src}
            alt={view.shown.alt}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 56vw"
            style={{ objectPosition: view.shown.position }}
          />
          <span className={s.lid} aria-hidden />
        </div>
        <div className={s.label}>
          <h1 className={s.productName}>{product.name.trim()}</h1>
          <p className={s.productPrice}>{taka(product.price)}</p>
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
        </div>
        <div className={s.striker}>
          <h2>{product.soldOut ? "Sold out. Ask on" : "Order on"}</h2>
          <div className={s.orderLinks}>
            <OrderLinks
              product={product}
              chosen={view.chosen}
              className={s.orderLink}
            />
          </div>
        </div>
      </section>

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
              <Image src={f.src} alt="" fill sizes="110px" />
            </button>
          ))}
        </div>
      )}

      <section className={s.shelf}>
        <div className={s.shelfHead}>
          <h2 className={s.h2}>More boxes</h2>
        </div>
        <div className={s.grid}>
          {rest.map((p) => (
            <Box key={p.id} product={p} />
          ))}
        </div>
      </section>
      <Steps />
    </Shell>
  );
}
