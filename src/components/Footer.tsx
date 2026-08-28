import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { coreServices, site } from "@/lib/site";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import ActionLink from "./ActionLink";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/reviews", label: "Reviews" },
  { href: "/guides", label: "Guides" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const whatsappHref = generateWhatsAppLink(
    "Hello Auto Care, I'd like to enquire about my vehicle.",
  );

  return (
    <footer className="bg-ink-soft text-white">
      <div className="shell py-14 pb-28 sm:py-16 md:pb-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/icon.png"
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 rounded-xl object-contain"
              />
              <span className="font-display text-lg font-semibold tracking-tight">
                AUTO CARE
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              Sales, services, MOT, bodywork and repairs in East London. A local
              automotive business in Hackney you can call or message directly.
            </p>
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <span className="font-display text-2xl font-semibold text-accent">
                {site.rating.value}
              </span>
              <span className="text-xs leading-tight text-white/60">
                Google rating
                <br />
                {site.rating.count} reviews
              </span>
            </div>
          </div>

          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white/45">
              Services
            </h2>
            <ul className="mt-5 space-y-3">
              {coreServices.map((service) => (
                <li key={service.key}>
                  <Link
                    href={service.slug}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white/45">
              Quick Links
            </h2>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white/45">
              Contact
            </h2>
            <address className="mt-5 space-y-3 not-italic text-sm text-white/70">
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                  <br />
                  {site.address.city} {site.address.postalCode}
                  <br />
                  {site.address.countryName}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <ActionLink
                  href={site.phone.href}
                  event="phone_click"
                  label="Footer phone"
                  external={false}
                  className="transition-colors hover:text-white"
                >
                  {site.phone.display}
                </ActionLink>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>Message us on WhatsApp</span>
              </p>
            </address>
            <ActionLink
              href={whatsappHref}
              event="whatsapp_click"
              label="Footer WhatsApp"
              className="btn btn-accent mt-5 w-full px-4 py-3 text-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat with Auto Care
            </ActionLink>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Auto Care. All rights reserved.</p>
          <nav aria-label="Legal" className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
