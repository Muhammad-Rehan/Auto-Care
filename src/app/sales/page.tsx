import type { Metadata } from "next";
import { ArrowRight, Camera, Car, MessageCircle, Wallet } from "lucide-react";
import ContactSection from "@/components/ContactSection";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import VehicleCard from "@/components/VehicleCard";
import { salesFaqs } from "@/lib/faqs";
import { buildMetadata, breadcrumbSchema, jsonLdScript } from "@/lib/seo";
import { availableVehicles } from "@/lib/vehicles";
import ActionLink from "@/components/ActionLink";
import { contextualWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = buildMetadata({
  title: "Cars for Sale in East London | Auto Care",
  description:
    "Looking for your next car? Auto Care in Hackney handles vehicle sales across East London. Tell us the make, model and budget you're working with and we'll let you know what's available.",
  path: "/sales",
  keywords: [
    "cars for sale East London",
    "used cars Hackney",
    "car sales Clapton",
    "vehicle sales London E5",
  ],
});

const steps = [
  {
    icon: Wallet,
    title: "Tell us your budget",
    body: "Make, model, mileage, fuel type, gearbox and how much you want to spend. The more detail, the better we can help.",
  },
  {
    icon: Car,
    title: "We'll check what's available",
    body: "We'll let you know what we have in stock or can source, along with the details that matter — history, condition and mileage.",
  },
  {
    icon: Camera,
    title: "View it in Hackney",
    body: "Come down to Leaside Road, see the vehicle in person and ask the questions you can't ask from photos.",
  },
];

export default function SalesPage() {
  const stock = availableVehicles();
  const salesWhatsApp = contextualWhatsAppLink("sales");

  return (
    <>
      <PageHero
        eyebrow="Vehicle sales"
        title="Cars for Sale in East London"
        description="Auto Care handles vehicle sales alongside servicing, MOT, bodywork and repairs. Tell us what you're looking for and we'll let you know what we can source."
        service="sales"
        ctaLabel="WhatsApp About Sales"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Sales", path: "/sales" },
        ]}
      />

      <section
        aria-labelledby="stock-heading"
        className="bg-shell py-16 sm:py-20 lg:py-24"
      >
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Current stock"
              title={
                <span id="stock-heading">
                  {stock.length > 0
                    ? "Vehicles Available Now"
                    : "Looking for your next vehicle?"}
                </span>
              }
              description={
                stock.length > 0
                  ? "Every vehicle below is available to view at our Hackney site. Message us on WhatsApp to arrange a viewing or ask a question."
                  : "We don't have vehicles listed on the website right now. If you tell us what you're after, we'll let you know as soon as something suitable comes in."
              }
            />
          </Reveal>

          {stock.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {stock.map((vehicle, index) => (
                <Reveal key={vehicle.id} delay={index * 0.06}>
                  <VehicleCard vehicle={vehicle} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
              <Reveal>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-black/[0.07] bg-white p-6 shadow-soft sm:p-8">
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight">
                      Looking for your next vehicle?
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                      Send us the details of what you need and we&apos;ll come
                      back to you. It costs nothing to ask, and it means
                      you&apos;re first in line when the right vehicle arrives.
                    </p>
                    <ul className="mt-6 space-y-3 text-sm text-ink/80">
                      {[
                        "Make and model you're considering",
                        "Budget, including any part-exchange",
                        "Maximum mileage you're comfortable with",
                        "Petrol, diesel, hybrid or electric",
                        "Manual or automatic",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <ActionLink
                    href={salesWhatsApp}
                    event="cta_sales"
                    label="Sales stock empty state"
                    className="btn btn-accent mt-8 w-full px-6 py-4 text-base sm:w-auto"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    WhatsApp About Vehicle Sales
                  </ActionLink>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="grid h-full gap-4">
                  <div className="rounded-2xl border border-black/[0.07] bg-white p-6">
                    <h3 className="font-display text-lg font-semibold">
                      Part-exchange
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      If you already have a car to move on, send us the
                      registration, mileage, MOT history and a few photos. We can
                      usually give you an indication quickly.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-black/[0.07] bg-white p-6">
                    <h3 className="font-display text-lg font-semibold">
                      Sourcing a specific car
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Looking for something particular — a specific spec,
                      colour or engine? Tell us, and we&apos;ll keep an eye out
                      for it while you decide.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-black/[0.07] bg-ink p-6 text-white">
                    <h3 className="font-display text-lg font-semibold">
                      Prefer to talk it through?
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">
                      Call the team on 020 8806 3311 or send a WhatsApp message.
                      Either way you&apos;re speaking to the people who handle
                      the vehicle.
                    </p>
                    <ActionLink
                      href={salesWhatsApp}
                      event="cta_sales"
                      label="Sales sourcing card"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-accent"
                    >
                      Start a sales enquiry
                      <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
                    </ActionLink>
                  </div>
                </div>
              </Reveal>
            </div>
          )}
        </div>
      </section>

      <section
        aria-labelledby="sales-process-heading"
        className="border-t border-black/[0.06] bg-white py-16 sm:py-20"
      >
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Buying with Auto Care"
              title={<span id="sales-process-heading">How Buying Works</span>}
              description="A straightforward process, whether you're buying your first car or replacing a vehicle you've had for years."
            />
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.07} className="h-full">
                <div className="h-full rounded-2xl border border-black/[0.07] bg-shell p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-white">
                    <step.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FAQ faqs={salesFaqs} heading="Vehicle Sales FAQs" />
      <ContactSection
        title="Start a Sales Enquiry"
        description="Tell us what you're after and we'll open WhatsApp with your enquiry ready to send."
        defaultService="sales"
        service="sales"
        id="sales-form"
      />
      <FinalCTA
        heading="Looking for Your Next Car?"
        body="Tell Auto Care what you need — make, model, budget and mileage — and we'll let you know what's available."
        message="Hello Auto Care, I'd like to enquire about vehicle sales."
        label="Sales"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Sales", path: "/sales" },
          ]),
        )}
      />
    </>
  );
}
