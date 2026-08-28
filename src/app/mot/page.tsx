import type { Metadata } from "next";
import {
  CalendarClock,
  ClipboardCheck,
  FileWarning,
  ShieldCheck,
  TrafficCone,
} from "lucide-react";
import ContactSection from "@/components/ContactSection";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { motFaqs } from "@/lib/faqs";
import {
  breadcrumbSchema,
  buildMetadata,
  jsonLdScript,
  serviceSchema,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "MOT Services in Hackney, London E5 | Auto Care",
  description:
    "MOT services in Hackney and East London from Auto Care on Leaside Road, London E5 9LU. Find out what an MOT covers, when your vehicle needs one and what happens if it fails. Call or WhatsApp.",
  path: "/mot",
  keywords: [
    "MOT Hackney",
    "MOT test East London",
    "MOT London E5",
    "car MOT Clapton",
    "MOT near me Hackney",
  ],
});

const checkedAreas = [
  "Lights, indicators and electrical equipment",
  "Steering and suspension",
  "Brakes and braking performance",
  "Tyre tread depth, condition and type",
  "Seatbelts and seats",
  "Bodywork, structure and general condition",
  "Windscreen, wipers and washers",
  "Exhaust, fuel system and emissions",
  "Mirrors, doors, horn and number plates",
];

const timeline = [
  {
    icon: CalendarClock,
    title: "Three years old",
    body: "Most vehicles need their first MOT once they reach three years of age.",
  },
  {
    icon: ClipboardCheck,
    title: "Every twelve months",
    body: "After the first test, the MOT must be renewed annually. You can renew up to a month early and keep the same renewal date.",
  },
  {
    icon: FileWarning,
    title: "Before it expires",
    body: "Driving without a valid MOT is an offence except when travelling to a pre-booked test. Check your expiry date and book in advance.",
  },
];

export default function MotPage() {
  return (
    <>
      <PageHero
        eyebrow="MOT"
        title="MOT Services in Hackney & East London"
        description="An MOT is the annual roadworthiness check most vehicles in the UK are legally required to pass. Auto Care looks after MOTs for drivers across Hackney, Clapton and the surrounding areas."
        service="mot"
        ctaLabel="WhatsApp About MOT"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "MOT", path: "/mot" },
        ]}
      />

      <section
        aria-labelledby="mot-what-heading"
        className="bg-shell py-16 sm:py-20 lg:py-24"
      >
        <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="What it is"
                title={<span id="mot-what-heading">What an MOT Actually Is</span>}
              />
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                <p>
                  The MOT is a roadworthiness test. It confirms that the
                  safety-critical and environmental systems on your vehicle meet
                  the minimum legal standard on the day of the test.
                </p>
                <p>
                  It isn&apos;t a service, and it doesn&apos;t cover the engine,
                  clutch or gearbox. A car can pass an MOT with brake pads that
                  will need replacing within a few thousand miles — which is why
                  regular servicing and an MOT work best together.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div>
              <SectionHeading
                eyebrow="Why it matters"
                title="Why It Matters"
              />
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                <p>
                  Beyond the legal requirement, the test is a yearly check on the
                  things that keep you and everyone else on the road safe:
                  brakes, tyres, steering, suspension, lights and visibility.
                </p>
                <p>
                  It also gives you a written record of any advisories. Those are
                  the items that aren&apos;t failures yet but will be if they&apos;re
                  left — and dealing with them early is almost always cheaper.
                </p>
              </div>
              <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-black/[0.07] bg-white p-5">
                  <dt className="flex items-center gap-2 text-sm font-semibold">
                    <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                    Legal requirement
                  </dt>
                  <dd className="mt-2 text-sm text-muted">
                    Driving without a valid MOT can lead to a fine and invalidated
                    insurance.
                  </dd>
                </div>
                <div className="rounded-2xl border border-black/[0.07] bg-white p-5">
                  <dt className="flex items-center gap-2 text-sm font-semibold">
                    <TrafficCone className="h-4 w-4 text-accent" aria-hidden="true" />
                    Safety first
                  </dt>
                  <dd className="mt-2 text-sm text-muted">
                    Brakes, tyres and steering are checked every single year.
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="mot-when-heading"
        className="border-t border-black/[0.06] bg-white py-16 sm:py-20"
      >
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Timing"
              title={<span id="mot-when-heading">When Your Vehicle Needs One</span>}
              description="The rules are simple once you know them — and getting the date wrong is an expensive mistake."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {timeline.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.07} className="h-full">
                <div className="h-full rounded-2xl border border-black/[0.07] bg-shell p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-white">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="mot-checked-heading"
        className="border-t border-black/[0.06] bg-shell py-16 sm:py-20"
      >
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="The test"
                title={<span id="mot-checked-heading">Common Areas Checked</span>}
                description="A non-exhaustive guide to what the test covers. It doesn't include the engine, clutch or gearbox — that's what a service is for."
              />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {checkedAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-start gap-2.5 rounded-xl border border-black/[0.06] bg-white px-4 py-3 text-sm text-ink/80"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  {area}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="mot-fail-heading"
        className="border-t border-black/[0.06] bg-white py-16 sm:py-20"
      >
        <div className="shell max-w-3xl">
          <Reveal>
            <SectionHeading
              eyebrow="If it fails"
              title={<span id="mot-fail-heading">What Happens If a Vehicle Fails</span>}
            />
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              <p>
                If your vehicle fails, you&apos;ll be given a list of the items
                that caused the fail, grouped as dangerous, major or minor.
              </p>
              <p>
                <strong className="font-semibold text-ink">Dangerous</strong>{" "}
                faults mean the vehicle shouldn&apos;t be driven until they&apos;re
                repaired.{" "}
                <strong className="font-semibold text-ink">Major</strong> faults
                are also a fail and need fixing before the vehicle can pass.{" "}
                <strong className="font-semibold text-ink">Minor</strong> faults
                and advisories are recorded so you can plan the work.
              </p>
              <p>
                Once the repairs are done, the vehicle is retested. Message Auto
                Care with the fail sheet — or just your registration — and
                we&apos;ll explain what needs doing and in what order.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <FAQ faqs={motFaqs} heading="MOT FAQs" />

      <ContactSection
        title="Check Your MOT Date"
        description="Send us your registration and we'll let you know what your MOT situation looks like. Or use the form and we'll open WhatsApp with the details ready."
        defaultService="mot"
        service="mot"
        id="mot-form"
      />

      <FinalCTA
        heading="Is Your MOT Due?"
        body="Message Auto Care with your registration and MOT expiry date, or call the team on 020 8806 3311."
        message="Hello Auto Care, I'd like to enquire about an MOT."
        label="MOT"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          serviceSchema({
            name: "MOT",
            description:
              "MOT services for cars and light commercial vehicles in Hackney and East London.",
            path: "/mot",
          }),
        )}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "MOT", path: "/mot" },
          ]),
        )}
      />
    </>
  );
}
