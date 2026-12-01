import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import PageIntro from "@/components/PageIntro";
import ServicesGrid from "@/components/ServicesGrid";
import TechShowcase from "@/components/TechShowcase";

export const metadata: Metadata = {
  title: "Security Services",
  description:
    "Explore KDMD ARMOR's commercial, educational, residential, agricultural and specialist security services.",
};

export default function ServicesPage() {
  return (
    <SiteLayout>
      <main id="main-content">
        <PageIntro eyebrow="Security services" title="Professional protection for every site." description="From business and estate security to patrols, access control and specialist protection, explore services designed around your operational needs." />
        <ServicesGrid full />
        <TechShowcase />
      </main>
    </SiteLayout>
  );
}
