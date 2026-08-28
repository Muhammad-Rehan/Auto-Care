"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MapPin, MessageCircle, Phone, X } from "lucide-react";
import { navLinks, site } from "@/lib/site";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const whatsappHref = generateWhatsAppLink(
    "Hello Auto Care, I'd like to enquire about my vehicle.",
  );

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="mobile-menu"
          className="fixed inset-0 z-[70] flex flex-col bg-ink text-white xl:hidden"
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -18 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <Link
              href="/"
              className="flex items-center gap-3"
              onClick={() => track("nav_click", { label: "Mobile logo" })}
            >
              <Image
                src="/icon.png"
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 rounded-lg object-contain"
              />
              <span className="font-display text-lg font-semibold tracking-tight">
                AUTO CARE
              </span>
            </Link>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 text-white/80 transition-colors hover:bg-white/10"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="flex flex-col">
              {navLinks.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => track("nav_click", { label: link.label })}
                      className={`flex items-center justify-between border-b border-white/5 py-4 font-display text-xl font-medium transition-colors ${
                        active ? "text-accent" : "text-white/85"
                      }`}
                      aria-current={active ? "page" : undefined}
                    >
                      {link.label}
                      {active ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-7 grid gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  track("whatsapp_click", { label: "Mobile menu WhatsApp" })
                }
                className="btn btn-accent w-full text-base"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                WhatsApp Auto Care
              </a>
              <a
                href={site.phone.href}
                onClick={() => track("phone_click", { label: "Mobile menu call" })}
                className="btn btn-ghost-light w-full text-base"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call {site.phone.display}
              </a>
            </div>

            <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/60">
              <p className="flex items-start gap-2">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>
                  {site.address.line1}, {site.address.line2}
                  <br />
                  {site.address.city} {site.address.postalCode}
                </span>
              </p>
            </div>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
