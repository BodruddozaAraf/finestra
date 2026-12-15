import Image from "next/image";
import { EDITORIAL } from "@/lib/images";
import s from "./home.module.css";

const PANES = [
  {
    title: "The everyday hand",
    body: "Signets, plain bands, chain bracelets, cord pendants. The pieces you put on without thinking about it and take off last.",
    shot: EDITORIAL.classic,
  },
  {
    title: "The character hand",
    body: "Charms, keyrings, and stands for the series you actually watch. Made to sit on the same wrist as everything above.",
    shot: EDITORIAL.character,
  },
];

/** The brand's position, made structural: classic pieces and character pieces
 * side by side in one frame, edge to edge, divided by a single rule. */
export function Diptych() {
  return (
    <section>
      <div className="border-y-[3px] border-black">
        <div className="border-b-[3px] border-black px-4 py-7 sm:px-7 sm:py-9">
          <h2 className="banner text-[1.85rem] leading-[1.02] tracking-[-0.02em] sm:text-[2.7rem]">
            Two hands, one shelf
          </h2>
        </div>
        <div className="grid md:grid-cols-2">
          {PANES.map((pane) => (
            <article key={pane.title} className={s.pane}>
              <div className={s.panePhoto}>
                <Image
                  src={pane.shot.src}
                  alt={pane.shot.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-[50%_85%]"
                />
              </div>
              <div className="px-4 py-7 sm:px-7 sm:py-9">
                <h3 className="banner text-[1.15rem] leading-tight sm:text-[1.35rem]">
                  {pane.title}
                </h3>
                <p className="mt-3 max-w-[48ch] leading-relaxed">
                  {pane.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
