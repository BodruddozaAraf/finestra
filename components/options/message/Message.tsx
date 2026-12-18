"use client";

/** TEMPORARY. Option 7, The Message: ordering here is one message to the shop,
 * so the page shows that message being written.
 * Designed with unslop by Damir Sokolovsky (@heydamir), CC BY 4.0. */

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Onest } from "next/font/google";
import { taka, type Product } from "@/lib/catalogue";
import { productEnquiry } from "@/lib/contact";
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
import s from "./message.module.css";

const face = Onest({
  subsets: ["latin"],
  variable: "--face",
  display: "swap",
  preload: false,
});

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className={`${face.variable} ${s.root}`}>
      <header className={s.header}>
        <Link href={homeHref("7")} className={`logo ${s.logo}`}>
          Finestra
        </Link>
        <nav aria-label="Main" className={s.nav}>
          <NavLinks n="7" />
        </nav>
        <SpinButton className={s.spin} />
      </header>
      <main>
        {children}
        <section className={s.order} id="order">
          <h2 className={s.h2}>How to order</h2>
          <ol>
            <li>Pick a piece and the option you want</li>
            <li>Send its name on Instagram, WhatsApp or Facebook</li>
            <li>The shop replies there and takes the order</li>
          </ol>
        </section>
      </main>
      <footer className={s.footer}>
        <p className="hand">Eat your veggies and style up</p>
        <div className={s.channels}>
          <ChannelLinks />
        </div>
      </footer>
    </div>
  );
}

/** The message as the shop will get it: the photo, then the shop's wording. */
function Bubble({
  src,
  alt,
  position,
  text,
}: {
  src: string;
  alt: string;
  position?: string;
  text: string;
}) {
  return (
    <div className={s.bubble}>
      <div className={s.bubblePhoto}>
        <Image
          key={src}
          src={src}
          alt={alt}
          fill
          priority
          sizes="(max-width: 900px) 90vw, 44vw"
          style={{ objectPosition: position }}
        />
      </div>
      <p aria-live="polite">{text}</p>
    </div>
  );
}

/** A group of pieces as justified rows, so every row fills the page. */
function Rows({ products }: { products: Product[] }) {
  return (
    <div className={s.rows}>
      {products.map((p) => (
        <Link key={p.id} href={productHref("7", p.id)} className={s.piece}>
          <span className={s.piecePhoto}>
            <Image
              src={p.image.src}
              alt={p.image.alt}
              fill
              sizes="(max-width: 900px) 50vw, 40vw"
              style={{ objectPosition: p.image.position }}
            />
          </span>
          <span className={s.pieceText}>
            <span>{p.name.trim()}</span>
            <span>{p.soldOut ? "Sold out" : taka(p.price)}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}

export function MessageHome({ products }: HomeProps) {
  const choices = picks(products, [
    "ruby-fire",
    "naruto-ring",
    "arctic-storm",
    "survey-corps-pendant",
    "star-signet",
  ]);
  const [at, setAt] = useState(0);
  const piece = choices[at] ?? choices[0];
  const anime = products.filter((p) => p.collection === "anime");
  const classic = products.filter((p) => p.collection !== "anime");
  const labels = [...new Set(classic.map((p) => p.categoryLabel))];

  if (!piece) return <Shell>{null}</Shell>;

  return (
    <Shell>
      <section className={s.hero}>
        <div className={s.heroText}>
          <h1 className={s.h1}>Pick a piece, message the shop, wear it</h1>
          <p className={s.sub}>
            Rings, bracelets, pendants and anime pieces for men, out of
            Bangladesh. Ordering is one message.
          </p>
          <a href="#shop" className={s.button}>
            See all {products.length} pieces
          </a>
        </div>
        <div className={s.chat}>
          <Bubble
            src={piece.image.src}
            alt={piece.image.alt}
            position={piece.image.position}
            text={productEnquiry(piece.name)}
          />
          <div className={s.compose}>
            <div
              className={s.tray}
              role="group"
              aria-label="Piece to ask about"
            >
              {choices.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={i === at}
                  aria-label={p.name.trim()}
                  onClick={() => setAt(i)}
                >
                  <Image
                    src={p.image.src}
                    alt=""
                    fill
                    sizes="64px"
                    style={{ objectPosition: p.image.position }}
                  />
                </button>
              ))}
            </div>
            <Link href={productHref("7", piece.id)} className={s.button}>
              See it, {taka(piece.price)}
            </Link>
          </div>
        </div>
      </section>

      <div id="shop" className={s.shelf}>
        <section id="anime" className={s.series}>
          <div className={s.head}>
            <h2 className={s.h2}>From the series you watch</h2>
            <p>Naruto, Jujutsu Kaisen, Attack on Titan and Death Note</p>
          </div>
          <Rows products={anime} />
        </section>
        {labels.map((label) => {
          const items = classic.filter((p) => p.categoryLabel === label);
          return (
            <section key={label}>
              <div className={s.head}>
                <h2 className={s.h2}>{label}</h2>
                <p>
                  {items.length} {items.length === 1 ? "piece" : "pieces"}, from{" "}
                  {taka(Math.min(...items.map((p) => p.price)))}
                </p>
              </div>
              <Rows products={items} />
            </section>
          );
        })}
      </div>
    </Shell>
  );
}

export function MessageProduct({ product, rest }: ProductProps) {
  const view = useFrames(product);
  const name = product.name.trim();
  return (
    <Shell>
      <section className={s.product}>
        <div className={s.photos}>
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
                  <Image src={f.src} alt="" fill sizes="96px" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className={s.details}>
          <h1 className={s.h1}>{name}</h1>
          <p className={s.price}>{taka(product.price)}</p>
          <p className={s.story}>{product.story}</p>
          <p className={s.material}>{product.material}</p>
          <Chips
            product={product}
            view={view}
            group={s.chipGroup}
            label={s.chipLabel}
            list={s.chips}
            chip={s.chip}
          />
          <div className={s.send}>
            <h2>
              {product.soldOut ? "Sold out, but you can ask" : "Your message"}
            </h2>
            <p className={s.sendText} aria-live="polite">
              {productEnquiry(
                view.chosen.length
                  ? `${name} (${view.chosen.join(", ")})`
                  : name,
              )}
            </p>
            <div className={s.orderLinks}>
              <OrderLinks
                product={product}
                chosen={view.chosen}
                className={s.orderLink}
              />
            </div>
          </div>
        </div>
      </section>
      <div className={s.shelf}>
        <section>
          <div className={s.head}>
            <h2 className={s.h2}>More to ask about</h2>
          </div>
          <Rows products={rest} />
        </section>
      </div>
    </Shell>
  );
}
