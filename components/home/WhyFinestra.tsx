import Link from "next/link";
import { Diptych } from "./Diptych";
import { InPersonTeaser } from "./InPersonTeaser";
import { Reviews } from "./Reviews";

/**
 * Why Finestra: who the shop is in a few lines, the two sides of its shelf,
 * the shop out in person, then customers saying it held up. The full story
 * lives on /about.
 */
export function WhyFinestra() {
  return (
    <section aria-labelledby="why-heading">
      <div className="px-4 py-14 text-center sm:px-7 sm:py-20">
        <h2
          id="why-heading"
          className="banner text-[2.1rem] leading-none tracking-[-0.025em] sm:text-[3.4rem] md:text-[4.2rem]"
        >
          Why Finestra
        </h2>
        <p className="mx-auto mt-6 max-w-[56ch] text-pretty text-[1.02rem] leading-relaxed sm:text-[1.1rem]">
          Finestra is a men&apos;s accessories brand from Bangladesh. It opened
          in 2018 as a clothing label, found its feet in rings, bracelets, and
          pendants, and now keeps the characters you love on the same shelf.
          Ordering is a message to the shop, with no account or checkout to get
          through.
        </p>
        <Link
          href="/about"
          className="banner mt-7 inline-block text-[0.85rem] uppercase underline decoration-[3px] underline-offset-[6px]"
        >
          Read our story
        </Link>
      </div>
      <Diptych />
      <InPersonTeaser />
      <Reviews />
    </section>
  );
}
