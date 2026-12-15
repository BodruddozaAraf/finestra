import type { Metadata } from "next";
import { Catalogue } from "@/components/products/Catalogue";
import { getCatalogue } from "@/lib/sanity";

export const metadata: Metadata = {
  title: "Shop | Finestra",
  description:
    "Rings, bracelets, pendants, and anime pieces from Finestra Bangladesh.",
  // The filtered views (?category=, ?collection=) are the same shelf.
  alternates: { canonical: "/products" },
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; collection?: string }>;
}) {
  // Read here so the page is rendered per request and a filtered link arrives
  // already filtered; Catalogue picks the filter out of the address itself.
  const [, { categories, collections, products }] = await Promise.all([
    searchParams,
    getCatalogue(),
  ]);

  return (
    <main>
      <Catalogue
        products={products}
        categories={categories}
        collections={collections}
      />
    </main>
  );
}
