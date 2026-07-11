import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { JsonLd, SITE } from "./components/ui";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#173a5e",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Psychiatric Care in Austin, TX | Peak Mind Psychiatry",
    template: "%s | Peak Mind Psychiatry",
  },
  description:
    "Peak Mind Psychiatry provides comprehensive psychiatric evaluations, medication management, and personalized mental health care for children, adolescents, adults, professionals, and athletes in Austin, Texas, with secure telehealth throughout Texas.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Peak Mind Psychiatry",
    locale: "en_US",
    url: SITE,
    title: "Psychiatric Care in Austin, TX | Peak Mind Psychiatry",
    description:
      "Comprehensive psychiatric evaluations, medication management, and personalized mental health care for kids, professionals, and athletes in Austin — with telehealth across Texas.",
    images: [{ url: "/logo.png", width: 800, height: 233, alt: "Peak Mind Psychiatry" }],
  },
  twitter: {
    card: "summary",
    title: "Psychiatric Care in Austin, TX | Peak Mind Psychiatry",
    description:
      "Comprehensive psychiatric evaluations and personalized mental health care in Austin, TX.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "Health",
};

const clinicSchema = {
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "LocalBusiness"],
  "@id": `${SITE}/#clinic`,
  name: "Peak Mind Psychiatry",
  url: SITE,
  logo: `${SITE}/logo.png`,
  image: `${SITE}/logo.png`,
  description:
    "Comprehensive psychiatric evaluations, medication management, and personalized mental health care for children, adolescents, adults, professionals, and athletes in Austin, Texas, with secure telehealth throughout Texas.",
  medicalSpecialty: "Psychiatry",
  priceRange: "$185 - $395",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1801 West Koenig Lane",
    addressLocality: "Austin",
    addressRegion: "TX",
    postalCode: "78756",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "City", name: "Austin" },
    { "@type": "State", name: "Texas" },
  ],
  founder: {
    "@type": "Person",
    "@id": `${SITE}/#peter`,
    name: "Peter Clauter",
    honorificSuffix: "PMHNP-BC",
    jobTitle: "Psychiatric-Mental Health Nurse Practitioner",
    url: `${SITE}/about`,
    worksFor: { "@id": `${SITE}/#clinic` },
    alumniOf: "The University of Texas at Austin",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="font-sans">
        <a href="#main" className="skip-link">Skip to content</a>
        <JsonLd data={clinicSchema} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
