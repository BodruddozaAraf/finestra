import type { Metadata, Viewport } from "next";
import { Bungee, Yellowtail, Bricolage_Grotesque } from "next/font/google";
import localFont from "next/font/local";
import { SignBoard } from "@/components/chrome/SignBoard";
import { FooterPlate } from "@/components/chrome/FooterPlate";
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
  themeColor: "#f8be14",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://finestra-tan.vercel.app",
  ),
  title: "Finestra | Men's accessories, Bangladesh",
  description:
    "Rings, bracelets, pendants, and anime pieces from Finestra Bangladesh. Eat your veggies and style up.",
  openGraph: {
    type: "website",
    siteName: "Finestra",
    locale: "en_BD",
    title: "Finestra | Men's accessories, Bangladesh",
    description:
      "Rings, bracelets, pendants, and anime pieces from Finestra Bangladesh. Eat your veggies and style up.",
  },
  appleWebApp: {
    title: "Finestra",
  },
};

/** Sets the painted plate before first paint so the sign never flashes. */
const themeBoot = `(function(){try{var t=localStorage.getItem("finestra-plate");if(t==="day"||t==="night"){document.documentElement.setAttribute("data-theme",t)}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bungee.variable} ${yellowtail.variable} ${bricolage.variable} ${gellatio.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh">
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        <SignBoard />
        {children}
        <FooterPlate />
      </body>
    </html>
  );
}
