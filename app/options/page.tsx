import type { Metadata } from "next";
import Link from "next/link";
import { OPTIONS } from "@/components/options/meta";

/** TEMPORARY index of the colour studies. See app/options/README.md. */
export const metadata: Metadata = {
  title: "White, three ways (temporary) | Finestra",
  robots: { index: false, follow: false },
};

export default function OptionsIndex() {
  return (
    <main className="bg-[var(--color-ink)] px-4 py-14 text-[var(--color-tin)] sm:px-7 sm:py-20">
      <div className="mx-auto max-w-[860px]">
        <h1 className="banner text-[2rem] leading-[0.98] tracking-[-0.025em] text-[var(--color-plate)] sm:text-[3rem]">
          White, three ways
        </h1>
        <p className="mt-4 max-w-[58ch] text-[1.02rem] leading-relaxed">
          Three ways to bring white into the black and yellow site as a real
          third colour. Same world, same type, same sections: only where each
          colour goes changes. Each page is a full homepage with a product
          page block at the foot. Temporary: this page and the three options
          are removed once one is picked.
        </p>

        <ol className="mt-10 grid gap-5">
          {OPTIONS.map((o) => (
            <li key={o.n}>
              <Link
                href={`/options/${o.n}`}
                className="tin-plate reg-plate block border-[3px] border-[var(--color-ink)] px-5 py-5 sm:px-7 sm:py-6"
              >
                <span className="banner block text-[1.2rem] leading-tight sm:text-[1.45rem]">
                  Option {o.n}: {o.name}
                </span>
                <span className="mt-1 block text-[0.85rem] font-semibold uppercase tracking-[0.04em] opacity-75">
                  {o.short}
                </span>
                <span className="mt-3 block max-w-[62ch] text-[0.98rem] leading-relaxed">
                  {o.idea}
                </span>
                <span className="banner mt-4 inline-block text-[0.78rem] uppercase underline decoration-[3px] underline-offset-[6px]">
                  Open option {o.n}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
