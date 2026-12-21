import type { Metadata } from "next";
import { PolicyPage, PolicySection } from "@/components/ui/PolicyPage";
import { CHANNELS, EMAILS, OUTBOUND } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacy Policy | Finestra",
  description:
    "What finestrabd.com collects (very little), what happens to the details you send when you order, and how to reach Finestra Bangladesh.",
  alternates: { canonical: "/privacy" },
};

/**
 * Written from what the site actually does: no accounts, no forms, no cookies
 * of its own, no analytics script (none in the live HTML on 19 Dec 2026),
 * hosted on Cloudflare, product photos from Sanity's CDN, one
 * localStorage entry for Spin & Win (lib/spin.ts), and orders taken in
 * Instagram, WhatsApp and Messenger. If any of that changes, change this page.
 */
export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      updated="19 December 2026"
      intro="This website shows what Finestra Bangladesh makes. It takes no orders and asks you for nothing, so it collects very little. This page sets out what it does collect, and what happens to the details you send us when you order."
    >
      <PolicySection title="What this website collects">
        <ul>
          <li>
            No accounts, no sign-up and no forms. The site never asks for your
            name, phone number or address.
          </li>
          <li>
            The site sets no cookies of its own and runs no advertising
            trackers.
          </li>
          <li>
            If you play Spin &amp; Win, your result and code are saved in your
            own browser so the wheel knows you have already spun. They stay on
            your device and are never sent to us. Clearing your browser data
            removes them.
          </li>
        </ul>
      </PolicySection>

      <PolicySection title="Services the website relies on">
        <ul>
          <li>
            The site is hosted on Cloudflare. Like any web host, Cloudflare
            handles your IP address and browser details to deliver the pages
            and keep the site secure, and keeps short-lived technical logs.
          </li>
          <li>
            Product photos load from Sanity, the service where the catalogue is
            kept, so your browser requests them from Sanity&apos;s servers.
          </li>
        </ul>
      </PolicySection>

      <PolicySection title="When you order">
        <p>
          Orders and questions happen on Instagram, WhatsApp or Facebook
          Messenger. When you message us there, we see what you send: usually
          your name, phone number and delivery address.
        </p>
        <ul>
          <li>
            We use those details only to answer you, confirm your order and
            deliver it.
          </li>
          <li>
            We share your name, phone number and address with the courier that
            delivers your parcel (Steadfast, Pathao or CarryBee).
          </li>
          <li>We never sell your details.</li>
        </ul>
        <p>
          The messaging apps themselves are run by Meta, and their own privacy
          policies cover what they do with your messages.
        </p>
      </PolicySection>

      <PolicySection title="Your choices">
        <p>
          You can ask us what details we hold about you, or ask us to delete
          them, by messaging us on any of the channels below or emailing {EMAILS.legal}.
        </p>
      </PolicySection>

      <PolicySection title="Contact">
        <p>
          Finestra Bangladesh, owned by Aqib Ahnaf. Dhaka, Bangladesh.
        </p>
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
              href={`mailto:${EMAILS.legal}`}
              className="underline underline-offset-2"
            >
              {EMAILS.legal}
            </a>
          </li>
        </ul>
      </PolicySection>
    </PolicyPage>
  );
}
