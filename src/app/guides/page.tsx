import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import FinalCTA from "@/components/FinalCTA";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { guides } from "@/lib/guides";
import { breadcrumbSchema, buildMetadata, jsonLdScript } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Car Maintenance Guides | Auto Care Hackney",
  description:
    "Practical car maintenance guides from Auto Care in Hackney — servicing intervals, MOT preparation, warning lights, brake wear and what to do after minor body damage.",
  path: "/guides",
  keywords: [
    "car maintenance guides",
    "MOT preparation tips",
    "car servicing guide UK",
  ],
});

export default function GuidesPage() {
  return (
    <>
      <section className="border-b border-black/[0.06] bg-white pt-10 pb-14 sm:pt-12 sm:pb-16">
        <div className="shell">
          <Breadcrumbs
            tone="light"
            items={[
              { name: "Home", path: "/" },
              { name: "Guides", path: "/guides" },
            ]}
          />
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-muted">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              Guides
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-4 font-display text-[2.1rem] font-semibold leading-[1.08] tracking-tight sm:text-[2.6rem]">
              Car Maintenance Guides
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Straightforward answers to the questions drivers in Hackney and
              East London ask us most. No jargon — just what the symptom means
              and what to do next.
            </p>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="guides-heading"
        className="bg-shell py-16 sm:py-20"
      >
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Latest articles"
              title={<span id="guides-heading">All Guides</span>}
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((guide, index) => (
              <Reveal key={guide.slug} delay={(index % 3) * 0.06} className="h-full">
                <article className="group h-full">
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="flex h-full flex-col rounded-2xl border border-black/[0.07] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-black/20 hover:shadow-soft"
                  >
                    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-accent/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      {guide.category}
                    </span>
                    <h2 className="mt-5 font-display text-xl font-semibold leading-snug tracking-tight">
                      {guide.title}
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                      {guide.description}
                    </p>
                    <span className="mt-6 flex items-center justify-between border-t border-black/[0.06] pt-4 text-xs text-muted">
                      {guide.readingTime}
                      <ArrowRight
                        className="h-4 w-4 text-accent transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA
        heading="Still Not Sure What Your Car Needs?"
        body="Send Auto Care your registration and a description of the problem — we'll point you in the right direction."
        label="Guides"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
          ]),
        )}
      />
    </>
  );
}
