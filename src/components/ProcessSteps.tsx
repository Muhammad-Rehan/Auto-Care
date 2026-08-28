import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import ActionLink from "./ActionLink";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const steps = [
  {
    number: "01",
    title: "Get In Touch",
    body: "Tell us what your vehicle needs. A WhatsApp message with your registration and a short description is usually enough to start.",
  },
  {
    number: "02",
    title: "Discuss Your Vehicle",
    body: "We'll ask the right follow-up questions, understand your requirements and explain what needs checking before anything is agreed.",
  },
  {
    number: "03",
    title: "Get Back on the Road",
    body: "Auto Care carries out the work and keeps you updated, so you know where things stand at every stage.",
  },
];

export default function ProcessSteps() {
  const whatsappHref = generateWhatsAppLink(
    "Hello Auto Care, I'd like to enquire about my vehicle.",
  );

  return (
    <section
      aria-labelledby="process-heading"
      className="border-t border-black/[0.06] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title={<span id="process-heading">How It Works</span>}
            description="Three steps from first message to a vehicle that's ready to go."
          />
        </Reveal>

        <div className="relative mt-12 grid gap-8 lg:grid-cols-3 lg:gap-6">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-black/10 to-transparent lg:block"
          />
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.08}>
              <div className="relative">
                <div className="relative z-10 grid h-12 w-12 place-items-center rounded-xl bg-ink font-display text-base font-semibold text-white">
                  {step.number}
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                  {step.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.24}>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <ActionLink
              href={whatsappHref}
              event="whatsapp_click"
              label="Process WhatsApp"
              className="btn btn-accent w-full px-6 py-4 text-base sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              WhatsApp Auto Care
            </ActionLink>
            <ActionLink
              href={site.phone.href}
              event="phone_click"
              label="Process call"
              external={false}
              className="btn btn-outline w-full px-6 py-4 text-base sm:w-auto"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call {site.phone.display}
            </ActionLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
