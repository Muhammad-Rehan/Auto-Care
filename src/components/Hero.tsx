import Link from "next/link";
import { ArrowRight, MessageCircle, Phone, Star } from "lucide-react";
import { coreServices, site } from "@/lib/site";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import ActionLink from "./ActionLink";
import Reveal from "./Reveal";

const heroWhatsApp = generateWhatsAppLink(
  "Hello Auto Care, I'd like to enquire about my vehicle.",
);

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(60% 55% at 78% 12%, rgba(229,57,53,0.22) 0%, transparent 60%), linear-gradient(to bottom, rgba(255,255,255,0.05) 0%, transparent 40%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(70% 60% at 50% 0%, #000 0%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(70% 60% at 50% 0%, #000 0%, transparent 75%)",
        }}
      />

      <div className="shell relative grid items-center gap-12 py-14 sm:py-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:py-24">
        <div>
          <Reveal immediate>
            <p className="eyebrow flex items-center gap-3 text-white/60">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              Hackney · Clapton · East London
            </p>
          </Reveal>

          <Reveal immediate delay={0.06}>
            <h1 className="mt-5 font-display text-[2.05rem] font-semibold leading-[1.06] tracking-tight text-white sm:text-[2.6rem] lg:text-[3.4rem] xl:text-[3.75rem]">
              Sales, Servicing, MOT, Bodywork &amp; Repairs in East London
            </h1>
          </Reveal>

          <Reveal immediate delay={0.12}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              Professional automotive services in Hackney, helping drivers keep
              their vehicles reliable, road-ready and looking their best.
            </p>
          </Reveal>

          <Reveal immediate delay={0.18}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ActionLink
                href={heroWhatsApp}
                event="whatsapp_click"
                label="Hero WhatsApp"
                className="btn btn-accent w-full px-6 py-4 text-base sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                WhatsApp Auto Care
              </ActionLink>
              <ActionLink
                href={site.phone.href}
                event="phone_click"
                label="Hero call"
                external={false}
                className="btn btn-ghost-light w-full px-6 py-4 text-base sm:w-auto"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call {site.phone.display}
              </ActionLink>
            </div>
          </Reveal>

          <Reveal immediate delay={0.24}>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
              <div className="flex items-center gap-2">
                <span
                  className="flex items-center gap-0.5 text-accent"
                  aria-hidden="true"
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </span>
                <span className="font-semibold text-white">
                  {site.rating.value} Google Rating
                </span>
                <span className="sr-only">
                  Rated {site.rating.value} out of {site.rating.max} on Google
                </span>
              </div>
              <span className="h-4 w-px bg-white/15" aria-hidden="true" />
              <span className="text-white/70">
                <span className="font-semibold text-white">
                  {site.rating.count}
                </span>{" "}
                Google Reviews
              </span>
              <span className="h-4 w-px bg-white/15" aria-hidden="true" />
              <span className="text-white/70">Hackney • East London</span>
            </div>
          </Reveal>

          <Reveal immediate delay={0.3}>
            <ul className="mt-8 flex flex-wrap gap-2">
              {coreServices.map((service) => (
                <li key={service.key}>
                  <Link
                    href={service.slug}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white/75 transition-colors hover:border-accent/60 hover:bg-accent/10 hover:text-white"
                  >
                    {service.title}
                    <ArrowRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal immediate delay={0.16} y={28} className="lg:justify-self-end">
          <div className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-ink-soft shadow-lift sm:aspect-[16/11] lg:aspect-[4/3]">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink-soft to-ink-soft"
              />
            </div>

            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-xl border border-white/10 bg-ink-soft/95 px-4 py-3 shadow-lift backdrop-blur sm:left-6">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-accent/15 text-accent">
                <Star className="h-5 w-5 fill-current" aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-lg font-semibold text-white">
                  {site.rating.value} ★ Google
                </span>
                <span className="block text-xs text-white/60">
                  {site.rating.count} verified reviews
                </span>
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
