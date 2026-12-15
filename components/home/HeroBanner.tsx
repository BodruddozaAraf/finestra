import Image from "next/image";
import { LozengeLink } from "@/components/ui/Lozenge";
import { HERO_PORTRAIT } from "@/lib/images";
import s from "./home.module.css";

/** The photograph is the whole section, with the words lettered on its dark
 * side. The load sequence runs in CSS, so the finished composition is the
 * default state and reduced motion simply keeps it. */
export function HeroBanner() {
  return (
    <section className={s.hero}>
      <div className={s.heroPhoto}>
        <Image
          src={HERO_PORTRAIT.src}
          alt={HERO_PORTRAIT.alt}
          fill
          priority
          sizes="(max-width: 639px) 108vw, 66vw"
          className="object-cover"
        />
      </div>
      <div className={`px-4 sm:px-7 ${s.heroText}`}>
        <div className="paint-in">
          <h1 className="banner text-[1.95rem] leading-[0.94] tracking-[-0.025em] sm:text-[2.7rem] md:text-[3.2rem] lg:text-[4.35rem]">
            <span className="block">Rings, chains,</span>
            <span className="block">and characters.</span>
          </h1>
          <svg
            viewBox="0 0 520 74"
            className={s.ribbon}
            role="img"
            aria-label="Eat your veggies and style up"
          >
            <path
              id="ribbon"
              d="M8,54 C130,14 330,14 512,44"
              fill="none"
            />
            <text className="hand" fill="currentColor" fontSize="40">
              <textPath href="#ribbon" startOffset="2%">
                Eat your veggies and style up
              </textPath>
            </text>
          </svg>
          <p className={s.heroLead}>
            Men&apos;s accessories out of Bangladesh. Classic pieces and anime
            pieces, on one shelf.
          </p>
          <div className="mt-8">
            <LozengeLink
              href="/products"
              tone="field"
              className="px-9 py-4 text-[0.9rem]"
            >
              Shop the shelf
            </LozengeLink>
          </div>
        </div>
      </div>
    </section>
  );
}
