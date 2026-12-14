/**
 * TEMPORARY. One full-length mock homepage plus a product block, in one of
 * the three colour studies. Deleted with app/options once an option is
 * chosen.
 *
 * The live site's sections are copied here rather than imported, so the
 * colour can be re-assigned without touching (or depending on the internals
 * of) shared components another hand is editing. Only data is imported:
 * the catalogue, the homepage photographs, and the shop's contact links.
 *
 * Everything is static: the shelf scrolls by hand rather than creeping, and
 * the Instagram button does not copy the enquiry first. Those behaviours are
 * the live site's and are not what is being compared here.
 */

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { FacebookLogo } from "@phosphor-icons/react/dist/ssr";
import { taka, type Product } from "@/lib/catalogue";
import {
  CHANNEL_MARKS,
  CHANNELS,
  INSTAGRAM_DM,
  OUTBOUND,
  productEnquiry,
  whatsappHref,
} from "@/lib/contact";
import { EDITORIAL, HERO_PORTRAIT } from "@/lib/images";
import { getCatalogue } from "@/lib/sanity";
import type { Opt } from "./meta";
import s from "./options.module.css";

const Y = "var(--y)";
const K = "var(--k)";
const W = "var(--w)";

/** The live header and footer are hidden on these pages only, so each
 * option shows its own. Keyed on the mock's own marker. */
const HIDE_LIVE_CHROME = `body:has([data-option-mock]) > header,body:has([data-option-mock]) > footer{display:none !important}`;

