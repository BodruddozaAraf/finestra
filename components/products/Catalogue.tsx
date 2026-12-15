"use client";

import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CaretDown } from "@phosphor-icons/react";
import { ProductPlate } from "./ProductPlate";
import type { CategoryInfo, CollectionInfo, Product } from "@/lib/catalogue";

/**
 * One filter at a time: the whole shelf, one category (what the piece is), or
 * one collection (the line it belongs to, across categories). It lives in the
 * address, so a filtered shelf can be sent to a friend and the back button
 * steps through the filters.
 */
type Filter = {
  kind: "all" | "category" | "collection";
  id: string;
  label: string;
  title: string;
  count: number;
};

const SORTS = {
  shelf: "Newest first",
  low: "Price, low to high",
  high: "Price, high to low",
};
type Sort = keyof typeof SORTS;

export function Catalogue({
  products,
  categories,
  collections,
}: {
  products: Product[];
  categories: CategoryInfo[];
  collections: CollectionInfo[];
}) {
  const params = useSearchParams();
  const [sort, setSort] = useState<Sort>("shelf");
  const barRef = useRef<HTMLDivElement>(null);

  const filters: Filter[] = [
    {
      kind: "all",
      id: "",
      label: "Everything",
      title: "The whole shelf",
      count: products.length,
    },
    ...(
      [
        ["category", categories],
        ["collection", collections],
      ] as const
    ).flatMap(([kind, infos]) =>
      infos.map((c) => ({
        kind,
        id: c.id,
        label: c.label,
        title: c.label,
        count: products.filter((p) => p[kind] === c.id).length,
      })),
    ),
  ];

  // An unknown slug, from an old link or a typo, opens the whole shelf.
  const current =
    filters.find((f) => f.kind !== "all" && params.get(f.kind) === f.id) ??
    filters[0];

  const { kind, id } = current;
  const shown =
    kind === "all" ? [...products] : products.filter((p) => p[kind] === id);
  if (sort !== "shelf") {
    shown.sort((a, b) =>
      sort === "low" ? a.price - b.price : b.price - a.price,
    );
  }

  function choose(f: Filter) {
    window.history.pushState(
      null,
      "",
      f.kind === "all" ? "/products" : `/products?${f.kind}=${f.id}`,
    );
    // From deep in the shelf, a new filter starts at its first piece.
    const bar = barRef.current;
    if (!bar) return;
    const stuckAt = parseFloat(getComputedStyle(bar).top);
    if (bar.getBoundingClientRect().top <= stuckAt + 1) {
      const start = bar.previousElementSibling!.getBoundingClientRect().bottom;
      window.scrollTo({ top: window.scrollY + start - stuckAt });
    }
  }

  return (
    <>
      <div className="px-4 pt-11 pb-6 sm:px-7 sm:pt-16 sm:pb-8">
        <h1 className="banner text-[2.1rem] leading-[0.95] tracking-[-0.025em] sm:text-[3.3rem] lg:text-[4.35rem]">
          {current.title}
        </h1>
      </div>

      {/* The filters stay under the sign while the shelf scrolls. */}
      <div
        ref={barRef}
        className="sticky top-[58px] z-30 border-y-[3px] border-[var(--hair)] bg-[var(--ground)] sm:top-[68px]"
      >
        <ul
          aria-label="Filter the shelf"
          className="flex gap-2.5 overflow-x-auto px-4 pt-5 pb-3.5 [scrollbar-width:none] sm:px-7"
        >
          {filters.map((f) => {
            const on = f === current;
            return (
              <li key={`${f.kind}-${f.id}`} className="shrink-0">
                <button
                  type="button"
                  onClick={() => choose(f)}
                  aria-pressed={on}
                  className={`banner flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border-[3px] border-[var(--hair)] px-4 text-[0.78rem] uppercase leading-none ${on ? "bg-[var(--color-plate)]" : "hover:bg-[var(--ink)] hover:text-[var(--ground)]"}`}
                >
                  {f.label}
                  <span className="font-[family-name:var(--font-block)] font-bold tabular-nums">
                    {f.count}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="px-4 pt-5 pb-24 sm:px-7 sm:pt-7 sm:pb-28">
        <div className="flex items-center justify-between gap-4">
          <p role="status" className="font-semibold">
            {shown.length} {shown.length === 1 ? "piece" : "pieces"}
          </p>
          <label className="relative flex items-center">
            <span className="sr-only">Sort by</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="min-h-[44px] appearance-none border-[3px] border-[var(--hair)] bg-[var(--ground)] py-2 pl-3 pr-10 font-semibold"
            >
              {Object.entries(SORTS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
            <CaretDown
              size={16}
              weight="bold"
              aria-hidden
              className="pointer-events-none absolute right-3"
            />
          </label>
        </div>

        {shown.length === 0 ? (
          <div className="mt-5 border-[3px] border-[var(--hair)] px-6 py-16 text-center">
            <p className="banner text-[1.3rem]">Nothing on this shelf yet</p>
            <p className="mx-auto mt-3 max-w-[40ch] leading-relaxed">
              Try another part of the shelf, or message the shop and ask what is
              coming.
            </p>
            <button
              type="button"
              onClick={() => choose(filters[0])}
              className="banner mt-6 text-[0.84rem] uppercase underline decoration-[3px] underline-offset-[6px]"
            >
              Show everything
            </button>
          </div>
        ) : (
          <ul className="mt-5 grid grid-cols-2 gap-x-3.5 gap-y-5 sm:gap-x-5 sm:gap-y-7 md:grid-cols-3 xl:grid-cols-4">
            {shown.map((p, i) => (
              <li key={p.id}>
                <ProductPlate product={p} eager={i < 4} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
