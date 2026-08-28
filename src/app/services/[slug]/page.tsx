import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MessageCircle, TriangleAlert } from "lucide-react";
import ContactSection from "@/components/ContactSection";
import FinalCTA from "@/components/FinalCTA";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { getServiceDetail, serviceDetails } from "@/lib/service-details";
import {
  breadcrumbSchema,
  buildMetadata,
  jsonLdScript,
  serviceSchema,
} from "@/lib/seo";
import { contextualWhatsAppLink } from "@/lib/whatsapp";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return serviceDetails.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceDetail(slug);
  if (!service) return { title: "Service not found | Auto Care" };

  return buildMetadata({
    title: `${service.name} in Hackney & East London | Auto Care`,
    description: `${service.summary} Available from Auto Care, ${"Harvest House, Leaside Rd, London E5 9LU"}. Call or WhatsApp the team in Hackney today.`,
    path: `/services/${service.slug}`,
    keywords: [service.name.toLowerCase(), "Hackney", "East London", "London E5"],
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceDetail(slug);
  if (!service) notFound();

  const related = serviceDetails.filter(
    (item) => item.slug !== service.slug,
  ).slice(0, 4);

  return (
    <>
      <PageHero
        eyebrow={service.name}
        title={service.title}
        description={service.intro[0]}
        service={service.related}
        ctaLabel={`WhatsApp About ${service.name}`}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ]}
      />

      <section
        aria-labelledby="detail-heading"
        className="bg-shell py-16 sm:py-20 lg:py-24"
      >
        <div className="shell grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="The detail"
                title={<span id="detail-heading">About This Service</span>}
              />
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                {service.intro.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-black/[0.07] bg-white p-6 shadow-soft sm:p-8">
              <p className="eyebrow text-muted">Talk to the team</p>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">
                Not sure if you need it?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Send us your registration and a description of what&apos;s
                happening. We&apos;ll tell you whether this is the right service
                or whether something else is going on.
              </p>
              <Link
                href={contextualWhatsAppLink(service.related)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent mt-6 w-full px-5 py-3.5 text-sm"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Auto Care
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="includes-heading"
        className="border-t border-black/[0.06] bg-white py-16 sm:py-20"
      >
        <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="What it covers"
                title={<span id="includes-heading">What&apos;s Included</span>}
                description="Every vehicle is different, but this is what a typical visit involves."
              />
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {service.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-black/[0.06] bg-shell px-4 py-3 text-sm text-ink/80"
                  >
                    <CheckCircle2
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
            <div>
              <SectionHeading
                eyebrow="Worth booking if"
                title="Signs to Look Out For"
                description="If any of these sound familiar, it's worth a conversation before it turns into a bigger job."
              />
              <ul className="mt-8 space-y-3">
                {service.watchFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 border-b border-black/[0.06] pb-3 text-sm text-ink/80 sm:text-base"
                  >
                    <TriangleAlert
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="related-services-heading"
        className="border-t border-black/[0.06] bg-shell py-16 sm:py-20"
      >
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Related"
              title={<span id="related-services-heading">Other Services</span>}
            />
          </Reveal>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.05}>
                <li className="h-full">
                  <Link
                    href={`/services/${item.slug}`}
                    className="group flex h-full items-center justify-between gap-4 rounded-xl border border-black/[0.07] bg-white px-5 py-4 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-black/20 hover:shadow-soft"
                  >
                    {item.name}
                    <ArrowRight
                      className="h-4 w-4 text-accent transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ContactSection
        title={`Enquire About ${service.name}`}
        description="Fill in the form and we'll open WhatsApp with your details ready to send."
        defaultService={service.related}
        service={service.related}
        id={`${service.slug}-form`}
      />

      <FinalCTA
        heading={`Need ${service.name} in Hackney?`}
        body="Message Auto Care with your vehicle registration and a short description of what's needed."
        message={`Hello Auto Care, I'd like to enquire about ${service.name.toLowerCase()}.`}
        label={service.name}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          serviceSchema({
            name: service.name,
            description: service.summary,
            path: `/services/${service.slug}`,
          }),
        )}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.name, path: `/services/${service.slug}` },
          ]),
        )}
      />
    </>
  );
}
