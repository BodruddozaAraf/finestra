import { LozengeLink } from "@/components/ui/Lozenge";
import { Seam, type Tone } from "@/components/ui/Plate";

/**
 * The closing band. Black like the hero, carrying the brand statement as
 * painted yellow lettering across the board. `after` is the band above it.
 */
export function ClosingBanner({ after }: { after: Tone }) {
  return (
    <section className="bg-[var(--ground)]">
      <Seam from={after} to="ink" />
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-7 sm:py-24">
        <p className="banner text-[2.1rem] text-[var(--ink)] leading-[0.95] tracking-[-0.025em] sm:text-[3.4rem] md:text-[4.4rem]">
          Visualize.
          <br />
          Stylize.
          <br />
          Execute.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-5">
          <LozengeLink href="/products" tone="ink" className="px-9 py-4 text-[0.9rem]">
            Shop the shelf
          </LozengeLink>
          <p className="max-w-[34ch] text-[0.95rem] leading-relaxed">
            Orders happen in a message. Find the shop on Instagram, WhatsApp,
            or Facebook.
          </p>
        </div>
      </div>
    </section>
  );
}
