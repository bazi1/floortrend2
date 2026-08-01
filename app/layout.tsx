import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import { ThemeProvider } from "@/lib/ThemeContext";
import { QuoteModalProvider } from "@/lib/QuoteModalContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollToTop from "@/components/ScrollToTop";
import CookieConsent from "@/components/CookieConsent";
import QuoteModal from "@/components/QuoteModal";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://floortrend.mk"),
  title: {
    default: "Floor Trend | Premium Laminate Flooring in Tetovo & Gostivar, North Macedonia",
    template: "%s | Floor Trend",
  },
  description:
    "Floor Trend supplies and professionally installs premium laminate flooring across North Macedonia. Serving Tetovo, Gostivar, Skopje and beyond with quality materials and expert workmanship.",
  keywords: [
    "laminate Tetovo",
    "laminate Gostivar",
    "laminate North Macedonia",
    "laminate installation",
    "laminate supplier",
    "laminate flooring Macedonia",
    "Floor Trend",
  ],
  authors: [{ name: "Floor Trend" }],
  openGraph: {
    title: "Floor Trend | Premium Laminate Flooring in North Macedonia",
    description:
      "High-quality laminate flooring, supplied and installed by professionals in Tetovo, Gostivar and across North Macedonia.",
    url: "https://floortrend.mk",
    siteName: "Floor Trend",
    locale: "sq_MK",
    alternateLocale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Floor Trend | Premium Laminate Flooring in North Macedonia",
    description:
      "High-quality laminate flooring, supplied and installed by professionals in Tetovo, Gostivar and across North Macedonia.",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Floor Trend",
  image: "https://floortrend.mk/og-image.jpg",
  "@id": "https://floortrend.mk",
  url: "https://floortrend.mk",
  telephone: "+38944123456",
  priceRange: "$$",
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Ilindenska bb",
      addressLocality: "Tetovo",
      addressCountry: "MK",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "Bulevardi Metodija Andonov Çento",
      addressLocality: "Gostivar",
      addressCountry: "MK",
    },
  ],
  areaServed: "North Macedonia",
  sameAs: ["https://facebook.com", "https://instagram.com"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sq" className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <QuoteModalProvider>
              <Navbar />
              <main>{children}</main>
              <Footer />
              <WhatsAppButton />
              <ScrollToTop />
              <CookieConsent />
              <QuoteModal />
            </QuoteModalProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