export async function OptionMock({ opt }: { opt: Opt }) {
  const { products } = await getCatalogue();
  const shelf = (products.some((p) => p.onShelf)
    ? products.filter((p) => p.onShelf)
    : products
  ).slice(0, 8);
  const piece = shelf.find((p) => p.frames.length > 0) ?? shelf[0];

  return (
    <div
      data-option-mock
      className={`${s.mock} ${opt === 3 ? s.v3 : ""}`}
    >
      <style>{HIDE_LIVE_CHROME}</style>

      <Header opt={opt} />
      <main>
        <Hero opt={opt} />
        {shelf.length > 0 && <Shelf opt={opt} products={shelf} />}
        <Diptych opt={opt} />
        <Reviews opt={opt} />
        <Closing opt={opt} />
      </main>
      <Footer opt={opt} />

      {piece && (
        <>
          <MetaStrip>And on a product page, in the same option ↓</MetaStrip>
          <ProductBlock opt={opt} product={piece} />
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Small parts                                                         */
/* ------------------------------------------------------------------ */

function Chev({
  tooth,
  behind,
  up = false,
  className = "",
}: {
  tooth?: string;
  behind?: string;
  up?: boolean;
  className?: string;
}) {
  const style = {
    ...(tooth ? { "--chev": tooth } : {}),
    ...(behind ? { backgroundColor: behind } : {}),
  } as CSSProperties;
  return (
    <div
      aria-hidden
      className={`${s.chev} ${up ? s.chevUp : ""} ${className}`}
      style={style}
    />
  );
}

function Cta({
  href,
  children,
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
}) {
  const cls = `${s.cta} px-8 py-4 text-[0.85rem] ${className}`;
  return external ? (
    <a href={href} {...OUTBOUND} className={cls}>
      {children}
    </a>
  ) : (
    <a href={href} className={cls}>
      {children}
    </a>
  );
}

function SampleMark() {
  return (
    <span className="banner inline-block border-2 border-dashed border-current px-2 py-1 text-[0.58rem] uppercase leading-none tracking-[0.06em] opacity-80">
      Sample
    </span>
  );
}

function MetaStrip({ children }: { children: ReactNode }) {
  return (
    <p className="border-y-2 border-dashed border-black bg-white px-4 py-3 text-center text-[0.85rem] font-semibold text-black">
      {children}
    </p>
  );
}

function Tagline({ id }: { id: string }) {
  return (
    <div className="mt-5 max-w-[520px] text-[var(--text)]">
      <svg
        viewBox="0 0 520 74"
        className="w-full"
        role="img"
        aria-label="Eat your veggies and style up"
      >
        <path id={id} d="M8,54 C130,14 330,14 512,44" fill="none" stroke="none" />
        <text className="hand" fill="currentColor" fontSize="40" letterSpacing="0.5">
          <textPath href={`#${id}`} startOffset="2%">
            Eat your veggies and style up
          </textPath>
        </text>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

const NAV = [
  { href: "#top", label: "Home" },
  { href: "#shelf", label: "Shop" },
  { href: "#hands", label: "About" },
];

function Header({ opt }: { opt: Opt }) {
  // 1 and 2 keep the live yellow sign. 3 letters the sign on the black board
  // and keeps yellow for the wordmark alone.
  const surface = opt === 3 ? s.board : s.field;
  return (
    <header className={`sticky top-[var(--switch-h,0px)] z-40 ${surface}`}>
      <div className="flex h-[58px] items-center justify-between gap-4 px-4 sm:h-[68px] sm:px-7">
        <a
          href="#top"
          className={`logo translate-y-[10px] text-[1.9rem] leading-none sm:translate-y-[12px] sm:text-[2.3rem] ${
            opt === 3 ? "text-[var(--y)]" : "text-[var(--k)]"
          }`}
        >
          Finestra
        </a>
        <nav className="flex items-center gap-1 sm:gap-2">
          {NAV.map((r, i) => (
            <a
              key={r.href}
              href={r.href}
              aria-current={i === 0 ? "page" : undefined}
              className={`banner border-b-[4px] px-2 py-2 text-[0.7rem] uppercase leading-none text-[var(--text)] sm:px-4 sm:text-[0.78rem] ${
                i === 0 ? "border-[var(--hair)]" : "border-transparent"
              }`}
            >
              {r.label}
            </a>
          ))}
        </nav>
      </div>
      {opt === 1 && <Chev tooth={K} behind={Y} />}
      {/* The hoarding's first seam: the yellow sign biting into the black band. */}
      {opt === 2 && <Chev tooth={Y} behind={K} />}
      {opt === 3 && <Chev tooth={W} behind={K} />}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero({ opt }: { opt: Opt }) {
  return (
    <section
      id="top"
      className={`relative ${s.board} ${opt === 2 ? "z-10" : ""}`}
    >
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-4 pt-10 pb-16 sm:px-7 md:grid-cols-[1.15fr_0.85fr] md:gap-12 md:pt-14 md:pb-20">
        <div>
          <h1 className="banner text-[1.95rem] leading-[0.94] tracking-[-0.025em] sm:text-[2.9rem] md:text-[3.5rem] lg:text-[4.35rem]">
            <span className="block">Rings, chains,</span>
            <span className="block">and characters.</span>
          </h1>
          <Tagline id={`ribbon-opt-${opt}`} />
          <p className="mt-4 max-w-[46ch] text-[1.02rem] leading-relaxed sm:text-[1.1rem]">
            Men&apos;s accessories out of Bangladesh. Classic pieces and anime
            pieces, on one shelf.
          </p>
          <div className="mt-8">
            <Cta href="#shelf">Shop the shelf</Cta>
          </div>
        </div>

        <HeroPhoto opt={opt} />
      </div>

      {opt !== 2 && <div aria-hidden className={`${s.dots} absolute bottom-0 left-0`} />}
    </section>
  );
}

function HeroPhoto({ opt }: { opt: Opt }) {
  const photo = (
    <Image
      src={HERO_PORTRAIT.src}
      alt={HERO_PORTRAIT.alt}
      fill
      priority
      sizes="(max-width: 768px) 92vw, 42vw"
      className="object-cover"
    />
  );

  if (opt === 1) {
    // Mounted on a white tin panel with the yellow plate out of register
    // behind it: the photo is read against white, on the black board.
    return (
      <div className="mx-auto w-full max-w-[380px] md:max-w-[440px]">
        <div className={`${s.tin} ${s.regWide} border-[3px] border-[var(--k)] p-3 sm:p-4`}>
          <div className="relative aspect-4/5 overflow-hidden border-[3px] border-[var(--hair)] bg-[var(--k)]">
            {photo}
          </div>
        </div>
      </div>
    );
  }

  if (opt === 2) {
    // The cinema-banner portrait breaking out of the black band into the
    // white one below it.
    return (
      <div className="relative z-10 mb-[-110px] md:mb-[-170px] md:self-end">
        <div
          className={`relative mx-auto aspect-4/5 w-full max-w-[380px] overflow-hidden border-[3px] border-[var(--w)] bg-[var(--k)] md:max-w-[440px] ${s.regWide}`}
          style={{ "--reg": Y } as CSSProperties}
        >
          {photo}
        </div>
      </div>
    );
  }

  // A signwriter's double keyline, in white.
  return (
    <div className="mx-auto w-full max-w-[380px] md:max-w-[440px]">
      <div className="border-[3px] border-[var(--w)] p-[7px]">
        <div className="relative aspect-4/5 overflow-hidden border-[3px] border-[var(--w)] bg-[var(--k)]">
          {photo}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Shelf                                                               */
/* ------------------------------------------------------------------ */

function Shelf({ opt, products }: { opt: Opt; products: Product[] }) {
  const surface = opt === 2 ? s.tin : s.board;
  const pad =
    opt === 2
      ? "pb-14 sm:pb-20"
      : "border-t-[3px] border-[var(--hair)] py-14 sm:py-20";

  return (
    <section id="shelf" className={`${surface} ${pad}`}>
      {/* Option 2: the black band's seam, and room for the hero portrait
          that breaks down into this band. */}
      {opt === 2 && (
        <>
          <Chev tooth={K} behind={W} />
          <div aria-hidden className="h-[84px] md:h-[130px]" />
        </>
      )}
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-end justify-between gap-x-6 gap-y-3 px-4 sm:px-7">
        <h2 className="banner text-[1.9rem] leading-none tracking-[-0.02em] sm:text-[2.6rem]">
          On the shelf this week
        </h2>
        <Link
          href="/products"
          className="banner text-[0.78rem] uppercase leading-none text-[var(--text)] underline decoration-[var(--hair)] decoration-[3px] underline-offset-[6px]"
        >
          The whole shelf
        </Link>
      </div>

      <ul className={`${s.rail} mt-8`}>
        {products.map((p) => (
          <li key={p.id} className="w-[74vw] max-w-[320px] sm:w-[300px]">
            <ShelfCard opt={opt} product={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function ShelfCard({ opt, product: p }: { opt: Opt; product: Product }) {
  // 1 and 2: a white tin mount, black keyline, yellow plate behind.
  // 3: the black board with a white keyline, the price the yellow mark.
  const plate =
    opt === 3
      ? `${s.board} border-[3px] border-[var(--hair)]`
      : `${s.tin} ${s.reg} border-[3px] border-[var(--hair)]`;

  return (
    <Link href={`/products/${p.id}`} className={`block ${plate}`}>
      <div
        className={`relative aspect-4/5 overflow-hidden border-b-[3px] border-[var(--hair)] ${
          opt === 3 ? "bg-[var(--k)]" : "bg-[var(--w)]"
        }`}
      >
        <Image
          src={p.image.src}
          alt={p.image.alt}
          fill
          sizes="(max-width: 640px) 74vw, 300px"
          className="object-cover"
          style={{ objectPosition: p.image.position }}
        />
        {p.soldOut && <SoldOutBand />}
      </div>
      <div className="px-4 py-4">
        <div className="flex items-start justify-between gap-3">
          <span className="banner text-[0.95rem] leading-tight text-[var(--ink)]">
            {p.name}
          </span>
          {opt === 2 ? (
            <span className={`${s.sticker} shrink-0 text-[0.9rem]`}>
              {taka(p.price)}
            </span>
          ) : (
            <span className="shrink-0 text-[0.98rem] font-semibold tabular-nums text-[var(--price)]">
              {taka(p.price)}
            </span>
          )}
        </div>
        <p className="mt-1 text-[0.86rem] leading-snug opacity-75">
          {p.material}
        </p>
      </div>
    </Link>
  );
}

function SoldOutBand() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center">
      <p className="banner w-[140%] -translate-x-[14%] -rotate-[7deg] border-y-[3px] border-[var(--y)] bg-[var(--k)] py-2 text-center text-[0.95rem] uppercase text-[var(--y)]">
        Sold out
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Diptych                                                             */
/* ------------------------------------------------------------------ */

const PANES = [
  {
    key: "classic",
    title: "The everyday hand",
    body: "Signets, plain bands, chain bracelets, cord pendants. The pieces you put on without thinking about it and take off last.",
    shot: EDITORIAL.classic,
  },
  {
    key: "character",
    title: "The character hand",
    body: "Charms, keyrings, and stands for the series you actually watch. Made to sit on the same wrist as everything above.",
    shot: EDITORIAL.character,
  },
];

function Diptych({ opt }: { opt: Opt }) {
  if (opt === 2) {
    // The yellow band: black lettering straight on the field, and the frame
    // carried on a white plate out of register behind it.
    return (
      <section id="hands" className={`${s.field}`}>
        <Chev tooth={W} behind={Y} />
        <div className="mx-auto max-w-[1400px] px-4 pt-12 pb-16 sm:px-7 sm:pt-16 sm:pb-24">
          <h2 className="banner max-w-[20ch] text-[2.1rem] leading-[1.02] tracking-[-0.02em] sm:text-[3rem]">
            Two hands, one shelf
          </h2>
          <div className={`mt-8 grid border-[3px] border-[var(--hair)] md:grid-cols-2 ${s.regWide}`}>
            {PANES.map((pane, i) => (
              <article
                key={pane.key}
                className={
                  i === 0
                    ? "border-b-[3px] border-[var(--hair)] md:border-b-0 md:border-r-[3px]"
                    : ""
                }
              >
                <PanePhoto shot={pane.shot} />
                <div className="px-5 py-7 sm:px-8 sm:py-9">
                  <h3 className="banner text-[1.15rem] leading-tight sm:text-[1.35rem]">
                    {pane.title}
                  </h3>
                  <p className="mt-3 max-w-[48ch] text-[1rem] leading-relaxed">
                    {pane.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="hands" className={`${s.board} px-4 pb-16 sm:px-7 sm:pb-24 ${opt === 3 ? "pt-4" : ""}`}>
      <div className="mx-auto max-w-[1400px]">
        <div className="border-[3px] border-[var(--hair)]">
          {opt === 1 ? (
            <div className={`${s.field} border-b-[3px] border-[var(--hair)] px-5 py-6 sm:px-8 sm:py-8`}>
              <h2 className="banner max-w-[20ch] text-[1.85rem] leading-[1.02] tracking-[-0.02em] sm:text-[2.7rem]">
                Two hands, one shelf
              </h2>
            </div>
          ) : (
            // Option 3: white lettering, and the screen's one yellow mark is
            // the painter's script.
            <div className="border-b-[3px] border-[var(--hair)] px-5 py-6 sm:px-8 sm:py-8">
              <h2 className="leading-none">
                <span className="banner block text-[1.85rem] tracking-[-0.02em] sm:text-[2.7rem]">
                  Two hands,
                </span>
                <span className="hand mt-1 block text-[2.6rem] leading-[0.9] text-[var(--y)] sm:text-[3.4rem]">
                  one shelf
                </span>
              </h2>
            </div>
          )}

          <div className="grid md:grid-cols-2">
            {PANES.map((pane, i) => (
              <article
                key={pane.key}
                className={`flex flex-col ${
                  i === 0
                    ? "border-b-[3px] border-[var(--hair)] md:border-b-0 md:border-r-[3px]"
                    : ""
                }`}
              >
                <PanePhoto shot={pane.shot} />
                {/* Option 1: the reading copy sits on white tin. */}
                <div
                  className={`flex-1 px-5 py-7 sm:px-8 sm:py-9 ${opt === 1 ? s.tin : ""}`}
                >
                  <h3 className="banner text-[1.15rem] leading-tight sm:text-[1.35rem]">
                    {pane.title}
                  </h3>
                  <p className="mt-3 max-w-[48ch] text-[1rem] leading-relaxed">
                    {pane.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PanePhoto({ shot }: { shot: { src: string; alt: string } }) {
  return (
    <div className="relative aspect-16/10 overflow-hidden border-b-[3px] border-[var(--hair)] bg-[var(--k)]">
      <Image
        src={shot.src}
        alt={shot.alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-contain"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Reviews                                                             */
/* ------------------------------------------------------------------ */

/** Stand-ins: the same placeholder shots the live strip uses in development. */
const SHOTS = Array.from({ length: 6 }, (_, i) => ({
  src: `/reviews/placeholder-${i + 1}.svg`,
  alt: `Placeholder chat screenshot ${i + 1}, standing in for a real customer message.`,
}));

const RECS = [
  {
    quote:
      "Placeholder recommendation. The real one goes here, word for word, as the customer wrote it on Facebook.",
    name: "Placeholder",
  },
  {
    quote:
      "Placeholder recommendation. A second customer's words about the piece they ordered and how it arrived.",
    name: "Placeholder",
  },
  {
    quote:
      "Placeholder recommendation. A third, shorter one, to check the plates still line up.",
    name: "Placeholder",
  },
];

function Reviews({ opt }: { opt: Opt }) {
  const surface = opt === 2 ? s.tin : s.board;

  return (
    <section
      aria-labelledby={`reviews-${opt}`}
      className={`${surface} ${opt === 2 ? "" : "border-t-[3px] border-[var(--hair)]"} pb-14 sm:pb-20`}
    >
      {opt === 2 && <Chev tooth={Y} behind={W} />}
      <div className="mx-auto max-w-[1400px] px-4 pt-14 sm:px-7 sm:pt-20">
        <h2 id={`reviews-${opt}`} className="leading-none">
          <span className="banner block text-[1.9rem] tracking-[-0.02em] sm:text-[2.6rem] md:text-[3.1rem]">
            Word from
          </span>
          <span
            className={`hand mt-1 block text-[2.6rem] leading-[0.9] sm:text-[3.4rem] md:text-[4rem] ${
              opt === 1 ? "text-[var(--w)]" : opt === 3 ? "text-[var(--y)]" : ""
            }`}
          >
            the Finestra Fam
          </span>
        </h2>
        <p className="mt-5 max-w-[50ch] text-[1rem] leading-relaxed">
          What customers sent the shop once their pieces arrived, straight out
          of the inbox, and what they left on the Facebook page.
        </p>
      </div>

      <ul className={`${s.rail} mt-10`}>
        {SHOTS.map((shot) => (
          <li key={shot.src} className="w-[44vw] max-w-[210px] py-1 sm:w-[220px] sm:max-w-none">
            <figure
              className={`border-[3px] ${
                opt === 3
                  ? "border-[var(--hair)]"
                  : `border-[var(--k)] ${s.reg}`
              }`}
              style={opt === 1 ? ({ "--reg": Y } as CSSProperties) : undefined}
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                width={360}
                height={640}
                className="block h-auto w-full"
              />
            </figure>
          </li>
        ))}
      </ul>

      <ul className="mx-auto mt-10 grid max-w-[1400px] gap-7 px-4 sm:mt-14 sm:px-7 md:grid-cols-2 xl:grid-cols-3">
        {RECS.map((r, i) => (
          <li key={i}>
            <RecPlate opt={opt} quote={r.quote} name={r.name} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function RecPlate({ opt, quote, name }: { opt: Opt; quote: string; name: string }) {
  // 1: white tin on the black board. 2: a yellow field plate on the white
  // band, black plate behind. 3: black plate, white keyline.
  const plate =
    opt === 1
      ? `${s.tin} ${s.reg}`
      : opt === 2
        ? `${s.field} ${s.reg}`
        : s.board;
  const style = opt === 2 ? ({ "--reg": K } as CSSProperties) : undefined;

  return (
    <figure
      className={`flex h-full flex-col border-[3px] border-[var(--hair)] ${plate}`}
      style={style}
    >
      <div
        className={`flex items-center gap-2 px-4 py-3 ${
          opt === 3
            ? "border-b-[3px] border-[var(--hair)] text-[var(--w)]"
            : "bg-[var(--k)] text-[var(--w)]"
        }`}
      >
        <FacebookLogo
          size={20}
          weight="fill"
          aria-hidden
          className={`shrink-0 ${opt === 3 ? "text-[var(--w)]" : "text-[var(--y)]"}`}
        />
        <span className="text-[0.82rem] font-semibold leading-none">
          Recommended on Facebook
        </span>
      </div>
      <blockquote className="flex-1 px-5 pt-5 pb-6">
        <span aria-hidden className="banner block h-[1.6rem] text-[3rem] leading-none text-[var(--ink)]">
          &ldquo;
        </span>
        <p className="mt-2 text-[1.02rem] leading-relaxed">{quote}</p>
      </blockquote>
      <figcaption className="flex items-center justify-between gap-4 border-t-[3px] border-[var(--hair)] px-5 py-3">
        <span className="banner text-[0.9rem] leading-tight text-[var(--ink)]">{name}</span>
        <SampleMark />
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Closing banner                                                      */
/* ------------------------------------------------------------------ */

function Closing({ opt }: { opt: Opt }) {
  const surface = opt === 1 ? s.field : s.board;
  return (
    <section className={surface}>
      {opt === 1 && <Chev tooth={K} behind={Y} />}
      {opt === 2 && <Chev tooth={W} behind={K} />}
      {opt === 3 && <Chev tooth={W} behind={K} />}
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-7 sm:py-24">
        <p className="banner text-[2.1rem] leading-[0.95] tracking-[-0.025em] text-[var(--ink)] sm:text-[3.4rem] md:text-[4.4rem]">
          Visualize.
          <br />
          Stylize.
          <br />
          Execute.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-5">
          <Cta href="#shelf">Shop the shelf</Cta>
          <p className="max-w-[34ch] text-[0.95rem] leading-relaxed">
            Orders happen in a message. Find the shop on Instagram, WhatsApp,
            or Facebook.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

function Footer({ opt }: { opt: Opt }) {
  const surface = opt === 2 ? s.field : s.board;
  return (
    <footer className={surface}>
      {/* The yellow closing banner biting into the board. */}
      {opt === 1 && <Chev tooth={Y} behind={K} />}
      {opt === 2 && <Chev tooth={K} behind={Y} />}
      {opt === 3 && <Chev tooth={W} up />}

      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-14 sm:px-7 md:grid-cols-[1.4fr_1fr_1fr] md:gap-8">
        <div>
          <p
            className={`hand text-[3.1rem] leading-[0.9] ${
              opt === 2 ? "text-[var(--k)]" : "text-[var(--y)]"
            }`}
          >
            Finestra
          </p>
          <p className="mt-3 max-w-[38ch] text-[0.95rem] leading-relaxed">
            Men&apos;s accessories out of Bangladesh since 2018. Rings,
            bracelets, pendants, and pieces for the characters you already
            care about.
          </p>
        </div>

        <nav className="flex flex-col items-start gap-3">
          {[
            { href: "/products", label: "Shop the shelf" },
            { href: "/products?collection=anime", label: "Anime pieces" },
            { href: "/about", label: "About Finestra" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="banner text-[0.85rem] uppercase text-[var(--text)] underline decoration-[var(--hair)] decoration-[3px] underline-offset-[6px]"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col items-start gap-3">
          {CHANNELS.map((c) => {
            const Mark = CHANNEL_MARKS[c.id];
            return (
              <a
                key={c.id}
                href={c.href}
                {...OUTBOUND}
                className="flex items-center gap-2 text-[0.95rem]"
              >
                <Mark size={22} weight="fill" />
                {c.handle || c.name}
              </a>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t-[3px] border-[var(--hair)] px-4 py-4 text-[0.78rem] sm:px-7">
        <p>© {new Date().getFullYear()} Finestra Bangladesh</p>
        <p className="opacity-75">
          Website by{" "}
          <a
            href="https://www.bodruddozaaraf.me/work/finestra"
            target="_blank"
            rel="noopener"
            className="underline underline-offset-2"
          >
            Bodruddoza Araf
          </a>
        </p>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* Product page block                                                  */
/* ------------------------------------------------------------------ */

function ProductBlock({ opt, product: p }: { opt: Opt; product: Product }) {
  const frames = [p.image, ...p.frames].slice(0, 4);
  const enquiry = productEnquiry(p.name);
  const [instagram, whatsapp, facebook] = CHANNELS;
  const IgMark = CHANNEL_MARKS.instagram;
  const WaMark = CHANNEL_MARKS.whatsapp;
  const FbMark = CHANNEL_MARKS.facebook;

  // 1: one white tin sheet on the black board, yellow plate behind.
  // 2: a white band; the sheet is ink keylines on white, the specs a yellow field.
  // 3: the black board, white keylines, yellow price and buttons.
  const section = opt === 2 ? s.tin : s.board;
  const sheet =
    opt === 1
      ? `${s.tin} ${s.regWide} border-[3px] border-[var(--k)]`
      : "border-[3px] border-[var(--hair)]";
  const photoGround = opt === 3 ? "bg-[var(--k)]" : "bg-[var(--w)]";

  const specs = [
    { label: "Category", value: p.categoryLabel },
    ...(p.collectionLabel ? [{ label: "Collection", value: p.collectionLabel }] : []),
    { label: "Material", value: p.material },
  ];

  return (
    <section className={`${section} px-4 py-10 sm:px-7 sm:py-14`}>
      <div className="mx-auto max-w-[1400px]">
        <div className={sheet}>
          <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)]">
            <div className="border-b-[3px] border-[var(--hair)] lg:border-b-0 lg:border-r-[3px]">
              <div className={`relative aspect-4/5 overflow-hidden sm:aspect-square lg:aspect-6/5 ${photoGround}`}>
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                  style={{ objectPosition: p.image.position }}
                />
                {p.soldOut && <SoldOutBand />}
              </div>
              {frames.length > 1 && (
                <ul className="flex gap-3 border-t-[3px] border-[var(--hair)] px-4 py-4">
                  {frames.map((f, i) => (
                    <li
                      key={`${f.src}-${i}`}
                      className={`pb-2 ${i === 0 ? "border-b-[4px] border-[var(--hair)]" : "border-b-[4px] border-transparent"}`}
                    >
                      <div className={`relative h-16 w-16 overflow-hidden border-[3px] border-[var(--hair)] sm:h-20 sm:w-20 ${photoGround}`}>
                        <Image
                          src={f.src}
                          alt=""
                          fill
                          sizes="80px"
                          className={`object-cover ${i === 0 ? "" : "opacity-70"}`}
                          style={{ objectPosition: f.position }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex flex-col px-5 py-7 sm:px-8 sm:py-9 lg:justify-center">
              <h2 className="banner text-[1.7rem] leading-[1.02] tracking-[-0.025em] sm:text-[2.2rem]">
                {p.name}
              </h2>

              <p className="mt-4">
                {opt === 2 ? (
                  <span className={`${s.sticker} text-[1.5rem] sm:text-[1.7rem]`}>
                    {taka(p.price)}
                  </span>
                ) : (
                  <span className="text-[1.5rem] font-semibold leading-none tabular-nums text-[var(--price)] sm:text-[1.75rem]">
                    {taka(p.price)}
                  </span>
                )}
              </p>

              <p className="mt-5 max-w-[42ch] text-[1.02rem] leading-relaxed">
                {p.story}
              </p>
              <p className="mt-3 text-[0.9rem] leading-snug opacity-75">
                {p.material}
              </p>

              {p.options.map((group) => (
                <div key={group.label} className="mt-7">
                  <p className="text-[0.78rem] uppercase tracking-[0.04em] opacity-75">
                    {group.label}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {group.values.map((v) => (
                      <li
                        key={v.label}
                        className={`rounded-full border-[3px] px-4 py-2 text-[0.88rem] ${
                          v.soldOut
                            ? "border-dashed border-[var(--hair)] line-through opacity-60"
                            : "border-[var(--hair)]"
                        }`}
                      >
                        {v.label}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="pt-8">
                <p className="banner mb-3 text-[0.76rem] uppercase leading-none text-[var(--ink)]">
                  Order on
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={INSTAGRAM_DM}
                    {...OUTBOUND}
                    className={`${s.cta} gap-1.5 px-2 py-4 text-[0.76rem] sm:text-[0.82rem]`}
                  >
                    <IgMark size={18} weight="fill" className="shrink-0" />
                    {instagram.name}
                  </a>
                  <a
                    href={whatsappHref(enquiry)}
                    {...OUTBOUND}
                    className={`${s.cta} gap-1.5 px-2 py-4 text-[0.76rem] sm:text-[0.82rem]`}
                  >
                    <WaMark size={18} weight="fill" className="shrink-0" />
                    {whatsapp.name}
                  </a>
                </div>
                <a
                  href={facebook.href}
                  {...OUTBOUND}
                  className="banner mt-5 inline-flex items-center gap-2 text-[0.76rem] uppercase leading-none text-[var(--text)] underline decoration-[var(--hair)] decoration-[3px] underline-offset-[6px]"
                >
                  <FbMark size={17} weight="fill" />
                  {facebook.name}
                </a>
                <p className="mt-4 max-w-[40ch] text-[0.88rem] leading-relaxed opacity-80">
                  Send the shop the name of the piece and the options you want.
                </p>
              </div>
            </div>
          </div>

          <dl className="grid gap-[3px] border-t-[3px] border-[var(--hair)] bg-[var(--hair)] sm:grid-cols-3">
            {specs.map((sp) => (
              <div
                key={sp.label}
                className={`px-5 py-5 sm:px-6 ${opt === 2 ? s.field : "bg-[var(--ground)]"}`}
              >
                <dt className="banner text-[0.74rem] uppercase leading-none text-[var(--ink)]">
                  {sp.label}
                </dt>
                <dd className="mt-2 text-[0.92rem] leading-relaxed">{sp.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
