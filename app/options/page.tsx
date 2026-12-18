import Image from "next/image";
import Link from "next/link";
import { OPTIONS, SAMPLE_PRODUCT } from "@/components/options/meta";
import p1 from "@/components/options/previews/1.jpg";
import p2 from "@/components/options/previews/2.jpg";
import p3 from "@/components/options/previews/3.jpg";
import p4 from "@/components/options/previews/4.jpg";
import p5 from "@/components/options/previews/5.jpg";
import p6 from "@/components/options/previews/6.jpg";
import p7 from "@/components/options/previews/7.jpg";
import p8 from "@/components/options/previews/8.jpg";
import s from "@/components/options/switcher.module.css";

const PREVIEWS = {
  "1": p1,
  "2": p2,
  "3": p3,
  "4": p4,
  "5": p5,
  "6": p6,
  "7": p7,
  "8": p8,
};

export default function OptionsIndex() {
  return (
    <main className={s.index}>
      <h1>Eight designs, three colours</h1>
      <p className={s.intro}>
        Every one uses only white, Finestra Yellow and black: a white
        background, then yellow, then a little black. What changes is the layout
        and the lettering. Number 8 is the current site in the same three
        colours. Products, prices and photos are the real ones from the shop.
      </p>
      <div className={s.cards}>
        {OPTIONS.map((o) => (
          <article key={o.n}>
            <Link href={`/options/${o.n}`} className={s.preview}>
              <Image
                src={PREVIEWS[o.n]}
                alt={`The homepage of option ${o.n}, ${o.name}`}
                sizes="(max-width: 760px) 100vw, 50vw"
              />
            </Link>
            <h2>
              Option {o.n}: {o.name}
            </h2>
            <p>{o.idea}</p>
            <div className={s.links}>
              <Link href={`/options/${o.n}`}>Homepage</Link>
              <Link href={`/options/${o.n}/product/${SAMPLE_PRODUCT}`}>
                Product page
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
