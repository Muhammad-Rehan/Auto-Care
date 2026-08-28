"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";

export default function WhatsAppButton({
  message = "Hello Auto Care, I'd like to enquire about my vehicle.",
}: {
  message?: string;
}) {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();
  const href = generateWhatsAppLink(message);

  return (
    <div className="fixed bottom-24 right-4 z-[55] flex items-end gap-3 md:bottom-7 md:right-6">
      <AnimatePresence>
        {visible ? (
          <motion.span
            key="tooltip"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 8 }}
            transition={{ duration: 0.22 }}
            className="mb-2 hidden rounded-lg bg-ink px-3 py-2 text-xs font-semibold text-white shadow-lift sm:block"
          >
            Chat with Auto Care
          </motion.span>
        ) : null}
      </AnimatePresence>

      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Auto Care on WhatsApp"
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        onFocus={() => setVisible(true)}
        onBlur={() => setVisible(false)}
        onClick={() => track("whatsapp_click", { label: "Floating button" })}
        initial={reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.35, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_16px_35px_-14px_rgba(37,211,102,0.85)] ring-1 ring-white/20"
      >
        <MessageCircle className="h-7 w-7" aria-hidden="true" />
      </motion.a>
    </div>
  );
}
