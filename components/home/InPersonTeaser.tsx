import { LozengeLink } from "@/components/ui/Lozenge";
import { CountUp } from "@/components/events/CountUp";
import { StallSlideshow } from "@/components/events/StallSlideshow";
import { SPONSORSHIPS, STALLS, STALLS_RUN } from "@/lib/events";

/** The stalls running in a frame, the count, and the way to the rest on /about. */
export function InPersonTeaser() {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] border-b-[3px] border-black md:grid-cols-2">
      <div className="aspect-[4/3] border-b-[3px] border-black md:aspect-auto md:border-b-0 md:border-r-[3px]">
        <StallSlideshow stalls={STALLS} />
      </div>
      <div className="field-plate flex flex-col items-start justify-center px-4 py-10 sm:px-7 md:px-10 md:py-14">
        <h3 className="banner max-w-[14ch] text-balance text-[1.85rem] leading-[1.02] tracking-[-0.02em] sm:text-[2.7rem]">
          You may have met us on campus
        </h3>
        <p className="mt-5 max-w-[44ch] text-[1.02rem] leading-relaxed">
          Stalls at BRAC University, North South and IUB, and Finestra&apos;s
          name behind events from Hult Prize OnCampus to Futsal Fiesta.
        </p>
        <dl className="mt-7 flex gap-8">
          <div className="flex flex-col-reverse">
            <dt className="banner mt-1 text-[0.75rem] uppercase">Stalls run</dt>
            <dd className="banner text-[3rem] leading-[0.85] tracking-[-0.03em]">
              <CountUp to={STALLS_RUN} />
            </dd>
          </div>
          <div className="flex flex-col-reverse">
            <dt className="banner mt-1 text-[0.75rem] uppercase">Events sponsored</dt>
            <dd className="banner text-[3rem] leading-[0.85] tracking-[-0.03em]">
              <CountUp to={SPONSORSHIPS.length} />
            </dd>
          </div>
        </dl>
        <LozengeLink href="/about#in-person" className="mt-8 px-7 py-4">
          See where we&apos;ve been
        </LozengeLink>
      </div>
    </div>
  );
}
