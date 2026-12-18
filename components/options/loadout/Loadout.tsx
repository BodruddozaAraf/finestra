"use client";

/** TEMPORARY. Option 5, Loadout: fill four slots, send the set to the shop. */

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { Anybody } from "next/font/google";
import { Plus, WhatsappLogo, X } from "@phosphor-icons/react/dist/ssr";
import { taka, type Product } from "@/lib/catalogue";
import { OUTBOUND, whatsappHref } from "@/lib/contact";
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
import s from "./loadout.module.css";

const face = Anybody({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--face",
  display: "swap",
  preload: false,
});

/** Where a category is worn. One the shop adds later shows under its own name. */
const WORN: Record<string, string> = {
  rings: "Finger",
  bracelets: "Wrist",
  pendants: "Neck",
  "key rings": "Keys",
};
const ORDER = ["Finger", "Neck", "Wrist", "Keys"];
const slotOf = (p: Product) =>
  WORN[p.categoryLabel.trim().toLowerCase()] ?? p.categoryLabel.trim();

/** What the screen opens with: two classics and two characters. */
const STARTER = [
  "golden-glow",
  "survey-corps-pendant",
  "the-tiger-pulse",
  "death-note-keyring",
];

type Set_ = Record<string, string | null>;
const KEY = "finestra:options:set";

