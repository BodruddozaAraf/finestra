"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SpinLink } from "@/components/promo/SpinLink";
import { Chevron } from "@/components/ui/Plate";
import s from "./chrome.module.css";

const ROUTES = [
  { href: "/products", label: "Shop" },
  { href: "/about", label: "Story" },
];

/** The yellow sign at the top of every page. The wordmark is the way home. */
export function SignBoard() {
  const pathname = usePathname();

  return (
    <header className="field-plate sticky top-0 z-40">
      <div className="flex h-[58px] items-center justify-between gap-4 px-4 sm:h-[68px] sm:px-7">
        <Link
          href="/"
          className="logo translate-y-[10px] text-[1.9rem] leading-none sm:translate-y-[12px] sm:text-[2.3rem]"
        >
          Finestra
        </Link>
        <nav aria-label="Main" className="flex items-center sm:gap-2">
          {ROUTES.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              aria-current={pathname === r.href ? "page" : undefined}
              className={s.navLink}
            >
              {r.label}
            </Link>
          ))}
          <SpinLink className={s.spin} />
        </nav>
      </div>
      {/* Teeth in the sign's own yellow, hanging over whatever scrolls by. */}
      <Chevron flip className={s.signTeeth} />
    </header>
  );
}
