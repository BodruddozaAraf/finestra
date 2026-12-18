"use client";

import Image from "next/image";
import Link from "next/link";
import { LozengeLink } from "@/components/ui/Lozenge";
import { useRef } from "react";
import { useCreepRail } from "@/components/ui/useCreepRail";
import { taka, type Product } from "@/lib/catalogue";

/**
 * The shelf rail, defined once.
 *
 * One horizontal run of painted plates. Rank comes from cell count, so the
 * rail carries more products than a row of cards could without any plate
 * growing louder than its neighbour. The homepage uses it for the week's
 * shelf and a product page uses it for the rest of the category; it is the same
 * family both times, which is why it lives in one file.
 *
 * The rail creeps sideways on its own whenever the shelf is wider than the
 * screen. A shelf short enough to fit sits still, shown once.
 * The product list is rendered several times back to back and the rail rests
 * in the middle run, wrapping by exactly one run whenever it leaves it, so
 * there is nothing to see: a true loop, not a scroll that hits an end and
 * snaps back. Nothing stops it except a hand actually on the shelf: drag it
 * with a mouse, or swipe it on a phone, and it holds still exactly as long
 * as you're holding it.
 */
export function ProductRail({
  title,
  products,
  more,
  className = "",
}: {
  title: string;
  products: Product[];
  more?: { href: string; label: string; tone?: "field" | "tin" | "ink" };
  className?: string;
}) {
  const railRef = useRef<HTMLUListElement>(null);
  const copies = useCreepRail(railRef, products.length);

  if (products.length === 0) return null;

  return (
    <section className={`py-14 sm:py-20 ${className}`}>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 px-4 sm:px-7">
        <h2 className="banner text-[1.9rem] leading-none tracking-[-0.02em] sm:text-[2.6rem]">
          {title}
        </h2>
        {more && (
          <LozengeLink
            href={more.href}
            tone={more.tone ?? "field"}
            className="px-7 py-3.5 text-[0.85rem]"
          >
            {more.label}
          </LozengeLink>
        )}
      </div>

      {/* The rail starts on the container's gutter and runs off the right
          edge, so the shelf reads as longer than the screen. The list is
          repeated — only the middle run, where the rail rests, is exposed
          to assistive tech and tab order — purely so the loop always has a
          seamless run on either side to wrap onto. Touch-action is left to
          the browser so a finger pans the rail natively; the callout is off
          so a lingering press on a plate doesn't open a link preview. */}
      <ul
        ref={railRef}
        className={`mt-8 flex gap-5 overflow-x-auto px-4 pb-6 select-none [-webkit-touch-callout:none] [scrollbar-width:none] sm:px-7 ${copies > 1 ? "cursor-grab active:cursor-grabbing" : ""}`}
      >
        {Array.from({ length: copies }, () => products).flat().map((p, i) => {
          const run = Math.floor(i / products.length);
          const dupe = copies > 1 && run !== 1;
          const shot = p.image;
          return (
            <li
              key={`${p.id}-${run}`}
              aria-hidden={dupe || undefined}
              className="w-[74vw] shrink-0 sm:w-[320px] lg:w-[340px]"
            >
              <Link
                href={`/products/${p.id}`}
                tabIndex={dupe ? -1 : undefined}
                draggable={false}
                className="reg-plate block bg-[var(--ground)] border-[3px] border-[var(--hair)]"
              >
                <div className="relative aspect-4/5 overflow-hidden border-b-[3px] border-[var(--hair)] bg-[var(--color-tin)]">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    draggable={false}
                    sizes="(max-width: 640px) 74vw, 340px"
                    className="object-cover"
                    style={{ objectPosition: shot.position }}
                  />
                  {/* Sold out is a painted band, not a grey tint. */}
                  {p.soldOut && (
                    <p className="banner absolute top-1/2 w-[140%] -translate-x-[14%] -translate-y-1/2 -rotate-[7deg] border-y-[3px] border-[var(--color-plate)] bg-[var(--color-ink)] py-2 text-center text-[0.95rem] uppercase text-[var(--color-plate)]">
                      Sold out
                    </p>
                  )}
                </div>
                <div className="px-4 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="banner text-[0.95rem] leading-tight">
                      {p.name}
                    </span>
                    <span className="price-sticker text-[0.9rem]">
                      {taka(p.price)}
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
