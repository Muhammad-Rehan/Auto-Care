"use client";

import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";

export default function StickyMobileCTA({
  message = "Hello Auto Care, I'd like to enquire about my vehicle.",
}: {
  message?: string;
}) {
  const href = generateWhatsAppLink(message);

  return (
    <div className="fixed inset-x-0 bottom-0 z-[50] border-t border-white/10 bg-ink/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md md:hidden">
      <div className="flex items-center gap-2.5">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("whatsapp_click", { label: "Sticky mobile bar" })}
          className="btn flex-1 bg-[#25D366] py-3.5 text-[0.95rem] text-white"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          WhatsApp
        </a>
        <a
          href={site.phone.href}
          onClick={() => track("phone_click", { label: "Sticky mobile bar" })}
          className="btn flex-1 border border-white/20 bg-white/[0.06] py-3.5 text-[0.95rem] text-white"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
          Call
        </a>
      </div>
    </div>
  );
}
