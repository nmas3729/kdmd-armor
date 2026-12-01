import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import AboutSection from "@/components/AboutSection";
import ServicesGrid from "@/components/ServicesGrid";
import TechShowcase from "@/components/TechShowcase";
import FleetAndMission from "@/components/FleetAndMission";
import MarketsSection from "@/components/MarketsSection";
import ServiceAreas from "@/components/ServiceAreas";
import QuoteSection from "@/components/QuoteSection";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Private Security in Randfontein & West Rand",
  description:
    "KDMD ARMOR provides PSIRA-registered security for businesses, estates, schools and farms across Randfontein and the West Rand.",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${company.siteUrl}/#business`,
  name: company.legalName,
  url: company.siteUrl,
  image: `${company.siteUrl}/images/kdmd-fleet.png`,
  telephone: company.phones[0].href.replace("tel:", ""),
  email: company.emails[0].display,
  identifier: {
    "@type": "PropertyValue",
    name: "PSIRA registration number",
    value: company.registration,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "4 M'c Gregor Street, Ngema Properties",
    addressLocality: "Westonaria",
    addressRegion: "Gauteng",
    postalCode: "1779",
    addressCountry: "ZA",
  },
  areaServed: company.areas.map((name) => ({ "@type": "Place", name })),
};

export default function Home() {
  return (
    <SiteLayout>
      <main id="main-content">
        <Hero />
        <TrustStrip />
        <AboutSection />
        <ServicesGrid />
        <TechShowcase />
        <FleetAndMission />
        <MarketsSection />
        <ServiceAreas />
        <QuoteSection />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </SiteLayout>
  );
}
