import { Star } from "lucide-react";
import { coreServices, site } from "@/lib/site";
import Reveal from "./Reveal";

export default function VisualSection() {
  return (
    <section
      aria-labelledby="visual-heading"
      className="relative isolate overflow-hidden bg-ink text-white"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-ink via-ink/95 to-ink-soft"
      />
      <div className="shell relative py-16 sm:py-20 lg:py-24">
        <div className="max-w-2xl">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-white/55">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              Sales · Servicing · MOT · Bodywork · Repairs
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              id="visual-heading"
              className="mt-4 font-display text-[1.85rem] font-semibold leading-[1.12] tracking-tight sm:text-[2.3rem] lg:text-[2.6rem]"
            >
              One Local Team for Whatever Your Vehicle Needs Next
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
              Drivers usually come to Auto Care for one thing and stay for
              everything else. A service turns up an advisory, an MOT leads to a
              repair, a scrape in a car park becomes a bodywork job — and it&apos;s
              all handled by the same team at {site.address.line1} on Leaside
              Road.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
              {coreServices.map((service) => (
                <li
                  key={service.key}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white/80"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {service.title}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/60">
              <span className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-current text-accent" aria-hidden="true" />
                <span className="font-semibold text-white">
                  {site.rating.value}
                </span>{" "}
                Google rating
              </span>
              <span>{site.rating.count} reviews</span>
              <span>{site.address.postalCode}, Hackney</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
