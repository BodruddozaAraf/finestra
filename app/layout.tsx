import type { Metadata, Viewport } from "next";
import { Bungee, Yellowtail, Bricolage_Grotesque } from "next/font/google";
import localFont from "next/font/local";
import { SignBoard } from "@/components/chrome/SignBoard";
import { FooterPlate } from "@/components/chrome/FooterPlate";
import { SpinTrigger } from "@/components/promo/SpinTrigger";
import { Toaster } from "@/components/ui/Toast";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

/**
 * Gellatio is the logo face (licensed, self-hosted from app/fonts) and sits
 * behind --font-logo, used by the header wordmark. Brittany (tagline,
 * statement) is still not on hand, so the script role is held by Yellowtail
 * behind --font-script. Repointing that one variable to the licensed file
 * swaps the brand voice without touching a component.
 */
const gellatio = localFont({
  src: "./fonts/Gellatio-Regular.woff2",
  weight: "400",
  variable: "--font-gellatio",
  display: "swap",
});

const bungee = Bungee({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bungee",
  display: "swap",
});

const yellowtail = Yellowtail({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-yellowtail",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export const viewport: Viewport = {
  // The browser bar matches the yellow sign at the top of every page.
  themeColor: "#f8be14",
  // The site is a black board throughout, so form controls, scrollbars and
  // the overscroll ground are drawn dark from the first paint.
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Finestra | Men's accessories, Bangladesh",
  description: SITE_DESCRIPTION,
  // Every page names itself as the one true address, so the Vercel URL, a
  // www copy, or a filtered ?category= link never competes with it in search.
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_BD",
    title: "Finestra | Men's accessories, Bangladesh",
    description: SITE_DESCRIPTION,
    url: "./",
  },
  twitter: { card: "summary_large_image" },
  appleWebApp: {
    title: SITE_NAME,
  },
  // Search Console and Bing Webmaster ask for a token once; set these on
  // Vercel and redeploy. Unset, no tag is written.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bungee.variable} ${yellowtail.variable} ${bricolage.variable} ${gellatio.variable}`}
    >
      <body className="min-h-dvh">
        <SignBoard />
        {children}
        <FooterPlate />
        {/* Site-wide, client-only overlays: the Spin & Win badge (its dialog
            loads on demand) and the one toast slot everything shares. */}
        <SpinTrigger />
        <Toaster />
      </body>
    </html>
  );
}
