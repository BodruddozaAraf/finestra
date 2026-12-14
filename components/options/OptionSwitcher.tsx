"use client";

/**
 * TEMPORARY. The fixed bar across the top of /options and /options/1|2|3,
 * so the client can flip between the three colour studies without touching
 * the address bar. Deleted with app/options and the rest of
 * components/options once an option is chosen.
 *
 * Rendered once, by app/options/layout.tsx, so it stays mounted while the
 * pages swap underneath it.
 */

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { OPTIONS } from "./meta";
import s from "./options.module.css";

/** The live header and footer are hidden under /options (index included):
 * the bar replaces them, and each option draws its own. */
const HIDE_LIVE_CHROME = `body:has([data-option-switcher]) > header,body:has([data-option-switcher]) > footer{display:none !important}`;

export function OptionSwitcher() {
  const pathname = usePathname();
  const current = OPTIONS.find((o) => pathname === `/options/${o.n}`)?.n;

  // next/link keeps the scroll position when the new page is still in view,
  // which would drop the client halfway down the next option. Start each
  // switch at the top instead (not on first load, so a reload keeps its place).
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div data-option-switcher className={s.switcher}>
      <style>{HIDE_LIVE_CHROME}</style>
      <Link
        href="/options"
        className={s.switcherLabel}
        aria-current={current === undefined ? "page" : undefined}
        title="All three options, side by side"
      >
        <span>Design options</span>
        <span className={s.switcherLabelSub}>temporary preview</span>
      </Link>

      <nav aria-label="Design options" className={s.switcherNav}>
        {OPTIONS.map((o) => {
          const on = o.n === current;
          return (
            <Link
              key={o.n}
              href={`/options/${o.n}`}
              aria-current={on ? "page" : undefined}
              aria-label={`Option ${o.n}: ${o.name}`}
              title={`Option ${o.n}: ${o.name} (${o.short.toLowerCase()})`}
              className={`${s.switcherBtn} ${on ? s.switcherBtnOn : ""}`}
            >
              <span className="banner leading-none">
                <span className="hidden sm:inline">Option </span>
                {o.n}
              </span>
              <span className={s.switcherBtnName}>{o.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
