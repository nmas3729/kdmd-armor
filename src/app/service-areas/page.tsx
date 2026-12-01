import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import PageIntro from "@/components/PageIntro";
import ServiceAreas from "@/components/ServiceAreas";

export const metadata: Metadata = {
  title: "Service Areas",
  description:
    "KDMD ARMOR's published service areas include Randfontein, Tarlton, Krugersdorp, Brandvlei, Roodepoort and Magaliesburg.",
};

export default function ServiceAreasPage() {
  return (
    <SiteLayout>
      <main id="main-content">
        <PageIntro eyebrow="Service areas" title="West Rand coverage, close to home." description="KDMD ARMOR serves Randfontein and surrounding communities. Select a published service area to start an enquiry." />
        <ServiceAreas />
      </main>
    </SiteLayout>
  );
}
