import type { Product } from "@/lib/catalogue";

/** TEMPORARY. The pieces the shop put on the homepage first, then the rest. */
export const shelfOrder = (products: Product[]) =>
  [...products].sort((a, b) => Number(b.onShelf) - Number(a.onShelf));
