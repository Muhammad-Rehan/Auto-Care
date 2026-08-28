import { BadgeCheck, MapPin, MessageCircle, Star } from "lucide-react";
import { site } from "@/lib/site";
import Reveal from "./Reveal";

const stats = [
  {
    icon: Star,
    value: `${site.rating.value} ★`,
    label: "Google rating",
    detail: `Based on ${site.rating.count} reviews`,
    accent: true,
  },
  {
    icon: BadgeCheck,
    value: `${site.rating.count}`,
    label: "Google reviews",
    detail: "From local drivers",
    accent: false,
  },
  {
    icon: MapPin,
    value: "E5 9LU",
    label: "Leaside Rd, Hackney",
    detail: "Serving East London",
    accent: false,
  },
  {
    icon: MessageCircle,
    value: "WhatsApp",
    label: "Direct line to the team",
    detail: site.phone.display,
    accent: false,
  },
];

export default function TrustBar() {
  return (
    <section
      aria-label="Auto Care trust signals"
      className="border-b border-black/[0.06] bg-white"
    >
      <div className="shell grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4 lg:py-12">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.06}>
            <div className="flex items-start gap-3">
              <span
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${
                  stat.accent
                    ? "bg-accent/10 text-accent"
                    : "bg-ink/[0.04] text-ink"
                }`}
              >
                <stat.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-2xl font-semibold leading-none tracking-tight">
                  {stat.value}
                </span>
                <span className="mt-1.5 block text-sm font-medium text-ink/80">
                  {stat.label}
                </span>
                <span className="block text-xs text-muted">{stat.detail}</span>
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
