import type { Metadata } from "next";
import { ExternalLink, MessageCircle, Star } from "lucide-react";
import FinalCTA from "@/components/FinalCTA";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ActionLink from "@/components/ActionLink";
import { site } from "@/lib/site";
import { breadcrumbSchema, buildMetadata, jsonLdScript } from "@/lib/seo";
import { contextualWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = buildMetadata({
  title: "Auto Care Reviews | 4.9★ Google Rating",
  description:
    "Auto Care holds a 4.9-star Google rating from 59 reviews. Read what drivers in Hackney, Clapton and East London say about our sales, servicing, MOT, bodywork and repairs.",
  path: "/reviews",
  keywords: [
    "Auto Care reviews",
    "garage reviews Hackney",
    "mechanic reviews East London",
  ],
});

const principles = [
  {
    title: "Straight answers",
    body: "We tell you what we found and what it means, in language that doesn't require a mechanic to interpret.",
  },
  {
    title: "No pressure",
    body: "If something can safely wait, we'll say so. You decide what gets done and when.",
  },
  {
    title: "Local accountability",
    body: "We work with the same drivers, on the same streets, week after week. Reputation matters.",
  },
];

export default function ReviewsPage() {
  const whatsappHref = contextualWhatsAppLink("services");

  return (
    <>
      <PageHero
        eyebrow="Customer reputation"
        title="What Drivers Say About Auto Care"
        description={`Auto Care holds a ${site.rating.value}-star Google rating from ${site.rating.count} reviews. Individual review text is published on our Google Business Profile.`}
        ctaLabel="WhatsApp Auto Care"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Reviews", path: "/reviews" },
        ]}
      />

      <section
        aria-labelledby="rating-heading"
        className="bg-shell py-16 sm:py-20 lg:py-24"
      >
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl bg-ink p-8 text-white shadow-lift sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/20 blur-3xl"
              />
              <h2 id="rating-heading" className="sr-only">
                Google rating
              </h2>
              <p className="eyebrow text-white/50">Google rating</p>
              <p className="mt-5 flex items-end gap-4">
                <span className="font-display text-7xl font-semibold leading-none tracking-tight sm:text-8xl">
                  {site.rating.value}
                </span>
                <span className="pb-2 font-display text-xl text-white/50">
                  / {site.rating.max}
                </span>
              </p>
              <div className="mt-6 flex items-center gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-7 w-7 fill-current" />
                ))}
                <span className="sr-only">
                  Rated {site.rating.value} out of {site.rating.max}
                </span>
              </div>
              <p className="mt-6 text-lg font-semibold text-white">
                {site.rating.count} Google Reviews
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/60">
                From drivers across Hackney, Clapton, Homerton, Stoke Newington
                and the surrounding parts of East London.
              </p>
              <ActionLink
                href={site.googleReviewsUrl}
                event="google_reviews_click"
                label="Reviews page"
                className="btn btn-accent mt-8 w-full px-6 py-4 text-base sm:w-auto"
              >
                View Google Reviews
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </ActionLink>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div>
              <SectionHeading
                eyebrow="Why reviews matter"
                title="Earned on Leaside Road, Not Bought In"
                description="We don't publish review text on this page — every review stays where it was written, on our Google Business Profile, so you can read them in full and judge for yourself."
              />
              <ul className="mt-8 space-y-4">
                {principles.map((principle) => (
                  <li
                    key={principle.title}
                    className="rounded-2xl border border-black/[0.07] bg-white p-6"
                  >
                    <h3 className="font-display text-lg font-semibold tracking-tight">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {principle.body}
                    </p>
                  </li>
                ))}
              </ul>
              <ActionLink
                href={whatsappHref}
                event="whatsapp_click"
                label="Reviews page WhatsApp"
                className="btn btn-ink mt-8 w-full px-6 py-4 text-base sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                WhatsApp Auto Care
              </ActionLink>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCTA
        heading="Ready to See What the Fuss Is About?"
        body="Message Auto Care with your vehicle details and we'll let you know how we can help."
        label="Reviews"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Reviews", path: "/reviews" },
          ]),
        )}
      />
    </>
  );
}
