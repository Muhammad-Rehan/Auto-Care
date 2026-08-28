import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CoreService } from "@/lib/site";

export default function CoreServiceCard({
  service,
}: {
  service: CoreService;
}) {
  const Icon = service.icon;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-black/[0.07] bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-black/15 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-soft">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink-soft to-ink-soft"
        />
        <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-xl bg-accent text-white shadow-[0_10px_24px_-12px_rgba(229,57,53,0.9)] transition-transform duration-300 group-hover:scale-105">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="absolute bottom-4 left-4 right-4 font-display text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/80">
          {service.tagline}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-xl font-semibold tracking-tight">
          {service.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">
          {service.blurb}
        </p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors group-hover:text-accent">
          {service.cta}
          <ArrowRight
            className="h-4 w-4 text-accent transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>

      <Link
        href={service.slug}
        className="absolute inset-0"
        aria-label={`${service.cta} — ${service.title}`}
      >
        <span className="sr-only">{service.title}</span>
      </Link>
    </article>
  );
}
