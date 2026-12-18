"use client";

/** TEMPORARY. The bar that flips between studies and between their pages. */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { OPTIONS, SAMPLE_PRODUCT } from "./meta";
import s from "./switcher.module.css";

/** Each study draws its own header, footer and Spin & Win button, so the live
 * ones stand aside. The wheel's dialog itself is left alone. */
const HIDE_LIVE_CHROME = `body > header, body > footer, body > div:has(> button[aria-label="Hide Spin & Win"]) { display: none !important }`;

export function OptionSwitcher() {
  const [, , n, page, id] = usePathname().split("/");
  const onProduct = page === "product";
  const product = onProduct && id ? id : SAMPLE_PRODUCT;
  const current = n ?? "1";

  return (
    <div className={s.bar} data-option-switcher>
      <style>{HIDE_LIVE_CHROME}</style>
      <Link href="/options" className={s.label}>
        All eight
      </Link>
      <nav aria-label="Design options" className={s.group}>
        {OPTIONS.map((o) => (
          <Link
            key={o.n}
            href={
              onProduct
                ? `/options/${o.n}/product/${product}`
                : `/options/${o.n}`
            }
            aria-current={o.n === n ? "page" : undefined}
            aria-label={`Option ${o.n}: ${o.name}`}
          >
            {o.n}
            <span className={s.name}>{o.name}</span>
          </Link>
        ))}
      </nav>
      <nav aria-label="Page" className={s.group}>
        <Link
          href={`/options/${current}`}
          aria-current={n && !onProduct ? "page" : undefined}
        >
          Home
        </Link>
        <Link
          href={`/options/${current}/product/${product}`}
          aria-current={onProduct ? "page" : undefined}
        >
          Product
        </Link>
      </nav>
    </div>
  );
}
