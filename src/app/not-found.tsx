import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { coreServices, site } from "@/lib/site";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import ActionLink from "@/components/ActionLink";

export default function NotFound() {
  const href = generateWhatsAppLink(
    "Hello Auto Care, I'd like to enquire about my vehicle.",
  );

  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(45% 45% at 75% 10%, rgba(229,57,53,0.2) 0%, transparent 65%)",
        }}
      />
      <div className="shell relative py-20 sm:py-24 lg:py-28">
        <p className="eyebrow flex items-center gap-3 text-white/55">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          404
        </p>
        <h1 className="mt-5 max-w-2xl font-display text-[2.1rem] font-semibold leading-[1.08] tracking-tight sm:text-[2.8rem]">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
          The page you were looking for isn&apos;t here. Try one of our main
          services, or message Auto Care and we&apos;ll point you in the right
          direction.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ActionLink
            href={href}
            event="whatsapp_click"
            label="404 WhatsApp"
            className="btn btn-accent w-full px-6 py-4 text-base sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            WhatsApp Auto Care
          </ActionLink>
          <ActionLink
            href={site.phone.href}
            event="phone_click"
            label="404 call"
            external={false}
            className="btn btn-ghost-light w-full px-6 py-4 text-base sm:w-auto"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call {site.phone.display}
          </ActionLink>
        </div>

        <ul className="mt-12 grid max-w-3xl gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { href: "/", label: "Home" },
            ...coreServices.map((service) => ({
              href: service.slug,
              label: service.title,
            })),
            { href: "/contact", label: "Contact" },
          ].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-white/80 transition-colors hover:border-accent/40 hover:text-white"
              >
                {item.label}
                <ArrowRight
                  className="h-4 w-4 text-accent transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
