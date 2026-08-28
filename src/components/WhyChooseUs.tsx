import {
  LayoutGrid,
  MapPin,
  MessageCircle,
  Navigation,
  Star,
  type LucideIcon,
} from "lucide-react";
import { site } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type Reason = {
  icon: LucideIcon;
  title: string;
  body: string;
};

const reasons: Reason[] = [
  {
    icon: MapPin,
    title: "Local East London Business",
    body: `Conveniently located at ${site.address.line1} on Leaside Road, London ${site.address.postalCode}.`,
  },
  {
    icon: LayoutGrid,
    title: "Complete Automotive Services",
    body: "Sales, servicing, MOT, bodywork and repairs handled by one team.",
  },
  {
    icon: Star,
    title: "Strong Customer Reputation",
    body: `A ${site.rating.value}-star Google rating from ${site.rating.count} customer reviews.`,
  },
  {
    icon: MessageCircle,
    title: "Easy Communication",
    body: "Contact Auto Care directly by phone or WhatsApp — no call centres, no forms that go nowhere.",
  },
  {
    icon: Navigation,
    title: "Local & Accessible",
    body: "Serving drivers around Hackney, Clapton and the wider East London area.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-heading"
      className="relative overflow-hidden bg-ink text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(45% 40% at 12% 0%, rgba(229,57,53,0.18) 0%, transparent 65%)",
        }}
      />
      <div className="shell relative py-16 sm:py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionHeading
                tone="dark"
                eyebrow="Why Auto Care"
                title={<span id="why-heading">Why Choose Auto Care?</span>}
                description="A local automotive business built around being easy to deal with: tell us what your vehicle needs, and we'll tell you what it actually needs — clearly."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <span className="font-display text-3xl font-semibold text-accent">
                  {site.rating.value}
                </span>
                <span className="text-sm text-white/70">
                  Google rating from {site.rating.count} reviews in Hackney and
                  East London
                </span>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((reason, index) => (
              <Reveal
                key={reason.title}
                delay={index * 0.06}
                className={index === 0 ? "sm:col-span-2" : ""}
              >
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-accent/40 hover:bg-white/[0.05]">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent">
                    <reason.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-white">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    {reason.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
