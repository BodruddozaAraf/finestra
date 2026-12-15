"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Seam } from "@/components/ui/Plate";

const ROUTES = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/about", label: "About" },
];

export function SignBoard() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 field-plate">
      <div className="flex h-[58px] items-center justify-between gap-4 px-4 sm:h-[68px] sm:px-7">
        <Link
          href="/"
          className="logo translate-y-[10px] text-[1.9rem] leading-none text-[var(--color-ink)] sm:translate-y-[12px] sm:text-[2.3rem]"
        >
          Finestra
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {ROUTES.map((r) => {
            const here = pathname === r.href;
            return (
              <Link
                key={r.href}
                href={r.href}
                aria-current={here ? "page" : undefined}
                className={[
                  // Tighter on phones: three words and the wordmark have to
                  // share a 375px sign.
                  "banner px-2 py-2 text-[0.7rem] uppercase leading-none text-[var(--color-ink)] sm:px-4 sm:text-[0.78rem]",
                  // Current route is marked, not coloured: an ink underscore,
                  // painted under the word.
                  here
                    ? "border-b-[4px] border-[var(--color-ink)]"
                    : "border-b-[4px] border-transparent",
                ].join(" ")}
              >
                {r.label}
              </Link>
            );
          })}
        </nav>
      </div>
      {/* The first seam: the yellow sign biting into the black band every page
          opens with. */}
      <Seam from="plate" to="ink" />
    </header>
  );
}
