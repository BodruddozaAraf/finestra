import { LozengeLink } from "@/components/ui/Lozenge";
import s from "./home.module.css";

/** The brand statement on one line, and the way into the shop. */
export function ClosingBanner() {
  return (
    <section className={s.closing}>
      <p className={s.motto}>Visualize. Stylize. Execute.</p>
      <div className={s.closingRow}>
        <p className="max-w-[40ch] text-[0.95rem] leading-relaxed">
          Orders happen in a message. Find the shop on Instagram, WhatsApp, or
          Facebook.
        </p>
        <LozengeLink
          href="/products"
          tone="field"
          className="px-9 py-4 text-[0.9rem]"
        >
          Shop the shelf
        </LozengeLink>
      </div>
    </section>
  );
}
