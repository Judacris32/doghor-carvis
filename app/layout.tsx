import type { Metadata, Viewport } from "next";
import "@fontsource/bodoni-moda/400.css";
import "@fontsource/bodoni-moda/500.css";
import "@fontsource/bodoni-moda/600.css";
import "@fontsource/bodoni-moda/400-italic.css";
import "@fontsource/bodoni-moda/500-italic.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "./globals.css";
import { site } from "@/content/site";
import { awards } from "@/content/recognition";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CtaBanner } from "@/components/layout/CtaBanner";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Bespoke African Menswear by ${site.founder}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} | Bespoke African Menswear`,
    description: site.description,
    locale: "en_NG",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#1A0E0A",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ClothingStore",
      name: site.name,
      url: site.url,
      email: site.email,
      telephone: site.phoneDisplay.replace(/\s/g, ""),
      description: site.description,
      address: { "@type": "PostalAddress", addressLocality: "Yenagoa", addressRegion: "Bayelsa", addressCountry: "NG" },
      areaServed: ["NG", "Worldwide"],
      founder: { "@type": "Person", name: site.founder },
    },
    {
      "@type": "Person",
      name: site.founder,
      jobTitle: site.founderRole,
      worksFor: { "@type": "Organization", name: site.name },
      award: awards.map((a) => `${a.title}, ${a.organiser} (${a.date})`),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important;clip-path:none!important}.curtain{display:none!important}.split-word,.reveal-zoom{transform:none!important}.reveal-clip{clip-path:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-ebony">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <CtaBanner />
        <Footer />
      </body>
    </html>
  );
}
