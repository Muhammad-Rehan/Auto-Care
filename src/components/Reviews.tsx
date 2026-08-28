import Link from "next/link";
import { ExternalLink, MessageCircle, Star } from "lucide-react";
import { site } from "@/lib/site";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import ActionLink from "./ActionLink";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Reviews({ compact = false }: { compact?: boolean }) {
  const whatsappHref = generateWhatsAppLink(
    "Hello Auto Care, I'd like to enquire about my vehicle.",
  );

  return (
    <section
      aria-labelledby="reviews-heading"
      className={compact ? "bg-shell py-16 sm:py-20" : "bg-white py-16 sm:py-20 lg:py-24"}
    >
      <div className="shell">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="Google reviews"
                title={<span id="reviews-heading">What Local Drivers Say</span>}
                description="Auto Care holds a 4.9-star Google rating from 59 reviews. Individual review text is published on our Google Business Profile, where you can read every review in full."
              />
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ActionLink
                  href={site.googleReviewsUrl}
                  event="google_reviews_click"
                  label="Reviews section"
                  className="btn btn-ink w-full px-6 py-4 text-base sm:w-auto"
                >
                  View Google Reviews
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </ActionLink>
                <ActionLink
                  href={whatsappHref}
                  event="whatsapp_click"
                  label="Reviews WhatsApp"
                  className="btn btn-accent w-full px-6 py-4 text-base sm:w-auto"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  WhatsApp Auto Care
                </ActionLink>
              </div>
              <p className="mt-5 text-sm text-muted">
                Prefer to read more first?{" "}
                <Link
                  href="/reviews"
                  className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4"
                >
                  See our reviews page
                </Link>
                .
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12} y={26}>
            <div className="relative overflow-hidden rounded-2xl bg-ink p-8 text-white shadow-lift sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/20 blur-3xl"
              />
              <p className="eyebrow text-white/50">Google rating</p>
              <p className="relative mt-5 flex items-baseline gap-3">
                <span className="font-display text-6xl font-semibold leading-none tracking-tight sm:text-7xl">
                  {site.rating.value}
                </span>
                <span className="font-display text-lg text-white/50">
                  / {site.rating.max}
                </span>
              </p>
              <div className="mt-5 flex items-center gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-6 w-6 fill-current" />
                ))}
                <span className="sr-only">
                  Rated {site.rating.value} out of {site.rating.max}
                </span>
              </div>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
                <span className="font-semibold text-white">
                  {site.rating.count} Google reviews
                </span>{" "}
                from drivers across Hackney, Clapton and East London.
              </p>
              <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-white/45">
                    Rating
                  </dt>
                  <dd className="mt-1 font-display text-lg font-semibold">
                    {site.rating.value} ★
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-white/45">
                    Reviews
                  </dt>
                  <dd className="mt-1 font-display text-lg font-semibold">
                    {site.rating.count}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-white/45">
                    Location
                  </dt>
                  <dd className="mt-1 font-display text-lg font-semibold">E5</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
