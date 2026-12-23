import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Lato, Marcellus } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import Preloader from "@/components/Preloader";
import AccessibilityWidget from "@/components/AccessibilityWidget";
import { A11Y_INLINE_SCRIPT } from "@/lib/a11y";
import { site } from "@/lib/site";

const marcellus = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const lato = Lato({ subsets: ["latin"], weight: ["300", "400", "700"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Careland Home Care — Non-Medical Home Care in Southeast Michigan",
    template: "%s | Careland Home Care",
  },
  description:
    "Careland Home Care provides trusted non-medical in-home care throughout Southeast Michigan. Personal care, companionship, homemaking, respite care. Medicaid Home Help & Private Pay accepted. Call 734-325-9023.",
  keywords: ["home care Michigan", "non-medical home care", "Medicaid Home Help", "senior home care Detroit", "respite care", "Careland Home Care"],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    images: [{ url: site.img.family, width: 1200, height: 630, alt: "Careland Home Care — non-medical home care in Southeast Michigan" }],
  },
  icons: { icon: site.img.emblem },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#1a2333" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "MedicalBusiness"],
  name: site.legalName,
  url: site.url,
  logo: `${site.url}${site.img.logo}`,
  image: `${site.url}${site.img.family}`,
  telephone: "+17343259023",
  email: site.email,
  slogan: "Where comfort meets compassionate care.",
  description: "Non-medical in-home care services throughout Southeast Michigan — personal care, companionship, homemaking, respite care, and senior home care. Approved Michigan Medicaid Home Help provider.",
  address: { "@type": "PostalAddress", addressRegion: "MI", addressCountry: "US" },
  areaServed: ["Detroit", "Livonia", "Dearborn", "Westland", "Farmington Hills", "Flint", "Saginaw"].map((name) => ({
    "@type": "City", name, containedInPlace: { "@type": "State", name: "Michigan" },
  })),
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" },
  ],
  sameAs: [site.mapsUrl, ...Object.values(site.social)],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-US" className={`${marcellus.variable} ${lato.variable}`} suppressHydrationWarning>
      <body>
        {/* Apply saved accessibility settings before the first paint */}
        <script dangerouslySetInnerHTML={{ __html: A11Y_INLINE_SCRIPT }} />
        <Preloader />
        <noscript><style>{".loader{display:none!important}"}</style></noscript>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
        <AccessibilityWidget />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
