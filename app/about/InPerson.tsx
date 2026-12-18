import { LozengeLink } from "@/components/ui/Lozenge";
import { CountUp } from "@/components/events/CountUp";
import { HostTicker } from "@/components/events/HostTicker";
import { PosterWall } from "@/components/events/PosterWall";
import { StallReel } from "@/components/events/StallReel";
import { OUTBOUND, whatsappHref } from "@/lib/contact";
import { EVENT_ENQUIRY, SPONSORSHIPS, STALLS, STALLS_RUN } from "@/lib/events";

/**
 * The shop in person. The count of it, the hosts running past on the yellow
 * band, the stalls as a reel, the posters the hosts made as a wall, and a way
 * in for the next organiser. Everything comes from lib/events.ts.
 */
export function InPerson() {
  return (
    <section
      id="in-person"
      aria-labelledby="in-person-heading"
      className="scroll-mt-[58px] border-t-[3px] border-[var(--hair)] sm:scroll-mt-[68px]"
    >
      <div className="grid gap-10 px-4 pt-14 pb-12 sm:px-7 sm:pt-20 md:grid-cols-[1.2fr_1fr] md:items-end">
        <div>
          <h2
            id="in-person-heading"
            className="banner text-[2.3rem] leading-[0.92] tracking-[-0.025em] sm:text-[3.6rem] md:text-[4.4rem]"
          >
            Out of the inbox
          </h2>
          <p className="hand mt-3 text-[1.9rem] leading-none sm:text-[2.4rem]">
            and onto the campus
          </p>
          <p className="mt-6 max-w-[48ch] text-pretty text-[1.02rem] leading-relaxed sm:text-[1.1rem]">
            Finestra sells in a message, but it also turns up in person: a table
            at the fair, a banner by the door, and its name on the posters for
            events that students run.
          </p>
        </div>
        <dl className="grid grid-cols-2 border-[3px] border-[var(--hair)]">
          <Stat value={STALLS_RUN} label="Stalls run" />
          <Stat value={SPONSORSHIPS.length} label="Events sponsored" field />
        </dl>
      </div>

      <HostTicker />

      <div className="pt-14 sm:pt-20">
        <StallReel stalls={STALLS} />
      </div>

      <div className="border-t-[3px] border-[var(--hair)] px-4 pt-14 pb-6 sm:px-7 sm:pt-20">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div>
            <p className="banner text-[0.85rem] uppercase">The wall</p>
            <h3 className="banner mt-3 max-w-[16ch] text-balance text-[2.3rem] leading-[0.95] tracking-[-0.025em] sm:text-[3.4rem]">
              Events with our name on
            </h3>
          </div>
          <p className="max-w-[38ch] leading-relaxed">
            The hosts&apos; own posters, from title sponsor to gift partner.
            Pick one up to see it properly.
          </p>
        </div>
        <PosterWall items={SPONSORSHIPS} />
      </div>

      <div className="field-plate border-t-[3px] border-[var(--hair)]">
        <div className="flex flex-col items-start gap-6 px-4 py-12 sm:px-7 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="banner text-[1.7rem] leading-[1] tracking-[-0.02em] sm:text-[2.3rem]">
              Running an event?
            </h3>
            <p className="mt-3 max-w-[46ch] text-[1.02rem] leading-relaxed">
              A stall to share, a prize to give, a sponsor to name. Tell the
              shop about it.
            </p>
          </div>
          <LozengeLink
            href={whatsappHref(EVENT_ENQUIRY)}
            {...OUTBOUND}
            tone="tin"
            className="px-7 py-4"
          >
            Message on WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </LozengeLink>
        </div>
      </div>
    </section>
  );
}

function Stat({
  value,
  label,
  field = false,
}: {
  value: number;
  label: string;
  field?: boolean;
}) {
  return (
    <div
      className={`flex flex-col-reverse px-5 py-6 sm:px-7 sm:py-8 ${
        field ? "field-plate border-l-[3px] border-[var(--hair)]" : ""
      }`}
    >
      <dt className="banner mt-2 text-[0.8rem] uppercase sm:text-[0.9rem]">
        {label}
      </dt>
      <dd className="banner text-[3.6rem] leading-[0.85] tracking-[-0.03em] sm:text-[5.2rem]">
        <CountUp to={value} />
      </dd>
    </div>
  );
}
