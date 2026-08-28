"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, MessageCircle, Phone } from "lucide-react";
import { navLinks, site } from "@/lib/site";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappHref = generateWhatsAppLink(
    "Hello Auto Care, I'd like to enquire about my vehicle.",
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] border-b transition-all duration-300 ${
          scrolled
            ? "border-white/10 bg-ink/95 py-2 backdrop-blur-md"
            : "border-transparent bg-ink py-3.5"
        }`}
      >
        <div className="shell flex items-center justify-between gap-4">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label="Auto Care — home"
            onClick={() => track("nav_click", { label: "Logo" })}
          >
            <Image
              src="/icon.png"
              alt=""
              width={40}
              height={40}
              priority
              className="h-10 w-10 shrink-0 rounded-xl object-contain shadow-[0_10px_24px_-12px_rgba(229,57,53,0.9)] transition-transform duration-300 group-hover:scale-105"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.05rem] font-semibold tracking-tight text-white">
                AUTO CARE
              </span>
              <span className="mt-1 hidden text-[0.6rem] font-medium uppercase tracking-[0.22em] text-white/50 sm:block">
                Hackney · East London
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 xl:flex"
          >
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => track("nav_click", { label: link.label })}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "text-white"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  {link.label}
                  {active ? (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phone.href}
              onClick={() => track("phone_click", { label: "Header call" })}
              className="btn btn-ghost-light hidden !px-4 !py-2.5 text-sm lg:inline-flex"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Now
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                track("whatsapp_click", { label: "Header WhatsApp" })
              }
              className="btn btn-accent !px-4 !py-2.5 text-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 text-white transition-colors hover:bg-white/10 xl:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {scrolled && !reduceMotion ? (
            <motion.div
              key="header-progress"
              className="absolute inset-x-0 bottom-0 h-px bg-white/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          ) : null}
        </AnimatePresence>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
