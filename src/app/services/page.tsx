import type { Metadata } from "next";
import { CalendarCheck, CircleDollarSign, FileText, ShieldCheck } from "lucide-react";
import FinalCTA from "@/components/FinalCTA";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ServicesGrid from "@/components/ServicesGrid";
import { buildMetadata, breadcrumbSchema, jsonLdScript } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Car Servicing & Vehicle Services in Hackney | Auto Care",
  description:
    "Vehicle servicing, maintenance and diagnostics in Hackney, East London. Car servicing, brakes, tyres, wheel alignment, air conditioning, electrics and seasonal checks. Call or WhatsApp Auto Care.",
  path: "/services",
  keywords: [
    "car servicing Hackney",
    "vehicle servicing East London",
    "car diagnostics Hackney",
    "mechanic Clapton",
    "car garage London E5",
  ],
});

const expectations = [
  {
    icon: FileText,
    title: "A clear explanation first",
    body: "We tell you what we found, why it matters and what can wait, before any work is agreed.",
  },
  {
    icon: ShieldCheck,
    title: "Work matched to the vehicle",
    body: "Recommendations are based on your car's mileage, age, service history and how you actually use it.",
  },
  {
    icon: CalendarCheck,
    title: "Reminders that make sense",
    body: "We'll flag anything with a deadline — MOT dates, advisories, wear items — so it doesn't sneak up on you.",
  },
  {
    icon: CircleDollarSign,
    title: "No surprises on collection",
    body: "If something changes while the vehicle is with us, you hear about it before the extra work is carried out.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Servicing & maintenance"
        title="Vehicle Servicing & Maintenance"
        description="Routine servicing, maintenance and diagnostics for cars across Hackney, Clapton and East London. Tell us your mileage and what the manufacturer recommends, and we'll take it from there."
        service="services"
        ctaLabel="WhatsApp About Servicing"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />

      <ServicesGrid
        eyebrow="Service areas"
        heading="Servicing, Maintenance & Diagnostics"
        description="Each service below has its own page with more detail on what's included and when it's worth booking."
      />

      <section
        aria-labelledby="expect-heading"
        className="border-t border-black/[0.06] bg-shell py-16 sm:py-20 lg:py-24"
      >
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="What to expect"
              title={<span id="expect-heading">How We Handle Every Visit</span>}
              description="Servicing shouldn't be a black box. Here's what dealing with Auto Care looks like in practice."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {expectations.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06} className="h-full">
                <div className="h-full rounded-2xl border border-black/[0.07] bg-white p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA
        heading="Book Your Vehicle In"
        body="Servicing, maintenance, diagnostics, tyres, air conditioning and seasonal checks — message Auto Care with your registration and mileage."
        message="Hello Auto Care, I'd like to enquire about vehicle servicing."
        label="Services"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        )}
      />
    </>
  );
}
