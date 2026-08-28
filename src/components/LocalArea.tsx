import Link from "next/link";
import { MapPin } from "lucide-react";
import { site } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function LocalArea() {
  return (
    <section
      aria-labelledby="local-heading"
      className="border-t border-black/[0.06] bg-shell py-16 sm:py-20 lg:py-24"
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="Local & convenient"
                title={
                  <span id="local-heading">
                    Your Local Automotive Business in Hackney
                  </span>
                }
                description={`Auto Care operates from ${site.address.line1} on Leaside Rd, London ${site.address.postalCode} — a short drive from Hackney, Clapton and the surrounding neighbourhoods.`}
              />
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                <p>
                  Most of our work comes from drivers within a couple of miles of
                  the workshop. Whether you&apos;re commuting from Clapton,
                  running a family car in Upper Clapton or Lower Clapton, or
                  managing a work vehicle around Homerton, Stamford Hill or Stoke
                  Newington, we&apos;re close enough to make dropping the car off
                  straightforward.
                </p>
                <p>
                  We also regularly help drivers from Dalston, Tottenham, Leyton
                  and Walthamstow who want a local garage they can message
                  directly rather than a call centre that books them into a
                  branch across town.
                </p>
                <p>
                  If you&apos;re searching for a mechanic in East London or a car
                  garage near London E5, message Auto Care with your vehicle
                  details and we&apos;ll let you know how we can help.
                </p>
              </div>
              <Link
                href="/contact"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
              >
                Get directions and contact details
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-black/[0.07] bg-white p-6 shadow-soft sm:p-8">
              <p className="eyebrow flex items-center gap-2 text-muted">
                <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                Areas we serve
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {site.areas.map((area) => (
                  <li
                    key={area}
                    className="rounded-full border border-black/[0.08] bg-shell px-3.5 py-2 text-sm font-medium text-ink/80"
                  >
                    {area}
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-black/[0.06] pt-6">
                <p className="text-sm font-semibold text-ink">
                  {site.address.line1}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {site.address.line2}
                  <br />
                  {site.address.city} {site.address.postalCode}
                  <br />
                  {site.address.countryName}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
