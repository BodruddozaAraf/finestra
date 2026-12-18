"use client";

/** TEMPORARY. Option 3, Manga Page: white paper, slanted panels, tall letters. */

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Big_Shoulders } from "next/font/google";
import { taka, type Product } from "@/lib/catalogue";
import { EDITORIAL } from "@/lib/images";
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
import s from "./manga.module.css";

const face = Big_Shoulders({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--face",
  display: "swap",
  preload: false,
});

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className={`${face.variable} ${s.root}`}>
      <header className={s.header}>
        <Link href={homeHref("3")} className={`logo ${s.logo}`}>
          Finestra
        </Link>
        <nav aria-label="Main" className={s.nav}>
          <NavLinks n="3" />
        </nav>
        <SpinButton className={s.spin} />
      </header>
      <main>{children}</main>
      <footer className={s.footer} id="order">
        <div>
          <h2 className={s.h2}>How to order</h2>
          <ol>
            <li>Pick a piece and the option you want.</li>
            <li>
              Send its name to the shop on Instagram, WhatsApp or Facebook.
            </li>
            <li>The shop replies there and takes the order.</li>
          </ol>
        </div>
        <div className={s.channels}>
          <ChannelLinks />
          <p>© {new Date().getFullYear()} Finestra Bangladesh</p>
        </div>
      </footer>
    </div>
  );
}

function Panel({ product }: { product: Product }) {
  return (
    <Link href={productHref("3", product.id)} className={s.panel}>
      <span className={s.panelPhoto}>
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="(max-width: 900px) 55vw, 30vw"
          style={{ objectPosition: product.image.position }}
        />
      </span>
      <span className={s.panelText}>
        <span className={s.panelName}>{product.name.trim()}</span>
        <span className={s.panelPrice}>
          {product.soldOut ? "Sold out" : taka(product.price)}
        </span>
      </span>
    </Link>
  );
}

export function MangaHome({ products }: HomeProps) {
  const front = picks(products, [
    "death-note-keyring",
    "survey-corps-pendant",
    "prison-realm-ring",
  ]);
  const anime = products.filter((p) => p.collection === "anime").slice(0, 4);
  const classic = products.filter((p) => p.collection !== "anime");

  return (
    <Shell>
      <section className={s.hero}>
        <div className={s.heroPanels}>
          {front.map((p) => (
            <Link key={p.id} href={productHref("3", p.id)}>
              <Image
                src={p.image.src}
                alt={p.image.alt}
                fill
                priority
                sizes="(max-width: 900px) 60vw, 34vw"
                style={{ objectPosition: p.image.position }}
              />
              <span className={s.sfx}>
                {p.name.trim()}
                <b>{taka(p.price)}</b>
              </span>
            </Link>
          ))}
        </div>
        <div className={s.heroText}>
          <h1 className={s.h1}>Wear the character.</h1>
          <p>
            Anime pieces and classic rings, bracelets and pendants for men, out
            of Bangladesh.
          </p>
          <a href="#shop" className={s.button}>
            Shop the shelf
          </a>
        </div>
        <div className={s.heroStrip}>
          <p className="hand">Eat your veggies and style up</p>
        </div>
      </section>

      <section className={s.shop} id="shop">
        <h2 className={s.h2}>The classics</h2>
        <div className={s.strip}>
          {classic.slice(0, 4).map((p) => (
            <Panel key={p.id} product={p} />
          ))}
        </div>
        <div className={`${s.strip} ${s.stripBack}`}>
          {classic.slice(4, 8).map((p) => (
            <Panel key={p.id} product={p} />
          ))}
        </div>
        <div className={s.strip}>
          {classic.slice(8, 12).map((p) => (
            <Panel key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className={s.anime} id="anime">
        <div className={s.animeHead}>
          <h2 className={s.h1}>The characters</h2>
          <p>
            Naruto, Jujutsu Kaisen, Attack on Titan, Death Note. Made to sit on
            the same hand as everything above.
          </p>
        </div>
        <div className={s.strip}>
          {anime.map((p) => (
            <Panel key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className={s.everyday}>
        <div className={s.everydayText}>
          <h2 className={s.h2}>Visualize. Stylize. Execute.</h2>
          <p>
            Signets, plain bands, chain bracelets, cord pendants. The pieces you
            put on without thinking about it and take off last.
          </p>
        </div>
        <div className={s.everydayPhoto}>
          <Image
            src={EDITORIAL.character.src}
            alt={EDITORIAL.character.alt}
            fill
            sizes="(max-width: 900px) 100vw, 60vw"
          />
        </div>
      </section>
    </Shell>
  );
}

export function MangaProduct({ product, rest }: ProductProps) {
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
              sizes="(max-width: 900px) 100vw, 56vw"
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
                  <Image src={f.src} alt="" fill sizes="110px" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className={s.nameplate}>
            <h1 className={s.h1}>{product.name.trim()}</h1>
            <p className={s.productPrice}>{taka(product.price)}</p>
          </div>
          <div className={s.particulars}>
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
                {product.soldOut
                  ? "Sold out. Ask about it"
                  : "Order this piece"}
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
        </div>
      </section>

      <section className={s.shop}>
        <div className={s.animeHead}>
          <h2 className={s.h2}>More from the shelf</h2>
        </div>
        <div className={s.strip}>
          {rest.map((p) => (
            <Panel key={p.id} product={p} />
          ))}
        </div>
      </section>
    </Shell>
  );
}
