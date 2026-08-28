import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import Location from "@/components/Location";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ActionLink from "@/components/ActionLink";
import { site } from "@/lib/site";
import { breadcrumbSchema, buildMetadata, jsonLdScript } from "@/lib/seo";
import { generateWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = buildMetadata({
  title: "Contact Auto Care | Hackney & East London",
  description:
    "Contact Auto Care in Hackney. Call +44 20 8806 3311 or WhatsApp the team, or send your vehicle details using the enquiry form. Harvest House, Leaside Rd, London E5 9LU.",
  path: "/contact",
  keywords: [
    "contact Auto Care Hackney",
    "garage near me London E5",
    "car garage Hackney contact",
  ],
});

const whatsappHref = generateWhatsAppLink(
  "Hello Auto Care, I'd like to enquire about my vehicle.",
);

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-black/[0.06] bg-white pt-10 pb-14 sm:pt-12 sm:pb-16">
        <div className="shell">
          <Breadcrumbs
            tone="light"
            items={[
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]}
          />
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-muted">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              Contact
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-4 font-display text-[2.1rem] font-semibold leading-[1.08] tracking-tight sm:text-[2.6rem] lg:text-[3.1rem]">
              Talk to Auto Care
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Call us, message us on WhatsApp, or send your vehicle details using
              the form. Whichever you choose, you&apos;re speaking to the team
              that will be working on your car.
            </p>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="contact-details-heading"
        className="bg-shell py-14 sm:py-16"
      >
        <div className="shell">
          <h2 id="contact-details-heading" className="sr-only">
            Contact details
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: MessageCircle,
                title: "WhatsApp",
                lines: [site.whatsapp.display],
                cta: { label: "Message us", href: whatsappHref, external: true },
                event: "whatsapp_click" as const,
              },
              {
                icon: Phone,
                title: "Phone",
                lines: [site.phone.display],
                cta: { label: "Call now", href: site.phone.href, external: false },
                event: "phone_click" as const,
              },
              {
                icon: MapPin,
                title: "Address",
                lines: [
                  site.address.line1,
                  site.address.line2,
                  `${site.address.city} ${site.address.postalCode}`,
                ],
                cta: { label: "Get directions", href: site.mapsUrl, external: true },
                event: "directions_click" as const,
              },
              {
                icon: Star,
                title: "Google rating",
                lines: [`${site.rating.value} ★ from ${site.rating.count} reviews`],
                cta: {
                  label: "View reviews",
                  href: site.googleReviewsUrl,
                  external: true,
                },
                event: "google_reviews_click" as const,
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-black/[0.07] bg-white p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <div className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {item.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                  <ActionLink
                    href={item.cta.href}
                    event={item.event}
                    label={`Contact card: ${item.title}`}
                    external={item.cta.external}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
                  >
                    {item.cta.label}
                    <span aria-hidden="true">→</span>
                  </ActionLink>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="contact-form-heading"
        className="border-t border-black/[0.06] bg-white py-16 sm:py-20"
      >
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Enquiry form"
                title={<span id="contact-form-heading">Send Your Vehicle Details</span>}
                description="Fill in the form and we'll open WhatsApp with your enquiry ready to send — no waiting around for an email reply."
              />
              <div className="mt-8 space-y-4 text-sm text-muted">
                <p className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    Message us any time on WhatsApp — we&apos;ll pick it up as
                    soon as we&apos;re off the tools.
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    Prefer to talk? Call {site.phone.display} during working
                    hours.
                  </span>
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} y={26}>
            <ContactForm id="contact-page-form" />
          </Reveal>
        </div>
      </section>

      <Location />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        )}
      />
    </>
  );
}
