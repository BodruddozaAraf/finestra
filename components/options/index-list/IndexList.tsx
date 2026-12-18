"use client";

/** TEMPORARY. Option 6, The Index: the whole range as one list of names, and
 * one yellow plate that shows whichever name you are on.
 * Designed with unslop by Damir Sokolovsky (@heydamir), CC BY 4.0. */

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Hanken_Grotesk } from "next/font/google";
import { taka, type Product } from "@/lib/catalogue";
import {
  ChannelLinks,
  Chips,
  NavLinks,
  OrderLinks,
  SpinButton,
  homeHref,
  productHref,
  useFrames,
  type HomeProps,
  type ProductProps,
} from "../shared";
import s from "./index-list.module.css";

const face = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--face",
  display: "swap",
  preload: false,
});

/** The signature: an open band, the shape of the shop's adjustable rings. */
function Band() {
  return (
    <svg viewBox="0 0 24 24" className={s.band} aria-hidden>
      <path
        d="M9 20.5a9 9 0 1 1 6 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className={`${face.variable} ${s.root}`}>
      <header className={s.header}>
        <Link href={homeHref("6")} className={`logo ${s.logo}`}>
          Finestra
        </Link>
        <nav aria-label="Main" className={s.nav}>
          <NavLinks n="6" />
        </nav>
        <SpinButton className={s.spin} />
      </header>
      <main>{children}</main>
      <section className={s.order} id="order">
        <h2 className={s.h2}>How to order</h2>
        <ol>
          <li>Pick a piece and the option you want</li>
          <li>Send its name to the shop on Instagram, WhatsApp or Facebook</li>
          <li>The shop replies there and takes the order</li>
        </ol>
      </section>
      <footer className={s.footer}>
        <p className="hand">Eat your veggies and style up</p>
        <div className={s.channels}>
          <ChannelLinks />
        </div>
      </footer>
    </div>
  );
}

/** Anime pieces are their own group; the rest go by category. */
function groupsOf(products: Product[]) {
  const groups = new Map<string, Product[]>();
  for (const p of products) {
    const key = p.collection === "anime" ? "Anime" : p.categoryLabel.trim();
    groups.set(key, [...(groups.get(key) ?? []), p]);
  }
  return [...groups].sort(
    ([a], [b]) => Number(a === "Anime") - Number(b === "Anime"),
  );
}

function Row({
  product,
  on = false,
  onPoint,
}: {
  product: Product;
  on?: boolean;
  onPoint?: () => void;
}) {
  return (
    <li>
      <Link
        href={productHref("6", product.id)}
        className={s.row}
        data-on={on || undefined}
        data-piece={product.id}
        onMouseEnter={onPoint}
        onFocus={onPoint}
      >
        <Band />
        <span className={s.rowPhoto}>
          <Image
            src={product.image.src}
            alt=""
            fill
            sizes="64px"
            style={{ objectPosition: product.image.position }}
          />
        </span>
        <span className={s.rowName}>{product.name.trim()}</span>
        <span className={s.rowPrice}>
          {product.soldOut ? "Sold out" : taka(product.price)}
        </span>
      </Link>
    </li>
  );
}

export function IndexHome({ products }: HomeProps) {
  const groups = groupsOf(products);
  const all = groups.flatMap(([, items]) => items);
  const [on, setOn] = useState(
    () => all.find((p) => p.id === "golden-glow")?.id ?? all[0]?.id,
  );
  const list = useRef<HTMLDivElement>(null);
  const piece = all.find((p) => p.id === on) ?? all[0];

  // With no pointer to hover with, the row nearest the plate is the one shown.
  useEffect(() => {
    if (!window.matchMedia("(max-width: 900px)").matches || !list.current)
      return;
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting)
            setOn((e.target as HTMLElement).dataset.piece ?? "");
      },
      { rootMargin: "-62% 0px -30% 0px" },
    );
    for (const row of list.current.querySelectorAll("[data-piece]"))
      seen.observe(row);
    return () => seen.disconnect();
  }, []);

  if (!piece) return <Shell>{null}</Shell>;

  return (
    <Shell>
      <div className={s.home}>
        <div className={s.intro}>
          <h1 className={s.h1}>
            {all.length} rings, bracelets, pendants and anime pieces for men
          </h1>
          <p className={s.sub}>
            From {taka(Math.min(...all.map((p) => p.price)))}, out of Bangladesh
          </p>
        </div>

        <div className={s.plate}>
          <Link href={productHref("6", piece.id)} className={s.platePhoto}>
            {/* Keyed, so a new piece fades in over the plate. */}
            <Image
              key={piece.id}
              src={piece.image.src}
              alt={piece.image.alt}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 46vw"
              style={{ objectPosition: piece.image.position }}
            />
          </Link>
          <div className={s.plateText}>
            <div>
              <p className={s.plateName}>{piece.name.trim()}</p>
              <p className={s.plateStory}>{piece.story}</p>
            </div>
            <Link href={productHref("6", piece.id)} className={s.button}>
              See it, {taka(piece.price)}
            </Link>
          </div>
        </div>

        <div className={s.list} id="shop" ref={list}>
          {groups.map(([label, items]) => (
            <section
              key={label}
              id={label === "Anime" ? "anime" : undefined}
              className={s.group}
            >
              <h2 className={s.groupName}>
                {label} <span>{items.length}</span>
              </h2>
              <ul>
                {items.map((p) => (
                  <Row
                    key={p.id}
                    product={p}
                    on={p.id === piece.id}
                    onPoint={() => setOn(p.id)}
                  />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </Shell>
  );
}

export function IndexProduct({ product, products }: ProductProps) {
  const view = useFrames(product);
  const groups = groupsOf(products);
  const [label, items] =
    groups.find(([, g]) => g.some((p) => p.id === product.id)) ?? groups[0];
  const others = groups.filter(([l]) => l !== label);

  return (
    <Shell>
      <div className={s.product}>
        <div className={s.plate}>
          <div className={s.platePhoto}>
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
          <h1 className={s.h1}>{product.name.trim()}</h1>
          <p className={s.price}>{taka(product.price)}</p>
          <p className={s.story}>{product.story}</p>
          <Chips
            product={product}
            view={view}
            group={s.chipGroup}
            label={s.chipLabel}
            list={s.chips}
            chip={s.chip}
          />
          <dl className={s.facts}>
            <div>
              <dt>Material</dt>
              <dd>{product.material}</dd>
            </div>
            <div>
              <dt>Type</dt>
              <dd>{product.categoryLabel}</dd>
            </div>
          </dl>
          <div className={s.orderLinks}>
            <OrderLinks
              product={product}
              chosen={view.chosen}
              className={s.orderLink}
            />
          </div>
          <p className={s.note}>
            {product.soldOut
              ? "Sold out. Ask the shop about the next one."
              : "These open a message to the shop. Nothing is paid for here."}
          </p>
        </div>
      </div>

      <div className={s.rest}>
        {[[label, items] as const, ...others].map(([l, g]) => (
          <section key={l} className={s.group}>
            <h2 className={s.groupName}>
              {l} <span>{g.length}</span>
            </h2>
            <ul>
              {g.map((p) => (
                <Row key={p.id} product={p} on={p.id === product.id} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Shell>
  );
}
