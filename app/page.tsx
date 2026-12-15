import { HeroBanner } from "@/components/home/HeroBanner";
import { ShelfRail } from "@/components/home/ShelfRail";
import { Diptych } from "@/components/home/Diptych";
import { Reviews, hasReviews } from "@/components/home/Reviews";
import { ClosingBanner } from "@/components/home/ClosingBanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { CHANNELS } from "@/lib/contact";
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
      <Diptych />
      {/* Proof after the pitch: the shelf and the brand's position first,
          then customers saying it held up, then the way in. The story lives
          on /about. */}
      <Reviews />
      <ClosingBanner after={hasReviews ? "tin" : "plate"} />
    </main>
  );
}
