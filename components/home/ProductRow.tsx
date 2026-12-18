import { LozengeLink } from "@/components/ui/Lozenge";
import { ProductPlate } from "@/components/products/ProductPlate";
import type { Product } from "@/lib/catalogue";
import { BEST_SELLER_IDS, NEW_ARRIVALS_COLLECTION, SHELF_ROW } from "@/lib/home";
import { getCatalogue } from "@/lib/sanity";

export async function BestSellers() {
  const { products } = await getCatalogue();
  const picked = BEST_SELLER_IDS.flatMap(
    (id) => products.find((p) => p.id === id) ?? [],
  );
  return (
    <ProductRow
      id="best-sellers"
      title="Best sellers"
      products={picked}
      more={{ href: "/products", label: "The whole shelf" }}
      className="border-t-[3px] border-[var(--hair)]"
    />
  );
}

/** The character pieces, on the yellow field so the row reads as its own. */
export async function NewArrivals() {
  const { products } = await getCatalogue();
  return (
    <ProductRow
      id="new-arrivals"
      title="New arrivals"
      products={products
        .filter((p) => p.collection === NEW_ARRIVALS_COLLECTION)
        .slice(0, SHELF_ROW)}
      more={{
        href: `/products?collection=${NEW_ARRIVALS_COLLECTION}`,
        label: "All anime pieces",
        // The yellow button would vanish on the yellow field.
        tone: "tin",
      }}
      className="field-plate border-y-[3px] border-[var(--hair)]"
    />
  );
}

/** A still row of plates, where the Featured strip above it moves. */
function ProductRow({
  id,
  title,
  products,
  more,
  className,
}: {
  id: string;
  title: string;
  products: Product[];
  more: { href: string; label: string; tone?: "field" | "tin" | "ink" };
  className: string;
}) {
  if (products.length === 0) return null;

  return (
    <section aria-labelledby={id} className={className}>
      <div className="px-4 py-14 sm:px-7 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <h2
            id={id}
            className="banner text-[1.9rem] leading-none tracking-[-0.02em] sm:text-[2.6rem]"
          >
            {title}
          </h2>
          <LozengeLink
            href={more.href}
            tone={more.tone ?? "field"}
            className="px-7 py-3.5 text-[0.85rem]"
          >
            {more.label}
          </LozengeLink>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 lg:grid-cols-4">
          {products.map((p) => (
            // The white mount keeps the plates white on the yellow field.
            <li key={p.id} className="tin-plate">
              <ProductPlate product={p} heading="h3" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
