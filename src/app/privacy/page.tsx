import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | Auto Care",
  description:
    "How Auto Care handles the information you send us through our website enquiry form, phone calls and WhatsApp messages.",
  path: "/privacy",
});

const sections = [
  {
    heading: "What we collect",
    body: [
      "When you use the enquiry form on this website, we collect the details you choose to provide: your name, phone number, email address, vehicle make and model, registration, the service you're interested in and your message.",
    ],
  },
  {
    heading: "How we use it",
    body: [
      "Your details are used to respond to your enquiry and to discuss work on your vehicle. We don't sell your information, and we don't share it with third parties for marketing purposes.",
    ],
  },
  {
    heading: "WhatsApp",
    body: [
      "Submitting the enquiry form opens WhatsApp with your enquiry pre-filled so you can review it before sending. Until you press send inside WhatsApp, nothing has been transmitted to us — and you can edit or discard it.",
      "Once a message is sent through WhatsApp, it is handled by WhatsApp and subject to their own privacy terms as well as ours.",
    ],
  },
  {
    heading: "How long we keep it",
    body: [
      "We keep enquiry records for as long as is reasonably necessary to deal with your enquiry and any subsequent work on your vehicle, and to meet our record-keeping obligations as a business.",
    ],
  },
  {
    heading: "Your rights",
    body: [
      "You can ask us what information we hold about you, ask for it to be corrected, or ask for it to be deleted. Contact us using the details below and we'll deal with your request.",
    ],
  },
  {
    heading: "Contact",
    body: [
      `Auto Care, ${site.address.line1}, ${site.address.line2}, ${site.address.city} ${site.address.postalCode}, ${site.address.countryName}.`,
      `Phone: ${site.phone.display}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="shell max-w-3xl">
        <Breadcrumbs
          tone="light"
          items={[
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy" },
          ]}
        />
        <Reveal>
          <h1 className="font-display text-[2rem] font-semibold leading-tight tracking-tight sm:text-[2.5rem]">
            Privacy Policy
          </h1>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-5 text-base leading-relaxed text-muted">
            This policy explains what happens to the information you send Auto
            Care through this website.
          </p>
        </Reveal>

        <div className="mt-10 space-y-8">
          {sections.map((section) => (
            <Reveal key={section.heading}>
              <div>
                <h2 className="font-display text-xl font-semibold tracking-tight">
                  {section.heading}
                </h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 20)}
                    className="mt-3 text-sm leading-relaxed text-ink/80 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
