import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import ActionLink from "./ActionLink";
import Reveal from "./Reveal";

export default function FinalCTA({
  heading = "Need Help With Your Vehicle?",
  message = "Hello Auto Care, I'd like to enquire about my vehicle.",
  body = "From vehicle sales and servicing to MOT, bodywork and repairs, talk to Auto Care today.",
  label = "Final CTA",
}: {
  heading?: string;
  message?: string;
  body?: string;
  label?: string;
}) {
  const whatsappHref = generateWhatsAppLink(message);

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-ink text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(50% 60% at 85% 20%, rgba(229,57,53,0.22) 0%, transparent 65%)",
        }}
      />
      <div className="shell relative py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <div>
              <p className="eyebrow flex items-center gap-3 text-white/55">
                <span className="h-px w-8 bg-accent" aria-hidden="true" />
                Hackney · East London
              </p>
              <h2
                id="final-cta-heading"
                className="mt-4 font-display text-[2rem] font-semibold leading-[1.08] tracking-tight sm:text-[2.5rem] lg:text-[3rem]"
              >
                {heading}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                {body}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} y={24}>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <ActionLink
                href={whatsappHref}
                event="whatsapp_click"
                label={`${label} WhatsApp`}
                className="btn btn-accent w-full px-6 py-4 text-base sm:w-auto lg:w-full xl:w-auto"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                WhatsApp Auto Care
              </ActionLink>
              <ActionLink
                href={site.phone.href}
                event="phone_click"
                label={`${label} call`}
                external={false}
                className="btn btn-ghost-light w-full px-6 py-4 text-base sm:w-auto lg:w-full xl:w-auto"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call {site.phone.display}
              </ActionLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
