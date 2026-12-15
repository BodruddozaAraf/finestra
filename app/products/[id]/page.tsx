import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaretLeft } from "@phosphor-icons/react/dist/ssr";
import { ProductBroadside } from "@/components/products/ProductBroadside";
import { ProductRail } from "@/components/products/ProductRail";
import { Seam } from "@/components/ui/Plate";
import { JsonLd } from "@/components/ui/JsonLd";
import { alongside } from "@/lib/catalogue";
import { getCatalogue, getProduct } from "@/lib/sanity";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/** A 1200x630 JPEG cut from the product photo, the size share previews want. */
function shareImage(src: string) {
  const url = new URL(src);
  url.searchParams.set("w", "1200");
  url.searchParams.set("h", "630");
  url.searchParams.set("fit", "crop");
  url.searchParams.set("fm", "jpg");
  url.searchParams.set("q", "80");
  return url.toString();
}

/**
 * Every product published at build time is prerendered. One published later
 * renders on its first visit and is cached from then on, so a new product never
 * waits for a redeploy.
 */
export async function generateStaticParams() {
  const { products } = await getCatalogue();
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata(
  props: PageProps<"/products/[id]">,
): Promise<Metadata> {
  const { id } = await props.params;
  const product = await getProduct(id);
  if (!product) return { title: "Product not found | Finestra" };

  const description = `${product.story} ${product.material}.`.trim();
  const image = shareImage(product.image.src);

  return {
    title: `${product.name} | Finestra`,
    description,
    alternates: { canonical: `/products/${product.id}` },
    openGraph: {
      type: "website",
      title: `${product.name} | Finestra`,
      description,
      url: `/products/${product.id}`,
      images: [{ url: image, width: 1200, height: 630, alt: product.image.alt || product.name }],
    },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

export default async function ProductPage(props: PageProps<"/products/[id]">) {
  const { id } = await props.params;
  const { products } = await getCatalogue();
  const product = products.find((p) => p.id === id);
  if (!product) notFound();

  const rest = alongside(product, products);
  // Named for the category only while the rail holds nothing else.
  const restTitle = rest.every((p) => p.category === product.category)
    ? `The rest of the ${product.categoryLabel.toLowerCase()}`
    : "More from the shelf";

  const url = `${SITE_URL}/products/${product.id}`;

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name.trim(),
          description: `${product.story} ${product.material}.`.trim(),
          image: [product.image, ...product.frames].map((p) => p.src),
          sku: product.id,
          category: product.categoryLabel,
          material: product.material || undefined,
          brand: { "@type": "Brand", name: SITE_NAME },
          offers: {
            "@type": "Offer",
            url,
            price: product.price,
            priceCurrency: "BDT",
            availability: product.soldOut
              ? "https://schema.org/OutOfStock"
              : "https://schema.org/InStock",
            itemCondition: "https://schema.org/NewCondition",
          },
        }}
      />
      {/* The route strip. Navigation only: the product's name is the page's h1,
          down in the broadside, so nothing up here is an eyebrow for it. */}
      <section className="bg-[var(--ground)]">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-4 sm:px-7">
          <Link
            href="/products"
            className="banner flex items-center gap-2 text-[0.76rem] uppercase leading-none underline decoration-[3px] underline-offset-[6px]"
          >
            <CaretLeft size={13} weight="bold" />
            The whole shelf
          </Link>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href={`/products?category=${product.category}`}
              className="banner text-[0.76rem] uppercase leading-none underline decoration-[3px] underline-offset-[6px]"
            >
              {product.categoryLabel}
            </Link>
            {product.collection && (
              <Link
                href={`/products?collection=${product.collection}`}
                className="banner text-[0.76rem] uppercase leading-none underline decoration-[3px] underline-offset-[6px]"
              >
                {product.collectionLabel}
              </Link>
            )}
          </div>
        </div>
      </section>

      <ProductBroadside product={product} />

      {/* Straight under the order buttons it explains, and the yellow band
          between the two white ones. */}
      <section className="field-plate">
        <Seam from="tin" to="plate" />
        <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-7 sm:py-16">
          <h2 className="banner max-w-[20ch] text-[1.7rem] leading-[0.98] tracking-[-0.02em] sm:text-[2.4rem]">
            How to order
          </h2>
          <div className="mt-7 grid max-w-[80ch] gap-5 text-[1rem] leading-relaxed sm:grid-cols-2 sm:gap-10">
            <p>
              Nothing is bought or paid for on this site. It shows the range;
              the order itself happens in a message to the shop.
            </p>
            <p>
              Instagram, WhatsApp, or Facebook, whichever you already use. Send
              the name of the piece and the options you want.
            </p>
          </div>
        </div>
      </section>

      <ProductRail title={restTitle} products={rest} after="plate" />
    </main>
  );
}
