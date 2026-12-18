"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CaretDown, CaretRight, List, X } from "@phosphor-icons/react";
import { ProductPlate } from "./ProductPlate";
import type { CategoryInfo, CollectionInfo, Product } from "@/lib/catalogue";

/**
 * The shelf, filtered from a "Browse categories" menu: each category, and
 * inside a category the collections it carries (Anime rings, say), with the
 * collections across every category listed beneath. On a wide screen a
 * category's collections open to its side; on a phone they open under it.
 *
 * The filter lives in the address (?category=, ?collection=, or both), so a
 * filtered shelf can be sent to a friend and the back button steps through.
 */
type Choice = { category?: string; collection?: string };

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
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // An unknown slug, from an old link or a typo, is dropped.
  const category = categories.find((c) => c.id === params.get("category"));
  const collection = collections.find((c) => c.id === params.get("collection"));

  const count = ({ category: cat, collection: col }: Choice) =>
    products.filter(
      (p) => (!cat || p.category === cat) && (!col || p.collection === col),
    ).length;

  /** The collections that have something in this category. */
  const within = (cat: string) =>
    collections.filter((c) => count({ category: cat, collection: c.id }) > 0);

  const title =
    category && collection
      ? `${collection.label}: ${category.label}`
      : (category?.label ?? collection?.label ?? "The whole shelf");

  const shown = products.filter(
    (p) =>
      (!category || p.category === category.id) &&
      (!collection || p.collection === collection.id),
  );
  if (sort !== "shelf") {
    shown.sort((a, b) =>
      sort === "low" ? a.price - b.price : b.price - a.price,
    );
  }

  // Close the menu on a click outside it, or on Escape.
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  function choose(c: Choice) {
    const q = new URLSearchParams();
    if (c.category) q.set("category", c.category);
    if (c.collection) q.set("collection", c.collection);
    const s = q.toString();
    window.history.pushState(null, "", s ? `/products?${s}` : "/products");
    setOpen(false);
    setOpenSub(null);
    // From deep in the shelf, a new filter starts at its first piece.
    const bar = barRef.current;
    if (!bar) return;
    const stuckAt = parseFloat(getComputedStyle(bar).top);
    if (bar.getBoundingClientRect().top <= stuckAt + 1) {
      const start = bar.previousElementSibling!.getBoundingClientRect().bottom;
      window.scrollTo({ top: window.scrollY + start - stuckAt });
    }
  }

  const filtered = Boolean(category || collection);

  return (
    <>
      <div className="px-4 pt-11 pb-6 sm:px-7 sm:pt-16 sm:pb-8">
        <h1 className="banner text-[2.1rem] leading-[0.95] tracking-[-0.025em] sm:text-[3.3rem] lg:text-[4.35rem]">
          {title}
        </h1>
      </div>

      {/* The menu and the sort stay under the sign while the shelf scrolls. */}
      <div
        ref={barRef}
        className="sticky top-[58px] z-30 border-y-[3px] border-[var(--hair)] bg-[var(--ground)] sm:top-[68px]"
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3.5 sm:px-7">
          <div ref={menuRef} className="relative">
            <button
              type="button"
              aria-expanded={open}
              aria-controls="shelf-menu"
              onClick={() => {
                setOpen((o) => !o);
                setOpenSub(null);
              }}
              className="banner flex min-h-[48px] w-[17rem] max-w-[calc(100vw-2rem)] items-center gap-3 border-[3px] border-[var(--color-ink)] bg-[var(--color-ink)] px-4 text-[0.8rem] uppercase leading-none text-[var(--color-tin)]"
            >
              <List size={20} weight="bold" aria-hidden />
              <span className="flex-1 text-left">Browse categories</span>
              <CaretDown
                size={15}
                weight="bold"
                aria-hidden
                className={`transition-transform ${open ? "rotate-180" : ""}`}
              />
            </button>

            {open && (
              <div
                id="shelf-menu"
                className="absolute left-0 top-full z-40 mt-[-3px] w-[17rem] max-w-[calc(100vw-2rem)] border-[3px] border-[var(--color-ink)] bg-[var(--color-tin)] shadow-[6px_6px_0_0_var(--color-plate)]"
              >
                <ul
                  aria-label="Categories"
                  className="max-h-[65svh] overflow-y-auto md:max-h-none md:overflow-visible"
                >
                  <MenuRow
                    label="Everything"
                    count={products.length}
                    on={!filtered}
                    onChoose={() => choose({})}
                  />
                  {categories.map((c) => {
                    const subs = within(c.id);
                    return (
                      <MenuRow
                        key={c.id}
                        label={c.label}
                        count={count({ category: c.id })}
                        on={category?.id === c.id && !collection}
                        onChoose={() => choose({ category: c.id })}
                        subOpen={openSub === c.id}
                        onSub={
                          subs.length > 0
                            ? (show) => setOpenSub(show ? c.id : null)
                            : undefined
                        }
                      >
                        <MenuLink
                          label={`All ${c.label.toLowerCase()}`}
                          count={count({ category: c.id })}
                          on={category?.id === c.id && !collection}
                          onChoose={() => choose({ category: c.id })}
                        />
                        {subs.map((s) => (
                          <MenuLink
                            key={s.id}
                            label={s.label}
                            count={count({ category: c.id, collection: s.id })}
                            on={category?.id === c.id && collection?.id === s.id}
                            onChoose={() =>
                              choose({ category: c.id, collection: s.id })
                            }
                          />
                        ))}
                      </MenuRow>
                    );
                  })}

                  {collections.length > 0 && (
                    <>
                      <li
                        aria-hidden
                        className="banner border-t-[3px] border-[var(--color-ink)] bg-[var(--color-plate)] px-4 py-2 text-[0.7rem] uppercase"
                      >
                        Collections
                      </li>
                      {collections.map((c) => (
                        <MenuRow
                          key={c.id}
                          label={c.label}
                          count={count({ collection: c.id })}
                          on={collection?.id === c.id && !category}
                          onChoose={() => choose({ collection: c.id })}
                          onHover={() => setOpenSub(null)}
                        />
                      ))}
                    </>
                  )}
                </ul>
              </div>
            )}
          </div>

          {filtered && (
            <button
              type="button"
              onClick={() => choose({})}
              className="banner flex min-h-[44px] items-center gap-2 rounded-full border-[3px] border-[var(--hair)] bg-[var(--color-plate)] px-4 text-[0.74rem] uppercase leading-none"
            >
              {title}
              <X size={14} weight="bold" aria-hidden />
              <span className="sr-only">(clear the filter)</span>
            </button>
          )}

          <div className="ml-auto flex items-center gap-4">
            <p role="status" className="hidden font-semibold sm:block">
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
        </div>
      </div>

      <div className="px-4 pt-5 pb-24 sm:px-7 sm:pt-7 sm:pb-28">
        <p className="font-semibold sm:hidden">
          {shown.length} {shown.length === 1 ? "piece" : "pieces"}
        </p>

        {shown.length === 0 ? (
          <div className="mt-5 border-[3px] border-[var(--hair)] px-6 py-16 text-center">
            <p className="banner text-[1.3rem]">Nothing on this shelf yet</p>
            <p className="mx-auto mt-3 max-w-[40ch] leading-relaxed">
              Try another part of the shelf, or message the shop and ask what is
              coming.
            </p>
            <button
              type="button"
              onClick={() => choose({})}
              className="banner mt-6 text-[0.84rem] uppercase underline decoration-[3px] underline-offset-[6px]"
            >
              Show everything
            </button>
          </div>
        ) : (
          <ul className="mt-5 grid grid-cols-2 gap-x-3.5 gap-y-5 sm:mt-0 sm:gap-x-5 sm:gap-y-7 md:grid-cols-3 xl:grid-cols-4">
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

const rowText =
  "flex min-h-[46px] flex-1 items-center justify-between gap-3 px-4 text-left font-semibold";

/**
 * One line of the menu. With children it has a caret: on a wide screen the
 * children open to the side on hover, on a phone they open beneath on a tap.
 */
function MenuRow({
  label,
  count,
  on,
  onChoose,
  subOpen = false,
  onSub,
  onHover,
  children,
}: {
  label: string;
  count: number;
  on: boolean;
  onChoose: () => void;
  subOpen?: boolean;
  onSub?: (show: boolean) => void;
  onHover?: () => void;
  children?: React.ReactNode;
}) {
  const wide = () => window.matchMedia("(min-width: 768px)").matches;
  return (
    <li
      className="relative border-t-[3px] border-[var(--color-ink)] first:border-t-0"
      onMouseEnter={() => {
        if (!wide()) return;
        if (onSub) onSub(true);
        else onHover?.();
      }}
    >
      <div
        className={`flex items-stretch ${on ? "bg-[var(--color-plate)]" : subOpen ? "bg-[var(--color-ink)] text-[var(--color-tin)]" : "hover:bg-[var(--color-ink)] hover:text-[var(--color-tin)]"}`}
      >
        <button type="button" onClick={onChoose} aria-current={on || undefined} className={rowText}>
          {label}
          <span className="tabular-nums">{count}</span>
        </button>
        {onSub && (
          <button
            type="button"
            aria-expanded={subOpen}
            aria-label={`${label}: by collection`}
            onClick={() => onSub(!subOpen)}
            className="flex w-11 shrink-0 items-center justify-center border-l-[3px] border-[var(--color-ink)]"
          >
            <CaretRight
              size={15}
              weight="bold"
              aria-hidden
              className={`transition-transform md:rotate-0 ${subOpen ? "rotate-90" : ""}`}
            />
          </button>
        )}
      </div>
      {onSub && subOpen && (
        <ul
          aria-label={label}
          className="border-t-[3px] border-[var(--color-ink)] bg-[var(--color-tin)] pl-4 md:absolute md:left-full md:top-[-3px] md:ml-[3px] md:w-[15rem] md:border-[3px] md:pl-0 md:shadow-[6px_6px_0_0_var(--color-plate)]"
        >
          {children}
        </ul>
      )}
    </li>
  );
}

function MenuLink({
  label,
  count,
  on,
  onChoose,
}: {
  label: string;
  count: number;
  on: boolean;
  onChoose: () => void;
}) {
  return (
    <li className="border-t-[3px] border-[var(--color-ink)] first:border-t-0">
      <button
        type="button"
        onClick={onChoose}
        aria-current={on || undefined}
        className={`${rowText} w-full ${on ? "bg-[var(--color-plate)]" : "hover:bg-[var(--color-ink)] hover:text-[var(--color-tin)]"}`}
      >
        {label}
        <span className="tabular-nums">{count}</span>
      </button>
    </li>
  );
}
