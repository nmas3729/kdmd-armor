import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import PageIntro from "@/components/PageIntro";
import QuoteSection from "@/components/QuoteSection";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description:
    "Contact KDMD ARMOR to discuss professional private security for your business, estate, school or farm.",
};

export default function ContactPage() {
  return (
    <SiteLayout>
      <main id="main-content">
        <PageIntro eyebrow="Contact KDMD ARMOR" title="Start a conversation about security." description="Share a little about your site and requirements. The KDMD ARMOR team will discuss the next steps with you." />
        <QuoteSection />
      </main>
    </SiteLayout>
  );
}
