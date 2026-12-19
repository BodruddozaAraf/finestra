import type { MetadataRoute } from "next";
import { getCatalogue } from "@/lib/sanity";
import { SITE_URL } from "@/lib/site";

/**
 * Every public page: home, the shelf, the about page, the two policy pages, and one entry per
 * published product.
 * Read through the same cached catalogue query as the pages, so a product the
 * shop publishes appears here as soon as the publish webhook refreshes it.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products } = await getCatalogue();

  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/products`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.5 },
    {
      url: `${SITE_URL}/delivery-returns`,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    ...products.map((p) => ({
      url: `${SITE_URL}/products/${p.id}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
