import Link from "next/link";
import { Chevron } from "@/components/ui/Plate";
import { SpinLink } from "@/components/promo/SpinLink";
import { CHANNEL_MARKS, CHANNELS, OUTBOUND } from "@/lib/contact";

export function FooterPlate() {
  return (
    // data-spin-clear: the Spin & Win badge steps aside over the footer,
    // which carries its own way in.
    <footer className="field-plate" data-spin-clear>
      {/* Teeth in the colour of whichever band the page ended on; see
          .footer-seam in globals.css. */}
      <Chevron flip className="footer-seam" />

      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-14 sm:px-7 md:grid-cols-[1.4fr_1fr_1fr] md:gap-8">
        <div>
          <p className="hand text-[3.1rem] leading-[0.9]">Finestra</p>
          <p className="mt-3 max-w-[38ch] text-[0.95rem] leading-relaxed">
            Men&apos;s accessories out of Bangladesh since 2018. Rings,
            bracelets, pendants, and pieces for the characters you already
            care about.
          </p>
        </div>

        <nav className="flex flex-col items-start gap-3">
          <Link
            href="/products"
            className="banner text-[0.85rem] uppercase underline decoration-[3px] underline-offset-[6px]"
          >
            Shop the shelf
          </Link>
          <Link
            href="/products?collection=anime"
            className="banner text-[0.85rem] uppercase underline decoration-[3px] underline-offset-[6px]"
          >
            Anime pieces
          </Link>
          <Link
            href="/about"
            className="banner text-[0.85rem] uppercase underline decoration-[3px] underline-offset-[6px]"
          >
            About Finestra
          </Link>
          {/* Still findable after the badge has been put away. */}
          <SpinLink className="banner text-[0.85rem] uppercase underline decoration-[3px] underline-offset-[6px]" />
        </nav>

        {/* The only way out of the site, so it reads lib/contact.ts rather
            than writing its own URLs. */}
        <div className="flex flex-col items-start gap-3">
          {CHANNELS.map((c) => {
            const Mark = CHANNEL_MARKS[c.id];
            return (
              <a
                key={c.id}
                href={c.href}
                {...OUTBOUND}
                className="flex items-center gap-2 text-[0.95rem]"
              >
                <Mark size={22} weight="fill" />
                {c.handle || c.name}
              </a>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t-[3px] border-[var(--color-ink)] px-4 py-4 text-[0.78rem] sm:px-7">
        <p>© {new Date().getFullYear()} Finestra Bangladesh</p>
        {/* A plain followed link: no nofollow, and no noreferrer, so the
            visit arrives as a referral. Not OUTBOUND for that reason. */}
        <p className="opacity-70">
          Website by{" "}
          <a
            href="https://www.bodruddozaaraf.me/work/finestra"
            target="_blank"
            rel="noopener"
            className="underline underline-offset-2"
          >
            Bodruddoza Araf
          </a>
        </p>
      </div>
    </footer>
  );
}
