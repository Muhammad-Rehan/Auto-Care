import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Star } from "lucide-react";
import ContactSection from "@/components/ContactSection";
import FinalCTA from "@/components/FinalCTA";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { coreServices, site } from "@/lib/site";
import { breadcrumbSchema, buildMetadata, jsonLdScript } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Auto Care | Local Automotive Services in Hackney",
  description:
    "Auto Care is a local automotive business at Harvest House, Leaside Rd, London E5 9LU. Sales, servicing, MOT, bodywork and repairs for drivers across Hackney, Clapton and East London.",
  path: "/about",
  keywords: [
    "about Auto Care Hackney",
    "local garage Hackney",
    "automotive business East London",
  ],
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Auto Care"
        title="A Local Automotive Business in Hackney"
        description={`Based at ${site.address.line1} on Leaside Road, Auto Care looks after vehicles for drivers across Hackney, Clapton and the wider East London area.`}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />

      <section
        aria-labelledby="who-heading"
        className="bg-shell py-16 sm:py-20 lg:py-24"
      >
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="Who we are"
                title={<span id="who-heading">Who We Are</span>}
              />
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                <p>
                  Auto Care is an automotive business on Leaside Road in Hackney,
                  serving drivers in London E5 and the surrounding
                  neighbourhoods. We sell vehicles, service them, test them,
                  repair them and put the bodywork right when London driving
                  takes its toll.
                </p>
                <p>
                  We&apos;re set up for the way people actually use cars here:
                  short journeys, stop-start traffic, tight parking and the odd
                  scrape. That means being easy to contact, clear about what a
                  vehicle needs, and honest about what can wait.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid gap-4">
              <div className="rounded-2xl border border-black/[0.07] bg-white p-6">
                <p className="eyebrow flex items-center gap-2 text-muted">
                  <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  Where we are
                </p>
                <address className="mt-3 not-italic text-base font-medium leading-relaxed">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                  <br />
                  {site.address.city} {site.address.postalCode}
                </address>
                <p className="mt-3 text-sm text-muted">
                  A short drive from Clapton, Hackney, Homerton, Stamford Hill
                  and Stoke Newington.
                </p>
              </div>
              <div className="rounded-2xl border border-black/[0.07] bg-ink p-6 text-white">
                <p className="eyebrow flex items-center gap-2 text-white/50">
                  <Star className="h-3.5 w-3.5 fill-current text-accent" aria-hidden="true" />
                  Reputation
                </p>
                <p className="mt-3 font-display text-3xl font-semibold">
                  {site.rating.value} ★
                </p>
                <p className="mt-1 text-sm text-white/60">
                  Google rating from {site.rating.count} reviews
                </p>
                <Link
                  href="/reviews"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-accent"
                >
                  See our reviews
                  <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="what-we-do-heading"
        className="border-t border-black/[0.06] bg-white py-16 sm:py-20"
      >
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title={<span id="what-we-do-heading">What We Do</span>}
              description="Five core services, one team. Most customers come to us for one and end up using the rest."
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {coreServices.map((service, index) => (
              <Reveal key={service.key} delay={index * 0.05} className="h-full">
                <Link
                  href={service.slug}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-black/[0.07] bg-shell p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-white hover:shadow-soft"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-white transition-colors group-hover:bg-accent">
                    <service.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="mt-6 block font-display text-lg font-semibold">
                    {service.title}
                  </span>
                  <span className="mt-2 block text-sm text-muted">
                    {service.tagline}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactSection
        title="Talk to Auto Care"
        description="Whether it's a quote, a booking or a question about your vehicle, message us on WhatsApp or give the team a call."
        id="about-form"
      />

      <FinalCTA
        heading="Let's Get Your Vehicle Sorted"
        body="Sales, servicing, MOT, bodywork and repairs from one local team in Hackney."
        label="About"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        )}
      />
    </>
  );
}
