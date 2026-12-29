import Link from "next/link";
import { DELIVERY_CHARGES, DELIVERY_TIMES } from "@/lib/delivery";

/**
 * Delivery, payment and returns in short, under the order buttons, so a
 * customer reads the terms before messaging the shop. Always open: nothing
 * here waits for a tap. The full terms are on /delivery-returns, and this box
 * says nothing that page does not.
 */
const ROWS = [
  {
    label: "Delivery",
    lines: DELIVERY_CHARGES.map((c) => `${c.zone} ৳${c.fee}`),
  },
  {
    label: "Time",
    lines: DELIVERY_TIMES.map((t) => `${t.zone} ${t.time}`),
  },
  {
    label: "Payment",
    lines: [
      "Pay the delivery charge in advance.",
      "Pay for the product in cash when it arrives.",
      "You can check the parcel before you pay.",
    ],
  },
  {
    label: "Returns",
    lines: [
      "Only for a wrong size or damage, and only while the rider is still with you.",
      "You pay the delivery charge.",
    ],
  },
];

export function DeliveryBox({ className = "" }: { className?: string }) {
  return (
    <section className={`border-[3px] border-[var(--hair)] ${className}`}>
      <h2 className="banner border-b-[3px] border-[var(--hair)] px-4 py-3 text-[0.8rem] uppercase leading-none">
        Delivery and payment
      </h2>
      <div className="px-4 py-4 text-[0.95rem] leading-normal">
        <dl className="space-y-3">
          {ROWS.map((row) => (
            <div key={row.label} className="sm:grid sm:grid-cols-[5.5rem_minmax(0,1fr)]">
              <dt className="font-bold">{row.label}</dt>
              {/* One dd to a row, so its lines stack beside the label. */}
              <dd>
                <ul className="space-y-0.5 tabular-nums">
                  {row.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4">
          <Link href="/delivery-returns" className="underline underline-offset-2">
            Full delivery and return details
          </Link>
        </p>
      </div>
    </section>
  );
}
