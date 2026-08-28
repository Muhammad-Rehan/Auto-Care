import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import ActionLink from "./ActionLink";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Location() {
  return (
    <section
      aria-labelledby="location-heading"
      className="border-t border-black/[0.06] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Find us"
            title={<span id="location-heading">Where to Find Auto Care</span>}
            description={`${site.address.line1}, ${site.address.line2}, ${site.address.city} ${site.address.postalCode}. A short drive from Hackney, Clapton and the rest of East London.`}
          />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="relative h-64 overflow-hidden rounded-2xl border border-black/[0.07] bg-shell sm:h-80 lg:h-full lg:min-h-[22rem]">
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(11,13,15,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,13,15,0.055) 1px, transparent 1px)",
                  backgroundSize: "42px 42px",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-2xl"
              />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-ink text-white shadow-lift">
                  <MapPin className="h-6 w-6 text-accent" aria-hidden="true" />
                </span>
                <p className="mt-4 font-display text-lg font-semibold">
                  {site.name}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {site.address.line1}, {site.address.line2}
                  <br />
                  {site.address.city} {site.address.postalCode}
                </p>
                <ActionLink
                  href={site.mapsUrl}
                  event="directions_click"
                  label="Location map"
                  className="btn btn-accent mt-5 px-5 py-3 text-sm"
                >
                  Get Directions
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ActionLink>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col gap-4">
              <div className="rounded-2xl border border-black/[0.07] bg-shell p-6">
                <p className="eyebrow text-muted">Address</p>
                <address className="mt-3 not-italic text-base font-medium leading-relaxed text-ink">
                  {site.name}
                  <br />
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                  <br />
                  {site.address.city} {site.address.postalCode}
                  <br />
                  {site.address.countryName}
                </address>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-black/[0.07] bg-shell p-6">
                  <p className="eyebrow text-muted">Phone</p>
                  <ActionLink
                    href={site.phone.href}
                    event="phone_click"
                    label="Location phone"
                    external={false}
                    className="mt-3 inline-flex items-center gap-2 text-base font-semibold text-ink transition-colors hover:text-accent"
                  >
                    <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                    {site.phone.display}
                  </ActionLink>
                </div>
                <div className="rounded-2xl border border-black/[0.07] bg-shell p-6">
                  <p className="eyebrow text-muted">Postcode</p>
                  <p className="mt-3 text-base font-semibold text-ink">
                    {site.address.postalCode}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Hackney, East London
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
