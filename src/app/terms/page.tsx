import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms | Auto Care",
  description:
    "The terms that apply when you use the Auto Care website and when you enquire about vehicle sales, servicing, MOT, bodywork or repairs.",
  path: "/terms",
});

const sections = [
  {
    heading: "Use of this website",
    body: [
      "This website is provided for general information about Auto Care and the services we offer. Content may be updated or changed without notice.",
    ],
  },
  {
    heading: "Enquiries and quotations",
    body: [
      "Enquiries submitted through this website are sent to us via WhatsApp. Nothing on this site constitutes a binding quotation. Prices, availability and timescales are confirmed with you directly once we've seen the vehicle or discussed your requirements.",
    ],
  },
  {
    heading: "Vehicle information",
    body: [
      "Any vehicle details shown on this site are provided for guidance. We recommend viewing a vehicle in person and checking its documentation before committing to a purchase.",
    ],
  },
  {
    heading: "Third-party services",
    body: [
      "WhatsApp and Google Maps are third-party services with their own terms and privacy policies. We are not responsible for their content or availability.",
    ],
  },
  {
    heading: "Liability",
    body: [
      "We take care to keep the information on this website accurate, but we don't accept liability for any loss arising from reliance on it. Nothing here limits our liability where it cannot lawfully be limited.",
    ],
  },
  {
    heading: "Governing law",
    body: [
      `These terms are governed by the law of England and Wales. Auto Care, ${site.address.line1}, ${site.address.line2}, ${site.address.city} ${site.address.postalCode}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="shell max-w-3xl">
        <Breadcrumbs
          tone="light"
          items={[
            { name: "Home", path: "/" },
            { name: "Terms", path: "/terms" },
          ]}
        />
        <Reveal>
          <h1 className="font-display text-[2rem] font-semibold leading-tight tracking-tight sm:text-[2.5rem]">
            Terms
          </h1>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-5 text-base leading-relaxed text-muted">
            The terms that apply to your use of this website and to any enquiry
            you send to Auto Care.
          </p>
        </Reveal>

        <div className="mt-10 space-y-8">
          {sections.map((section) => (
            <Reveal key={section.heading}>
              <div>
                <h2 className="font-display text-xl font-semibold tracking-tight">
                  {section.heading}
                </h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 20)}
                    className="mt-3 text-sm leading-relaxed text-ink/80 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
