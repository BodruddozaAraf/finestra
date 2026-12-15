import { ProductRail } from "@/components/products/ProductRail";
import { getCatalogue } from "@/lib/sanity";

/** The homepage's cut of the shelf, on the shared rail. With nothing marked
 * for the shelf in the Studio it shows the first pieces instead. */
export async function ShelfRail() {
  const { products } = await getCatalogue();
  const picked = products.filter((p) => p.onShelf);
  return (
    <ProductRail
      title="On the shelf this week"
      products={picked.length > 0 ? picked : products.slice(0, 8)}
      more={{ href: "/products", label: "The whole shelf" }}
    />
  );
}
