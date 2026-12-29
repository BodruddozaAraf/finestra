import Link from "next/link";
import { DELIVERY_CHARGES, DELIVERY_TIMES } from "@/lib/delivery";

/**
 * Delivery, payment and returns in short: a full-width band across the
 * foot of the broadside, after the buying column, so a customer can read the
 * terms before messaging the shop. Always open: nothing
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

export function DeliveryBox() {
  return (
    <section className="border-t-[3px] border-[var(--hair)]">
      <h2 className="banner px-5 py-5 text-[1.1rem] leading-none sm:px-6">
        Delivery and payment
      </h2>
      {/* Set in a 3px ink gap rather than given their own borders, so the
          keylines land correctly at every breakpoint. */}
      <dl className="grid gap-[3px] border-y-[3px] border-[var(--hair)] bg-[var(--hair)] sm:grid-cols-2 lg:grid-cols-4">
        {ROWS.map((row) => (
          <div key={row.label} className="bg-[var(--ground)] px-5 py-5 sm:px-6">
            <dt className="banner text-[0.74rem] uppercase leading-none">
              {row.label}
            </dt>
            <dd className="mt-2 text-[0.95rem] leading-normal">
              <ul className="space-y-1 tabular-nums">
                {row.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
      <p className="px-5 py-4 text-[0.95rem] sm:px-6">
        <Link href="/delivery-returns" className="underline underline-offset-2">
          Full delivery and return details
        </Link>
      </p>
    </section>
  );
}
