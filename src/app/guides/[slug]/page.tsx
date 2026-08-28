import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MessageCircle } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import FinalCTA from "@/components/FinalCTA";
import Reveal from "@/components/Reveal";
import ActionLink from "@/components/ActionLink";
import { getGuide, guides } from "@/lib/guides";
import {
  articleSchema,
  breadcrumbSchema,
  buildMetadata,
  jsonLdScript,
} from "@/lib/seo";
import { contextualWhatsAppLink, serviceMessages } from "@/lib/whatsapp";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Guide not found | Auto Care" };

  return buildMetadata({
    title: `${guide.title} | Auto Care Hackney`,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    type: "article",
    keywords: [guide.category, "car maintenance", "Hackney", "East London"],
  });
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const related = guides.filter((item) => item.slug !== guide.slug).slice(0, 3);

  return (
    <>
      <section className="border-b border-black/[0.06] bg-white pt-10 pb-12 sm:pt-12">
        <div className="shell max-w-3xl">
          <Breadcrumbs
            tone="light"
            items={[
              { name: "Home", path: "/" },
              { name: "Guides", path: "/guides" },
              { name: guide.title, path: `/guides/${guide.slug}` },
            ]}
          />
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-muted">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              {guide.category} · {guide.readingTime}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-4 font-display text-[2rem] font-semibold leading-[1.1] tracking-tight sm:text-[2.5rem]">
              {guide.title}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              {guide.intro}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-shell py-14 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_320px] lg:gap-14">
          <article className="max-w-3xl">
            {guide.sections.map((section, index) => (
              <Reveal key={section.heading} delay={index * 0.03}>
                <div className="mb-10">
                  <h2 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                    {section.heading}
                  </h2>
                  {section.body.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 24)}
                      className="mt-4 text-sm leading-relaxed text-ink/80 sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.list ? (
                    <ul className="mt-5 space-y-2.5">
                      {section.list.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 rounded-xl border border-black/[0.06] bg-white px-4 py-3 text-sm text-ink/80"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </article>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <div className="rounded-2xl border border-black/[0.07] bg-white p-6 shadow-soft">
                <h2 className="font-display text-lg font-semibold tracking-tight">
                  Need help with your vehicle?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  If this article sounds like your car, message Auto Care with
                  your registration and a short description of the problem.
                </p>
                <ActionLink
                  href={contextualWhatsAppLink(guide.relatedService)}
                  event="whatsapp_click"
                  label={`Guide: ${guide.slug}`}
                  className="btn btn-accent mt-5 w-full px-4 py-3.5 text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Auto Care
                </ActionLink>
                <p className="mt-4 text-xs leading-relaxed text-muted">
                  Message: “{serviceMessages[guide.relatedService]}”
                </p>
                {guide.relatedSlug ? (
                  <Link
                    href={guide.relatedSlug}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
                  >
                    Related service
                    <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
                  </Link>
                ) : null}
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="mt-5 rounded-2xl border border-black/[0.07] bg-white p-6">
                <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-muted">
                  More guides
                </h2>
                <ul className="mt-4 space-y-3">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/guides/${item.slug}`}
                        className="text-sm font-medium text-ink/80 transition-colors hover:text-accent"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      <FinalCTA
        heading="Want Someone to Take a Look?"
        body="Message Auto Care with your vehicle details and we'll let you know what needs checking."
        message={serviceMessages[guide.relatedService]}
        label={`Guide ${guide.slug}`}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          articleSchema({
            title: guide.title,
            description: guide.description,
            path: `/guides/${guide.slug}`,
            dateModified: guide.dateModified,
          }),
        )}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: guide.title, path: `/guides/${guide.slug}` },
          ]),
        )}
      />
    </>
  );
}
