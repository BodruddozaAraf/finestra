import type { Metadata } from "next";
import Link from "next/link";
import { Chevron, Florets } from "@/components/ui/Plate";
import { JsonLd } from "@/components/ui/JsonLd";
import { CHANNEL_MARKS, CHANNELS, OUTBOUND } from "@/lib/contact";
import { FANDOMS, RANGE, VALUES, milestones } from "@/lib/journey";
import { SITE_URL } from "@/lib/site";
import { RouteBoard } from "./RouteBoard";
import { Timeline } from "./Timeline";

export const metadata: Metadata = {
  title: "About | Finestra",
  description:
    "How Finestra Bangladesh went from a clothing label in 2018 to rings, bracelets, pendants, and anime pieces on one shelf.",
  alternates: { canonical: "/about" },
};

/**
 * The brand's journey, told the way the rest of the site talks: a painted
 * banner, the route at a glance and then stop by stop, what is on the shelf and what the brand
 * holds to, and the way into the shop. Every fact on it comes from
 * lib/journey.ts, which says where each one came from and what is still a
 * placeholder.
 */
export default function AboutPage() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: `${SITE_URL}/about`,
          name: "About Finestra",
          about: { "@id": `${SITE_URL}/#organization` },
        }}
      />

      <AboutBanner />
      <RouteBoard />

      <section
        aria-labelledby="route-heading"
        className="bg-[var(--ground)] px-4 py-14 sm:px-7 sm:py-20"
      >
        <div className="mx-auto max-w-[1100px]">
          <h2
            id="route-heading"
            className="banner text-[1.9rem] leading-none tracking-[-0.02em] sm:text-[2.6rem]"
          >
            The route, stop by stop
          </h2>
          <Timeline stops={milestones} />
        </div>
      </section>

      <ShelfAndValues />
      <WayIn />
    </main>
  );
}

/** The painted banner: the same field and lettering as the homepage hero. */
function AboutBanner() {
  return (
    <section className="relative field-plate">
      <div className="mx-auto max-w-[1400px] px-4 pt-10 pb-14 sm:px-7 sm:pt-14 sm:pb-20">
        <div className="paint-in">
          <h1 className="banner text-[2.1rem] leading-[0.94] tracking-[-0.025em] sm:text-[3.2rem] md:text-[4rem] lg:text-[4.6rem]">
            <span className="block">Built one message</span>
            <span className="block">at a time.</span>
          </h1>

          <p className="hand mt-4 text-[2rem] leading-none sm:text-[2.6rem]">
            Eat your veggies and style up
          </p>

          <p className="mt-6 max-w-[54ch] text-[1.02rem] leading-relaxed sm:text-[1.1rem]">
            Finestra is a men&apos;s accessories brand from Bangladesh. It
            started in 2018 as a clothing label, found its feet in rings,
            bracelets, and pendants, and now keeps the characters its customers
            love on the same shelf. Every order still starts the way the first
            ones did: with a message.
          </p>
        </div>
      </div>
      <Florets />
      <Chevron />
    </section>
  );
}

/**
 * Two panes in one keyline, like the homepage diptych. The range is product,
 * so it sits on the white tin; the values are the brand talking, so they sit
 * on the page's own ground: a white pane beside a black one, the yellow
 * carried by the lettering and the frame.
 */
function ShelfAndValues() {
  return (
    <section className="bg-[var(--ground)] px-4 pb-16 sm:px-7 sm:pb-24">
      <div className="mx-auto max-w-[1400px] border-[3px] border-[var(--hair)]">
        <div className="field-plate border-b-[3px] border-[var(--hair)] px-5 py-6 sm:px-8 sm:py-8">
          <h2 className="banner max-w-[22ch] text-[1.85rem] leading-[1.02] tracking-[-0.02em] sm:text-[2.7rem]">
            What we make, what we hold to
          </h2>
        </div>

        <div className="grid md:grid-cols-2">
          <div className="tin-plate border-b-[3px] border-[var(--hair)] px-5 py-8 sm:px-8 sm:py-10 md:border-b-0 md:border-r-[3px]">
            <h3 className="banner text-[1.15rem] leading-tight sm:text-[1.35rem]">
              On the shelf
            </h3>
            <ul className="mt-5 space-y-1">
              {RANGE.map((item) => (
                <li
                  key={item}
                  className="banner text-[1.7rem] leading-[1.1] tracking-[-0.02em] sm:text-[2.2rem]"
                >
                  {item}
                </li>
              ))}
            </ul>

            <h3 className="banner mt-9 text-[1.15rem] leading-tight sm:text-[1.35rem]">
              And for the fans
            </h3>
            {/* Painted lozenges, the site's one round shape, as tags. */}
            <ul className="mt-4 flex flex-wrap gap-2">
              {FANDOMS.map((name) => (
                <li
                  key={name}
                  className="rounded-full border-[3px] border-[var(--hair)] px-3 py-1 text-[0.9rem] font-semibold"
                >
                  {name}
                </li>
              ))}
              <li className="px-1 py-1 text-[0.9rem] opacity-70">and more</li>
            </ul>

            <Link
              href="/products"
              className="banner mt-8 inline-block text-[0.85rem] uppercase underline decoration-[3px] underline-offset-[6px]"
            >
              See the whole shelf
            </Link>
          </div>

          <div className="px-5 py-8 sm:px-8 sm:py-10">
            <h3 className="banner text-[1.15rem] leading-tight sm:text-[1.35rem]">
              What we hold to
            </h3>
            <dl className="mt-5 divide-y-[3px] divide-[var(--hair)] border-y-[3px] border-[var(--hair)]">
              {VALUES.map((v) => (
                <div key={v.name} className="py-4">
                  <dt className="banner text-[1.05rem] leading-tight text-[var(--ink)] sm:text-[1.2rem]">
                    {v.name}
                  </dt>
                  <dd className="mt-1 max-w-[44ch] text-[0.98rem] leading-relaxed">
                    {v.line}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * The way in. The site takes no orders, so the page ends where the shop
 * actually is: the three channels, in their fixed order, read from
 * lib/contact.ts like every other exit on the site.
 */
function WayIn() {
  return (
    <section className="field-plate" aria-labelledby="way-in-heading">
      <Chevron />
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-7 sm:py-24">
        <h2
          id="way-in-heading"
          className="banner max-w-[16ch] text-[2.1rem] leading-[0.95] tracking-[-0.025em] sm:text-[3.4rem] md:text-[4.2rem]"
        >
          Come find us in the inbox
        </h2>
        <p className="mt-5 max-w-[46ch] text-[1.02rem] leading-relaxed">
          Orders happen in a message. Pick a piece on the shelf, then send it to
          the shop wherever you already are.
        </p>

        <ul className="mt-9 flex flex-wrap gap-x-5 gap-y-6">
          {CHANNELS.map((c) => {
            const Mark = CHANNEL_MARKS[c.id];
            return (
              <li key={c.id}>
                <a
                  href={c.href}
                  {...OUTBOUND}
                  className="reg-plate banner inline-flex items-center gap-3 rounded-full border-[3px] border-[var(--hair)] bg-[var(--ink)] px-6 py-4 text-[0.85rem] uppercase leading-none text-[var(--ground)]"
                >
                  <Mark size={22} weight="fill" aria-hidden />
                  {c.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
