import type { Metadata } from "next";
import { PolicyPage, PolicySection } from "@/components/ui/PolicyPage";
import { CHANNELS, EMAILS, OUTBOUND } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Delivery & Returns | Finestra",
  description:
    "Delivery charges inside Dhaka, the suburbs and outside Dhaka, cash on delivery, and how returns and exchanges work at Finestra Bangladesh.",
  alternates: { canonical: "/delivery-returns" },
};

/**
 * Every fact on this page came from the client in writing (Messenger, 19
 * December 2026). Questions they have not answered yet (delivery time to the
 * Dhaka suburbs, how refunds are paid, whether the at-the-door rule also
 * covers exchanges) are left off
 * rather than guessed. Add them here when the client confirms them.
 */
const CHARGES = [
  { zone: "Inside Dhaka", fee: "70" },
  { zone: "Dhaka suburbs", fee: "105" },
  { zone: "Outside Dhaka", fee: "130" },
];

export default function DeliveryReturnsPage() {
  return (
    <PolicyPage
      title="Delivery & Returns"
      updated="19 December 2026"
      intro="Every order is placed in a message and delivered to your door by courier. Here is what delivery costs, how you pay, and what to do if something isn't right."
    >
      <PolicySection title="Delivery charges">
        <table className="w-full max-w-[28rem] border-collapse text-left">
          <thead>
            <tr className="border-b-[3px] border-[var(--hair)]">
              <th scope="col" className="py-2 pr-4 font-semibold">
                Where
              </th>
              <th scope="col" className="py-2 font-semibold">
                Charge
              </th>
            </tr>
          </thead>
          <tbody>
            {CHARGES.map((c) => (
              <tr key={c.zone} className="border-b border-[var(--hair)]">
                <td className="py-2 pr-4">{c.zone}</td>
                <td className="py-2">৳{c.fee}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          We deliver through Steadfast, Pathao and CarryBee.
        </p>
      </PolicySection>

      <PolicySection title="How long delivery takes">
        <ul>
          <li>Inside Dhaka: usually 1 to 3 days.</li>
          <li>Outside Dhaka: within a week.</li>
        </ul>
      </PolicySection>

      <PolicySection title="Paying for your order">
        <ul>
          <li>
            The delivery charge is paid in advance. Your order is confirmed
            once it arrives.
          </li>
          <li>
            The price of the product itself is cash on delivery: you pay the
            rider when the parcel reaches you.
          </li>
          <li>
            You can check the parcel in front of the rider before you pay.
          </li>
        </ul>
      </PolicySection>

      <PolicySection title="Returns and exchanges">
        <p>
          We accept both returns and exchanges. Check your parcel when it
          arrives, because a return has to happen at the door.
        </p>
        <ul>
          <li>
            A product can be returned only while the rider is still with you.
            Once the rider has left, it can no longer be returned.
          </li>
          <li>
            We accept a return if the piece is the wrong size or arrives
            damaged.
          </li>
          <li>
            We don&apos;t accept a return because you changed your mind or for
            any other reason.
          </li>
          <li>
            The customer pays the delivery charge on a return or an exchange.
          </li>
        </ul>
        <p>
          For an exchange, message us on any of the channels below with your
          name and the piece you ordered.
        </p>
      </PolicySection>

      <PolicySection title="Get in touch">
        <p>Questions about an order, a delivery or a return:</p>
        <ul>
          {CHANNELS.map((c) => (
            <li key={c.id}>
              {c.name}:{" "}
              <a
                href={c.href}
                {...OUTBOUND}
                className="underline underline-offset-2"
              >
                {c.handle}
              </a>
            </li>
          ))}
          <li>
            Email:{" "}
            <a
              href={`mailto:${EMAILS.support}`}
              className="underline underline-offset-2"
            >
              {EMAILS.support}
            </a>
          </li>
        </ul>
      </PolicySection>
    </PolicyPage>
  );
}
