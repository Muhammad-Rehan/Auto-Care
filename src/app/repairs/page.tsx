import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import ContactSection from "@/components/ContactSection";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ActionLink from "@/components/ActionLink";
import { repairFaqs } from "@/lib/faqs";
import { repairCategories } from "@/lib/repairs";
import {
  breadcrumbSchema,
  buildMetadata,
  jsonLdScript,
  serviceSchema,
} from "@/lib/seo";
import { contextualWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = buildMetadata({
  title: "Car Repairs in Hackney & East London | Auto Care",
  description:
    "Car repairs in Hackney and East London. Brakes, clutches, engines, suspension, exhausts, electrics and diagnostics from a garage rated 4.9★ on Google. WhatsApp Auto Care today.",
  path: "/repairs",
  keywords: [
    "car repairs Hackney",
    "car repair Clapton",
    "mechanic East London",
    "brake repair Hackney",
    "car repairs London E5",
  ],
});

export default function RepairsPage() {
  const repairWhatsApp = contextualWhatsAppLink("repairs");

  return (
    <>
      <PageHero
        eyebrow="Repairs"
        title="Reliable Car Repairs in Hackney & East London"
        description="Strange noise? Warning light? Brakes not feeling right? Tell Auto Care what's happening and we'll help you understand what needs checking."
        service="repairs"
        ctaLabel="WhatsApp About a Repair"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Repairs", path: "/repairs" },
        ]}
      />

      <section
        aria-labelledby="repairs-categories-heading"
        className="bg-shell py-16 sm:py-20 lg:py-24"
      >
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="What we repair"
              title={
                <span id="repairs-categories-heading">
                  Repairs We Handle Every Week
                </span>
              }
              description="If it stops, starts, steers or carries you down the road, we can take a look at it."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {repairCategories.map((category, index) => (
              <Reveal key={category.title} delay={(index % 4) * 0.05} className="h-full">
                <div className="group h-full rounded-2xl border border-black/[0.07] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-black/20 hover:shadow-soft">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-white transition-colors duration-300 group-hover:bg-accent">
                    <category.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {category.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-muted">
                    {category.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                  {category.href ? (
                    <ActionLink
                      href={category.href}
                      event="cta_repairs"
                      label={`Repairs: ${category.title}`}
                      external={false}
                      className="mt-5 inline-flex text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:text-accent"
                    >
                      Read more →
                    </ActionLink>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="repairs-unsure-heading"
        className="border-t border-black/[0.06] bg-white py-16 sm:py-20"
      >
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Reveal>
              <div>
                <SectionHeading
                  eyebrow="Not sure what's wrong?"
                  title={
                    <span id="repairs-unsure-heading">
                      Describe the Symptom. We&apos;ll Find the Cause.
                    </span>
                  }
                />
                <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                  <p>
                    You don&apos;t need to know what&apos;s wrong with your car —
                    that&apos;s our job. What helps most is a description of what
                    you notice: when it happens, what it sounds like, and whether
                    it&apos;s getting worse.
                  </p>
                  <p>
                    A short video of a noise is genuinely useful, as is a photo of
                    any warning light. Send it over on WhatsApp with your
                    registration and we&apos;ll tell you what we&apos;d want to
                    check first.
                  </p>
                </div>
                <ActionLink
                  href={repairWhatsApp}
                  event="cta_repairs"
                  label="Repairs symptom block"
                  className="btn btn-accent mt-8 w-full px-6 py-4 text-base sm:w-auto"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  WhatsApp About a Repair
                </ActionLink>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-black/[0.07] bg-shell p-6 sm:p-8">
                <p className="eyebrow text-muted">Useful details to send</p>
                <ul className="mt-6 space-y-4 text-sm">
                  {[
                    {
                      title: "Your registration",
                      body: "Lets us look up the exact vehicle, engine and specification.",
                    },
                    {
                      title: "When it happens",
                      body: "Cold starts, motorway speeds, under braking, or only when turning.",
                    },
                    {
                      title: "What it sounds or feels like",
                      body: "Squeal, clunk, vibration, pull to one side, or hesitation.",
                    },
                    {
                      title: "How long it's been going on",
                      body: "A fault that appeared yesterday is often treated differently to one you've lived with for months.",
                    },
                  ].map((item) => (
                    <li
                      key={item.title}
                      className="border-b border-black/[0.06] pb-4 last:border-0 last:pb-0"
                    >
                      <p className="font-semibold text-ink">{item.title}</p>
                      <p className="mt-1 text-muted">{item.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FAQ faqs={repairFaqs} heading="Repair FAQs" />

      <ContactSection
        title="Tell Us What Your Car Is Doing"
        description="Fill in the form and we'll open WhatsApp with your vehicle details ready to send."
        defaultService="repairs"
        service="repairs"
        id="repairs-form"
      />

      <FinalCTA
        heading="Something Not Right With Your Car?"
        body="Warning lights, strange noises, brakes that don't feel right — message Auto Care and tell us what's happening."
        message="Hello Auto Care, I'd like to enquire about a vehicle repair."
        label="Repairs"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          serviceSchema({
            name: "Car Repairs",
            description:
              "Mechanical car repairs in Hackney and East London including brakes, clutches, engines, suspension, exhausts, electrics and diagnostics.",
            path: "/repairs",
          }),
        )}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Repairs", path: "/repairs" },
          ]),
        )}
      />
    </>
  );
}
