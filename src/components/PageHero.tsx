import type { ReactNode } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { site, type ServiceKey } from "@/lib/site";
import { contextualWhatsAppLink } from "@/lib/whatsapp";
import ActionLink from "./ActionLink";
import Breadcrumbs from "./Breadcrumbs";
import Reveal from "./Reveal";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  service?: ServiceKey;
  ctaLabel?: string;
  breadcrumbs?: { name: string; path: string }[];
};

export default function PageHero({
  eyebrow,
  title,
  description,
  service,
  ctaLabel = "WhatsApp Auto Care",
  breadcrumbs,
}: PageHeroProps) {
  const whatsappHref = service
    ? contextualWhatsAppLink(service)
    : `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(
        "Hello Auto Care, I'd like to enquire about my vehicle.",
      )}`;

  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(55% 60% at 80% 0%, rgba(229,57,53,0.2) 0%, transparent 65%)",
        }}
      />
      <div className="shell relative grid items-center gap-10 py-12 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-16">
        <div>
          {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}
          <Reveal immediate>
            <p className="eyebrow flex items-center gap-3 text-white/55">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              {eyebrow}
            </p>
          </Reveal>
          <Reveal immediate delay={0.05}>
            <h1 className="mt-4 font-display text-[2.1rem] font-semibold leading-[1.08] tracking-tight sm:text-[2.6rem] lg:text-[3.1rem]">
              {title}
            </h1>
          </Reveal>
          <Reveal immediate delay={0.1}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              {description}
            </p>
          </Reveal>
          <Reveal immediate delay={0.15}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ActionLink
                href={whatsappHref}
                event="whatsapp_click"
                label={`${eyebrow} hero WhatsApp`}
                className="btn btn-accent w-full px-6 py-4 text-base sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {ctaLabel}
              </ActionLink>
              <ActionLink
                href={site.phone.href}
                event="phone_click"
                label={`${eyebrow} hero call`}
                external={false}
                className="btn btn-ghost-light w-full px-6 py-4 text-base sm:w-auto"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call {site.phone.display}
              </ActionLink>
            </div>
          </Reveal>
          <Reveal immediate delay={0.2}>
            <p className="mt-6 text-sm text-white/55">
              <span className="font-semibold text-white">
                {site.rating.value} ★
              </span>{" "}
              Google rating · {site.rating.count} reviews · {site.address.short}
            </p>
          </Reveal>
        </div>

        <Reveal immediate delay={0.12} y={26} className="lg:justify-self-end">
          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-white/10 bg-ink-soft shadow-lift">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink-soft to-ink-soft"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
