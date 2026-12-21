import { HeroBanner } from "@/components/home/HeroBanner";
import { ShelfRail } from "@/components/home/ShelfRail";
import { BestSellers, NewArrivals } from "@/components/home/ProductRow";
import { WhyFinestra } from "@/components/home/WhyFinestra";
import { ClosingBanner } from "@/components/home/ClosingBanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { CHANNELS, EMAILS } from "@/lib/contact";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export default function HomePage() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: SITE_NAME,
              url: SITE_URL,
              description: SITE_DESCRIPTION,
              areaServed: "BD",
              email: EMAILS.info,
              sameAs: CHANNELS.filter((c) => c.id !== "whatsapp").map(
                (c) => c.href,
              ),
            },
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: SITE_URL,
              name: SITE_NAME,
              inLanguage: "en",
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
          ],
        }}
      />
      <HeroBanner />
      <ShelfRail />
      <BestSellers />
      <NewArrivals />
      <WhyFinestra />
      <ClosingBanner />
    </main>
  );
}
