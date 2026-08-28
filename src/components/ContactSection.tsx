import { MessageCircle, Phone, Star } from "lucide-react";
import { site, type ServiceKey } from "@/lib/site";
import { contextualWhatsAppLink } from "@/lib/whatsapp";
import ActionLink from "./ActionLink";
import ContactForm from "./ContactForm";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function ContactSection({
  title = "Send Us Your Vehicle Details",
  description = "Fill in the form and we'll open WhatsApp with your enquiry ready to send. If you'd rather talk it through, call the team directly.",
  defaultService = "",
  service,
  id = "enquiry-form",
}: {
  title?: string;
  description?: string;
  defaultService?: ServiceKey | "";
  service?: ServiceKey;
  id?: string;
}) {
  const whatsappHref = service
    ? contextualWhatsAppLink(service)
    : contextualWhatsAppLink("repairs");

  return (
    <section
      aria-labelledby="contact-section-heading"
      className="relative overflow-hidden bg-ink text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(45% 45% at 10% 10%, rgba(229,57,53,0.18) 0%, transparent 65%)",
        }}
      />
      <div className="shell relative grid gap-12 py-16 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:py-24">
        <div>
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="Get in touch"
              title={<span id="contact-section-heading">{title}</span>}
              description={description}
            />
          </Reveal>

          <Reveal delay={0.08}>
            <dl className="mt-9 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-white/45">WhatsApp</dt>
                  <dd className="mt-0.5 font-medium text-white">
                    {site.whatsapp.display}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-white/45">Phone</dt>
                  <dd className="mt-0.5 font-medium text-white">
                    {site.phone.display}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent">
                  <Star className="h-5 w-5 fill-current" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-white/45">Google rating</dt>
                  <dd className="mt-0.5 font-medium text-white">
                    {site.rating.value} ★ from {site.rating.count} reviews
                  </dd>
                </div>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ActionLink
                href={whatsappHref}
                event="whatsapp_click"
                label="Contact section WhatsApp"
                className="btn btn-accent w-full px-5 py-3.5 text-sm sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Auto Care
              </ActionLink>
              <ActionLink
                href={site.phone.href}
                event="phone_click"
                label="Contact section call"
                external={false}
                className="btn btn-ghost-light w-full px-5 py-3.5 text-sm sm:w-auto"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {site.phone.display}
              </ActionLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} y={26}>
          <ContactForm defaultService={defaultService} id={id} />
        </Reveal>
      </div>
    </section>
  );
}
