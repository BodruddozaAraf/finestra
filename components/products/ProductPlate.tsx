import Image from "next/image";
import Link from "next/link";
import { taka, type Product } from "@/lib/catalogue";

/**
 * A plate on the shop page: the same plate as the moving shelf, drawn to hold
 * two across on a phone. The whole plate opens the product; sizes and the way
 * to the shop live there, so the grid stays quiet enough to scan.
 */
export function ProductPlate({
  product,
  eager = false,
  heading: Heading = "h2",
}: {
  product: Product;
  /** For the first row, which is on screen as the page opens. */
  eager?: boolean;
  /** One level under whatever titles the grid. */
  heading?: "h2" | "h3";
}) {
  const shot = product.image;

  return (
    <Link
      href={`/products/${product.id}`}
      className="reg-plate flex h-full flex-col border-[3px] border-[var(--hair)] bg-[var(--ground)]"
    >
      <div className="relative aspect-4/5 overflow-hidden border-b-[3px] border-[var(--hair)]">
        <Image
          src={shot.src}
          alt={shot.alt}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(max-width: 767px) 48vw, (max-width: 1279px) 32vw, 24vw"
          className="object-cover"
          style={{ objectPosition: shot.position }}
        />
        {/* Sold out is a painted band, not a grey tint. */}
        {product.soldOut && (
          <p className="banner absolute top-1/2 w-[140%] -translate-x-[14%] -translate-y-1/2 -rotate-[7deg] border-y-[3px] border-[var(--color-plate)] bg-[var(--color-ink)] py-2 text-center text-[0.8rem] uppercase text-[var(--color-plate)] sm:text-[0.95rem]">
            Sold out
          </p>
        )}
      </div>

      <div className="flex flex-1 flex-col items-start justify-between gap-3 px-3 py-3 sm:flex-row sm:items-center sm:px-4 sm:py-4">
        <Heading className="banner text-[0.78rem] leading-tight [overflow-wrap:anywhere] sm:text-[0.95rem]">
          {product.name}
        </Heading>
        <p className="price-sticker text-[0.85rem] sm:text-[0.95rem]">
          {taka(product.price)}
        </p>
      </div>
    </Link>
  );
}
