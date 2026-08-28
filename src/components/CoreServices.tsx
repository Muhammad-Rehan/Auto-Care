import { coreServices } from "@/lib/site";
import CoreServiceCard from "./CoreServiceCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function CoreServices() {
  return (
    <section
      id="services"
      aria-labelledby="core-services-heading"
      className="bg-shell py-16 sm:py-20 lg:py-24"
    >
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="What we do"
            title={
              <span id="core-services-heading">
                Everything Your Vehicle Needs, Under One Roof
              </span>
            }
            description="Five core automotive services, one local team. Whether you're buying, maintaining, testing, repairing or restoring a vehicle, Auto Care is a single point of contact in Hackney."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:grid-cols-5">
          {coreServices.map((service, index) => (
            <Reveal
              key={service.key}
              delay={index * 0.07}
              className="h-full"
            >
              <CoreServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
