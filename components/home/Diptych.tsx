import Image from "next/image";
import { Seam } from "@/components/ui/Plate";
import { EDITORIAL } from "@/lib/images";

/**
 * The brand's position, made structural: two panes inside one unbroken ink
 * frame, divided by a single rule. Classic pieces and character pieces are
 * not two brands sharing a logo, so they are not two frames.
 *
 * The homepage's yellow band: ink lettering straight on the field, and the
 * frame carried on a white plate out of register behind it.
 */
export function Diptych() {
  const panes = [
    {
      key: "classic",
      title: "The everyday hand",
      body: "Signets, plain bands, chain bracelets, cord pendants. The pieces you put on without thinking about it and take off last.",
      shot: EDITORIAL.classic,
      fit: "object-contain",
    },
    {
      key: "character",
      title: "The character hand",
      body: "Charms, keyrings, and stands for the series you actually watch. Made to sit on the same wrist as everything above.",
      shot: EDITORIAL.character,
      // Landscape, so it fills the pane; the cut also drops a pale line down
      // the right edge of the supplied file.
      fit: "object-cover scale-[1.05]",
    },
  ];

  return (
    <section className="field-plate">
      <Seam from="tin" to="plate" />
      <div className="mx-auto max-w-[1400px] px-4 pt-12 pb-16 sm:px-7 sm:pt-16 sm:pb-24">
        <h2 className="banner max-w-[20ch] text-balance text-[2.1rem] leading-[1.02] tracking-[-0.02em] sm:text-[3rem]">
          Two hands, one shelf
        </h2>
        <div className="mt-8 border-[3px] border-[var(--hair)] shadow-[9px_9px_0_0_var(--reg)]">
          <div className="grid md:grid-cols-2">
            {panes.map((pane, i) => (
              <article
                key={pane.key}
                className={
                  i === 0
                    ? "border-b-[3px] border-[var(--hair)] md:border-b-0 md:border-r-[3px]"
                    : ""
                }
              >
                <div className="relative aspect-16/10 overflow-hidden border-b-[3px] border-[var(--hair)] bg-[var(--color-ink)]">
                  <Image
                    src={pane.shot.src}
                    alt={pane.shot.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className={pane.fit}
                  />
                </div>
                <div className="px-5 py-7 sm:px-8 sm:py-9">
                  <h3 className="banner text-[1.15rem] leading-tight sm:text-[1.35rem]">
                    {pane.title}
                  </h3>
                  <p className="mt-3 max-w-[48ch] text-[1rem] leading-relaxed">
                    {pane.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
