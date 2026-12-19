import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Instrument_Sans } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE } from "@/lib/site";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const title = "Divinely Events Decor Ireland | Luxury Wedding Stylist & Event Decor";
const description =
  "Luxury wedding styling and lavish event decor across Ireland, based in Waterford and Wexford. Bespoke ceremony, reception and venue styling, thoughtfully created around your story.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: title, template: "%s | Divinely Events Decor Ireland" },
  description,
  keywords: [
    "wedding stylist Ireland",
    "event decor Ireland",
    "luxury wedding decor",
    "Waterford wedding decor",
    "Wexford wedding decor",
    "wedding styling",
    "mandap",
  ],
  openGraph: {
    type: "website",
    locale: "en_IE",
    siteName: SITE.name,
    title,
    description,
    images: [
      {
        url: "/images/draped-arch-florals.jpg",
        width: 1251,
        height: 1341,
        alt: "Champagne silk canopy draped over a floral arch",
      },
    ],
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#f8f4ec",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  description,
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  image: `${SITE.url}/images/draped-arch-florals.jpg`,
  logo: `${SITE.url}/images/logo-monogram.png`,
  areaServed: { "@type": "Country", name: "Ireland" },
  sameAs: [SITE.instagram],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bodoni.variable} ${instrument.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
