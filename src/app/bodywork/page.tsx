import type { Metadata } from "next";
import { Camera, MessageCircle, PhoneCall } from "lucide-react";
import ContactSection from "@/components/ContactSection";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ActionLink from "@/components/ActionLink";
import { bodyworkAreas } from "@/lib/bodywork";
import { bodyworkFaqs } from "@/lib/faqs";
import {
  breadcrumbSchema,
  buildMetadata,
  jsonLdScript,
  serviceSchema,
} from "@/lib/seo";
import { generateWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = buildMetadata({
  title: "Car Bodywork in Hackney & East London | Auto Care",
  description:
    "Vehicle bodywork and paintwork in Hackney, East London. Accident damage, dent repair, scratch repair, bumper repair and cosmetic work. Send photos on WhatsApp for a quote.",
  path: "/bodywork",
  keywords: [
    "car bodywork Hackney",
    "car body repair East London",
    "bumper repair Clapton",
    "car scratch repair London E5",
    "accident damage repair Hackney",
  ],
});

const quoteMessage =
  "Hello Auto Care, I'd like to enquire about vehicle bodywork.";

export default function BodyworkPage() {
  return (
    <>
      <PageHero
        eyebrow="Bodywork"
        title="Professional Vehicle Bodywork"
        description="From car park dents and scratched bumpers to accident damage and full panel refinishing — send us a few photos and we'll tell you what's involved."
        service="bodywork"
        ctaLabel="Get a Bodywork Quote"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Bodywork", path: "/bodywork" },
        ]}
      />

      <section
        aria-labelledby="bodywork-areas-heading"
        className="bg-shell py-16 sm:py-20 lg:py-24"
      >
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="What we cover"
              title={
                <span id="bodywork-areas-heading">
                  Bodywork Services, Start to Finish
                </span>
              }
              description="Urban driving leaves marks. These are the bodywork jobs we're asked about most often across Hackney and East London."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {bodyworkAreas.map((area, index) => (
              <Reveal key={area.title} delay={(index % 3) * 0.06} className="h-full">
                <div className="group h-full rounded-2xl border border-black/[0.07] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-black/20 hover:shadow-soft">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                    <area.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {area.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="bodywork-gallery-heading"
        className="border-t border-black/[0.06] bg-white py-16 sm:py-20"
      >
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Our work"
              title={<span id="bodywork-gallery-heading">Attention to Detail</span>}
              description="Colour matching, preparation and finishing are what separate a repair you can see from one you can't."
            />
          </Reveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-black/[0.07] bg-gradient-to-br from-ink-soft to-shell" />
            </Reveal>
            <div className="grid gap-4">
              <Reveal delay={0.06}>
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-black/[0.07] bg-gradient-to-br from-ink-soft to-shell" />
              </Reveal>
              <Reveal delay={0.12}>
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-black/[0.07] bg-gradient-to-br from-ink-soft to-shell" />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="bodywork-quote-heading"
        className="relative overflow-hidden bg-ink text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(45% 45% at 80% 10%, rgba(229,57,53,0.2) 0%, transparent 65%)",
          }}
        />
        <div className="shell relative py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Reveal>
              <div>
                <SectionHeading
                  tone="dark"
                  eyebrow="Quotes"
                  title={
                    <span id="bodywork-quote-heading">
                      Getting a Bodywork Quote
                    </span>
                  }
                  description="Photos are worth a thousand words when it comes to body damage. Send them over and we can usually give you a much more accurate answer."
                />
                <ul className="mt-8 space-y-3 text-sm text-white/70">
                  {[
                    "A wide shot showing where the damage sits on the vehicle",
                    "Close-ups of the damage from a couple of angles",
                    "Your registration, make and model",
                    "Whether the paint has been broken or just scuffed",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Camera
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col justify-center gap-4">
                <ActionLink
                  href={generateWhatsAppLink(quoteMessage)}
                  event="cta_bodywork"
                  label="Bodywork quote"
                  className="btn btn-accent w-full px-6 py-4 text-base"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Get a Bodywork Quote
                </ActionLink>
                <ActionLink
                  href="tel:+442088063311"
                  event="phone_click"
                  label="Bodywork call"
                  external={false}
                  className="btn btn-ghost-light w-full px-6 py-4 text-base"
                >
                  <PhoneCall className="h-5 w-5" aria-hidden="true" />
                  Call +44 20 8806 3311
                </ActionLink>
                <p className="text-sm text-white/50">
                  Photos help, but they&apos;re not essential — a description and
                  your registration is enough to start the conversation.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FAQ faqs={bodyworkFaqs} heading="Bodywork FAQs" />

      <ContactSection
        title="Send Us Your Bodywork Details"
        description="Fill in the form and we'll open WhatsApp with your enquiry ready to send, photos or not."
        defaultService="bodywork"
        service="bodywork"
        id="bodywork-form"
      />

      <FinalCTA
        heading="Got Damage That Needs Looking At?"
        body="Send Auto Care a few photos on WhatsApp and we'll tell you what the repair involves."
        message={quoteMessage}
        label="Bodywork"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          serviceSchema({
            name: "Vehicle Bodywork",
            description:
              "Vehicle bodywork and paintwork repairs in Hackney and East London, including accident damage, dent, scratch and bumper repair.",
            path: "/bodywork",
          }),
        )}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Bodywork", path: "/bodywork" },
          ]),
        )}
      />
    </>
  );
}
