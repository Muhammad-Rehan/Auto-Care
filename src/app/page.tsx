import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import CoreServices from "@/components/CoreServices";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Hero from "@/components/Hero";
import LocalArea from "@/components/LocalArea";
import Location from "@/components/Location";
import ProcessSteps from "@/components/ProcessSteps";
import Reviews from "@/components/Reviews";
import ServicesGrid from "@/components/ServicesGrid";
import TrustBar from "@/components/TrustBar";
import VisualSection from "@/components/VisualSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import { homeFaqs } from "@/lib/faqs";
import { buildMetadata, faqSchema, jsonLdScript } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Car Repairs, Servicing, MOT & Bodywork in Hackney | Auto Care",
  description:
    "Local automotive business in Hackney, East London. Vehicle sales, servicing, MOT, bodywork and repairs from a team rated 4.9★ on Google. Call or WhatsApp Auto Care today.",
  path: "/",
  keywords: [
    "car repairs Hackney",
    "car servicing East London",
    "MOT Hackney",
    "car bodywork Hackney",
    "mechanic Clapton",
    "car garage London E5",
  ],
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <CoreServices />
      <ServicesGrid />
      <WhyChooseUs />
      <ProcessSteps />
      <VisualSection />
      <Reviews />
      <LocalArea />
      <FAQ
        faqs={homeFaqs}
        description="Quick answers about our services, location and how to get in touch. If your question isn't here, message Auto Care on WhatsApp."
      />
      <ContactSection />
      <Location />
      <FinalCTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(faqSchema(homeFaqs))}
      />
    </>
  );
}