/** The set, kept for the visit so it survives a look at a product page. */
function useSet(products: Product[], pinned?: Product) {
  const slots = [...new Set(products.map(slotOf))].sort(
    (a, b) => (ORDER.indexOf(a) + 1 || 99) - (ORDER.indexOf(b) + 1 || 99),
  );
  const starter: Set_ = Object.fromEntries(
    slots.map((slot) => [
      slot,
      STARTER.find((id) =>
        products.some((p) => p.id === id && slotOf(p) === slot),
      ) ?? null,
    ]),
  );
  if (pinned) starter[slotOf(pinned)] = pinned.id;
  const [set, setSet] = useState<Set_>(starter);

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
      if (saved)
        setSet((now) => ({
          ...now,
          ...saved,
          ...(pinned ? { [slotOf(pinned)]: pinned.id } : {}),
        }));
    } catch {}
  }, [pinned]);

  const put = (slot: string, id: string | null) => {
    const next = { ...set, [slot]: id };
    setSet(next);
    try {
      sessionStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  };

  const pieceIn = (slot: string) => products.find((p) => p.id === set[slot]);
  const chosen = slots.flatMap((slot) => pieceIn(slot) ?? []);
  return { slots, put, pieceIn, chosen };
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className={`${face.variable} ${s.root}`}>
      <header className={s.header}>
        <Link href={homeHref("5")} className={`logo ${s.logo}`}>
          Finestra
        </Link>
        <nav aria-label="Main" className={s.nav}>
          <NavLinks n="5" />
        </nav>
        <SpinButton className={s.spin} />
      </header>
      <main>{children}</main>
      <section className={s.order} id="order">
        <h2 className={s.h2}>How to order</h2>
        <ol>
          <li>Build a set, or open a single piece.</li>
          <li>Send it to the shop on WhatsApp, Instagram or Facebook.</li>
          <li>The shop replies there and takes the order.</li>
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

/** The equip screen: the slots, the drawer for the open slot, the total. */
function Builder({
  products,
  pinned,
  heading,
}: {
  products: Product[];
  pinned?: Product;
  heading: ReactNode;
}) {
  const { slots, put, pieceIn, chosen } = useSet(products, pinned);
  const [open, setOpen] = useState(
    pinned ? (slots.find((x) => x !== slotOf(pinned)) ?? slots[0]) : slots[0],
  );
  const total = chosen.reduce((sum, p) => sum + p.price, 0);
  const message = `Can I know more about this set: ${chosen
    .map((p) => p.name.trim())
    .join(", ")}?`;
  const drawer = products.filter((p) => slotOf(p) === open);

  return (
    <section className={s.builder}>
      <div className={s.slots} role="group" aria-label="Your set">
        {slots.map((slot) => {
          const p = pieceIn(slot);
          return (
            <button
              key={slot}
              type="button"
              className={s.slot}
              aria-pressed={slot === open}
              onClick={() => setOpen(slot)}
            >
              {p ? (
                <Image
                  key={p.id}
                  src={p.image.src}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 900px) 50vw, 34vw"
                  style={{ objectPosition: p.image.position }}
                />
              ) : (
                <Plus size={44} weight="bold" aria-hidden />
              )}
              <span className={s.slotText}>
                <span className={s.slotName}>{slot}</span>
                <span>{p ? p.name.trim() : "Empty"}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className={s.side}>
        <div className={s.intro}>{heading}</div>
        <div className={s.panel}>
          <ul className={s.list}>
            {slots.map((slot) => {
              const p = pieceIn(slot);
              return (
                <li key={slot}>
                  {p ? (
                    <>
                      <Link href={productHref("5", p.id)}>{p.name.trim()}</Link>
                      <span>{taka(p.price)}</span>
                      <button
                        type="button"
                        onClick={() => put(slot, null)}
                        aria-label={`Take ${p.name.trim()} off`}
                      >
                        <X size={15} weight="bold" aria-hidden />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      className={s.listEmpty}
                      onClick={() => setOpen(slot)}
                    >
                      {slot} is empty
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
          <p className={s.total} aria-live="polite">
            <span>
              {chosen.length} {chosen.length === 1 ? "piece" : "pieces"}
            </span>
            <b>{taka(total)}</b>
          </p>
          {chosen.length > 0 ? (
            <a href={whatsappHref(message)} {...OUTBOUND} className={s.send}>
              <WhatsappLogo size={22} weight="fill" aria-hidden />
              Ask about this set
            </a>
          ) : (
            <p className={s.sendNone}>
              Put on at least one piece to ask about it.
            </p>
          )}
        </div>
      </div>

      <div className={s.drawer} id={pinned ? undefined : "shop"}>
        <h2 className={s.drawerTitle}>
          {open}
          <span>{drawer.length} to choose from</span>
        </h2>
        <div
          className={s.rail}
          role="group"
          aria-label={`Pieces for ${open}, scrolls sideways`}
        >
          {drawer.map((p) => {
            const on = pieceIn(open)?.id === p.id;
            return (
              <button
                key={p.id}
                type="button"
                className={s.item}
                aria-pressed={on}
                onClick={() => put(open, on ? null : p.id)}
              >
                <span className={s.itemPhoto}>
                  <Image
                    src={p.image.src}
                    alt=""
                    fill
                    sizes="180px"
                    style={{ objectPosition: p.image.position }}
                  />
                </span>
                <span className={s.itemName}>{p.name.trim()}</span>
                <span className={s.itemPrice}>{taka(p.price)}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Tile({ product }: { product: Product }) {
  return (
    <Link href={productHref("5", product.id)} className={s.tile}>
      <span className={s.tilePhoto}>
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="(max-width: 900px) 50vw, 33vw"
          style={{ objectPosition: product.image.position }}
        />
      </span>
      <span className={s.tileName}>{product.name.trim()}</span>
      <span className={s.tilePrice}>
        {product.soldOut ? "Sold out" : taka(product.price)}
      </span>
    </Link>
  );
}

export function LoadoutHome({ products }: HomeProps) {
  const anime = products.filter((p) => p.collection === "anime");
  const classic = products.filter((p) => p.collection !== "anime");
  return (
    <Shell>
      <Builder
        products={products}
        heading={
          <>
            <h1 className={s.h1}>Build your set</h1>
            <p className={s.lede}>
              Rings, chains and anime pieces for men, out of Bangladesh. Tap a
              slot and swap what&apos;s in it.
            </p>
          </>
        }
      />

      <section className={s.kit} id="anime">
        <h2 className={s.h2}>Character kit</h2>
        <div className={s.kitGrid}>
          {anime.map((p) => (
            <Tile key={p.id} product={p} />
          ))}
        </div>
      </section>
      <section className={s.kit}>
        <h2 className={s.h2}>Everyday kit</h2>
        <div className={`${s.kitGrid} ${s.kitDense}`}>
          {classic.map((p) => (
            <Tile key={p.id} product={p} />
          ))}
        </div>
      </section>
    </Shell>
  );
}

export function LoadoutProduct({ product, products }: ProductProps) {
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
          <dl className={s.stats}>
            <div>
              <dt>Worn on</dt>
              <dd>{slotOf(product)}</dd>
            </div>
            <div>
              <dt>Material</dt>
              <dd>{product.material}</dd>
            </div>
            {product.collectionLabel && (
              <div>
                <dt>Collection</dt>
                <dd>{product.collectionLabel}</dd>
              </div>
            )}
          </dl>
          <h2 className={s.orderTitle}>
            {product.soldOut ? "Sold out. Ask on" : "Order on"}
          </h2>
          <div className={s.orderLinks}>
            <OrderLinks
              product={product}
              chosen={view.chosen}
              className={s.orderLink}
            />
          </div>
        </div>
      </section>
      <Builder
        products={products}
        pinned={product}
        heading={
          <>
            <h2 className={s.h2}>Wear it with</h2>
            <p className={s.lede}>
              {product.name.trim()} is on. Fill the other slots and ask about
              the lot in one message.
            </p>
          </>
        }
      />
      <div className={s.gap} />
    </Shell>
  );
}
