import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { serviceDetails } from "@/lib/service-details";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type ServicesGridProps = {
  items?: typeof serviceDetails;
  heading?: string;
  description?: string;
  eyebrow?: string;
};

export default function ServicesGrid({
  items = serviceDetails,
  heading = "Automotive Services, Covered Properly",
  description = "From routine servicing to the jobs that need a diagnostic tool and a bit of patience. Every visit starts with understanding what the vehicle is actually doing.",
  eyebrow = "In detail",
}: ServicesGridProps) {
  return (
    <section
      aria-labelledby="services-grid-heading"
      className="border-t border-black/[0.06] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow={eyebrow}
            title={<span id="services-grid-heading">{heading}</span>}
            description={description}
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 4) * 0.06} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-black/[0.07] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-black/15 hover:shadow-soft">
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-semibold tracking-tight">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {service.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors group-hover:text-accent">
                    Learn more
                    <ArrowRight
                      className="h-4 w-4 text-accent transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
                <Link
                  href={`/services/${service.slug}`}
                  className="absolute inset-0"
                  aria-label={`Learn more about ${service.name}`}
                >
                  <span className="sr-only">{service.name}</span>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
