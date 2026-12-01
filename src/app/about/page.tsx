import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import PageIntro from "@/components/PageIntro";
import AboutSection from "@/components/AboutSection";
import FleetAndMission from "@/components/FleetAndMission";
import LeadershipSection from "@/components/LeadershipSection";
import TrustStrip from "@/components/TrustStrip";

export const metadata: Metadata = {
  title: "About KDMD ARMOR",
  description:
    "Learn about KDMD ARMOR's private security philosophy, directors, mission, vision and PSIRA registration.",
};

export default function AboutPage() {
  return (
    <SiteLayout>
      <main id="main-content">
        <PageIntro eyebrow="About KDMD ARMOR" title="A trusted private security partner." description="KDMD ARMOR safeguards businesses, communities and properties across the West Rand." />
        <AboutSection />
        <FleetAndMission />
        <LeadershipSection />
        <TrustStrip />
      </main>
    </SiteLayout>
  );
}
