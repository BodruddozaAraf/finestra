import Link from "next/link";
import { Chevron } from "@/components/ui/Plate";
import { SpinLink } from "@/components/promo/SpinLink";
import { EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { CHANNEL_MARKS, CHANNELS, EMAILS, OUTBOUND } from "@/lib/contact";
import s from "./chrome.module.css";

export function FooterPlate() {
  return (
    <footer className={s.footer}>
      {/* Teeth in the footer's own black, rising into the section above. */}
      <Chevron className={s.footTeeth} />

      <div className="grid gap-8 px-4 pt-14 pb-10 sm:px-7 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="logo text-[2.8rem] leading-none text-[var(--color-tin)]">
            Finestra
          </p>
          <p className="mt-3 max-w-[38ch] text-[0.95rem] leading-relaxed">
            Men&apos;s accessories out of Bangladesh since 2018. Rings,
            bracelets, pendants, and pieces for the characters you already
            care about.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col items-start gap-4">
          <Link href="/products" className={s.footLink}>
            Shop the shelf
          </Link>
          <Link href="/products?collection=anime" className={s.footLink}>
            Anime pieces
          </Link>
          <Link href="/about" className={s.footLink}>
            The route so far
          </Link>
          <SpinLink className={s.footLink} />
          <Link href="/delivery-returns" className={s.footLink}>
            Delivery &amp; returns
          </Link>
          <Link href="/privacy" className={s.footLink}>
            Privacy
          </Link>
        </nav>

        {/* The only way out of the site, so it reads lib/contact.ts rather
            than writing its own URLs. */}
        <div className="flex flex-col items-start gap-3">
          {CHANNELS.map((c) => {
            const Mark = CHANNEL_MARKS[c.id];
            return (
              <a key={c.id} href={c.href} {...OUTBOUND} className={s.channel}>
                <Mark size={20} weight="fill" aria-hidden />
                {c.handle || c.name}
              </a>
            );
          })}
          <a href={`mailto:${EMAILS.info}`} className={s.channel}>
            <EnvelopeSimple size={20} weight="fill" aria-hidden />
            {EMAILS.info}
          </a>
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 px-4 pb-6 text-[0.8rem] sm:px-7">
        <p>© {new Date().getFullYear()} Finestra Bangladesh</p>
        {/* A plain followed link: no nofollow, and no noreferrer, so the
            visit arrives as a referral. Not OUTBOUND for that reason. */}
        <p>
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
