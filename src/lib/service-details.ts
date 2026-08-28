import type { ServiceKey } from "./site";

export type ServiceDetail = {
  slug: string;
  name: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  intro: string[];
  includes: string[];
  watchFor: string[];
  related: ServiceKey;
};

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "car-servicing",
    name: "Car Servicing",
    title: "Car Servicing in Hackney & East London",
    summary:
      "Scheduled servicing and routine maintenance to keep your vehicle running as it should.",
    image: "/images/servicing.jpg",
    alt: "Technician carrying out scheduled servicing under an open car bonnet",
    intro: [
      "Regular servicing is the simplest way to keep a car dependable. Fresh oil, clean filters and a trained eye over the parts that wear out quietly all add up to a vehicle that starts every morning and feels the same to drive as it did last month.",
      "At Auto Care in Hackney we look after everyday cars, family cars and work vehicles from across East London. Tell us your mileage and what the manufacturer recommends, and we'll talk you through what your vehicle actually needs.",
    ],
    includes: [
      "Oil and filter changes",
      "Air, fuel and cabin filter checks",
      "Brake, tyre and suspension inspection",
      "Fluid levels and coolant condition",
      "Lights, wipers and battery health check",
      "Service reset and advisories explained",
    ],
    watchFor: [
      "Service or spanner light on the dashboard",
      "Rough idle, hesitation or reduced fuel economy",
      "Unusual noises when starting or braking",
      "It's been more than twelve months since the last service",
    ],
    related: "services",
  },
  {
    slug: "vehicle-diagnostics",
    name: "Vehicle Diagnostics",
    title: "Car Diagnostics in Hackney & East London",
    summary:
      "Fault code reading and investigation to find out what a warning light is really telling you.",
    image: "/images/diagnostics.jpg",
    alt: "Diagnostic scan tool connected to a car during a fault code check",
    intro: [
      "A warning light is a symptom, not a diagnosis. Plugging in a diagnostic tool gives us the fault codes your car has stored, but the useful part is what happens next: checking those codes against how the vehicle is actually behaving.",
      "If you're in Hackney, Clapton or anywhere nearby with a light on the dash, message Auto Care with your registration and a photo of the symbol. That's normally enough for us to point you in the right direction.",
    ],
    includes: [
      "Engine management and fault code reading",
      "Live data checks on key sensors",
      "Battery and charging system testing",
      "ABS, airbag and traction warning investigation",
      "Clear explanation of findings in plain English",
      "Recommended next steps before any work begins",
    ],
    watchFor: [
      "Engine management light staying on",
      "Car going into limp mode or losing power",
      "Intermittent misfire or stalling",
      "Electrical faults that come and go",
    ],
    related: "services",
  },
  {
    slug: "brake-repair",
    name: "Brake Repair",
    title: "Brake Repairs in Hackney & East London",
    summary:
      "Brake pads, discs, calipers and fluid checks carried out properly — your safety system, not an optional extra.",
    image: "/images/repairs.jpg",
    alt: "Mechanic fitting a new brake disc and caliper in a workshop",
    intro: [
      "Brakes wear gradually, which is exactly why they're easy to ignore. A squeal, a longer stopping distance or a pedal that feels different are all signs worth acting on before they become expensive.",
      "Auto Care inspects the whole braking system rather than just the pads — discs, calipers, fluid condition and handbrake operation all get checked before we recommend anything.",
    ],
    includes: [
      "Brake pad and disc replacement",
      "Caliper inspection, cleaning and repair",
      "Brake fluid condition check and replacement",
      "Handbrake adjustment and cable checks",
      "Brake noise and vibration investigation",
      "Road test after every brake job",
    ],
    watchFor: [
      "Squealing, grinding or squeaking under braking",
      "Vibration or steering shudder when slowing down",
      "Spongy or low brake pedal",
      "Car pulling to one side when you brake",
    ],
    related: "repairs",
  },
  {
    slug: "tyres",
    name: "Tyres",
    title: "Tyres & Tyre Fitting in Hackney & East London",
    summary:
      "Tyre supply, fitting, balancing and puncture assessment for cars and light commercial vehicles.",
    image: "/images/tyres.jpg",
    alt: "Premium car tyres stored in a clean modern tyre fitting bay",
    intro: [
      "Tyres are the only part of your car touching the road, and London roads are not kind to them. Potholes, kerbs and constant stop-start driving all take their toll.",
      "We'll check tread depth across the full width of the tyre, look for uneven wear that points to an alignment or suspension issue, and tell you honestly whether a tyre needs replacing now or has life left in it.",
    ],
    includes: [
      "Tyre supply and professional fitting",
      "Wheel balancing and valve replacement",
      "Tread depth and tyre age assessment",
      "Puncture inspection and repair where safe",
      "Uneven wear investigation",
      "Tyre pressure and spare check",
    ],
    watchFor: [
      "Tread close to or below the 1.6mm legal limit",
      "Bulges, cuts or cracks in the sidewall",
      "Vibration through the steering wheel at speed",
      "Tyre losing pressure repeatedly",
    ],
    related: "services",
  },
  {
    slug: "wheel-alignment",
    name: "Wheel Alignment",
    title: "Wheel Alignment in Hackney & East London",
    summary:
      "Tracking and geometry checks that stop tyres wearing out early and keep the steering straight.",
    image: "/images/tyres.jpg",
    alt: "Wheel being positioned on an alignment machine in a garage",
    intro: [
      "If your steering wheel sits off-centre on a straight road, or the car drifts when you let go, the geometry is usually out. Potholes and kerb strikes are the most common cause around East London.",
      "Correcting alignment protects your tyres, improves straight-line stability and often makes a car feel noticeably tidier to drive. It's a quick check that regularly saves the cost of a set of tyres.",
    ],
    includes: [
      "Front toe, camber and castor measurement",
      "Steering wheel centring",
      "Suspension wear check before adjustment",
      "Post-alignment road test",
      "Advice on tyre wear patterns",
    ],
    watchFor: [
      "Car pulling left or right on a level road",
      "Steering wheel not straight when driving ahead",
      "Tyres wearing on one edge",
      "Steering feels loose or vague",
    ],
    related: "services",
  },
  {
    slug: "air-conditioning",
    name: "Air Conditioning",
    title: "Car Air Conditioning in Hackney & East London",
    summary:
      "Air conditioning regas, leak checks and cabin filter replacement to keep the system working year round.",
    image: "/images/servicing.jpg",
    alt: "Technician checking a vehicle air conditioning system under the bonnet",
    intro: [
      "Air conditioning isn't only for summer. A working system demists the windscreen quickly in winter, which is a genuine safety feature on damp London mornings.",
      "If your air con is blowing warm, smells musty or takes ages to clear the screen, it's usually down to low refrigerant, a small leak or a clogged cabin filter. All three are straightforward for the team to check.",
    ],
    includes: [
      "System performance and pressure check",
      "Air conditioning regas",
      "Leak detection",
      "Cabin / pollen filter replacement",
      "Condenser and compressor inspection",
      "Odour and bacteria treatment advice",
    ],
    watchFor: [
      "Air con no longer blowing cold",
      "Musty smell from the vents",
      "Windscreen slow to demist",
      "System has not been used for several months",
    ],
    related: "services",
  },
  {
    slug: "car-electrics",
    name: "Car Electrics",
    title: "Car Electrics & Electrical Repairs in Hackney",
    summary:
      "Battery, alternator, starter motor and wiring faults traced and repaired.",
    image: "/images/diagnostics.jpg",
    alt: "Diagnostic tool connected to a vehicle during an electrical fault check",
    intro: [
      "Modern cars depend on electronics for almost everything, which means an electrical fault can show up in places that have nothing obvious to do with each other.",
      "From a flat battery every Monday morning to a starter motor that only works on the third turn of the key, Auto Care traces the cause rather than swapping parts until the problem disappears.",
    ],
    includes: [
      "Battery testing and replacement",
      "Alternator and charging system checks",
      "Starter motor diagnosis and repair",
      "Lighting, wiper and central locking faults",
      "Fuse and wiring fault tracing",
      "Parasitic drain testing",
    ],
    watchFor: [
      "Battery going flat overnight or over a weekend",
      "Dim headlights or flickering interior lights",
      "Slow or inconsistent starting",
      "Warning lights appearing and disappearing",
    ],
    related: "repairs",
  },
  {
    slug: "seasonal-checks",
    name: "Seasonal Checks",
    title: "Seasonal Vehicle Health Checks in East London",
    summary:
      "Winter and summer vehicle checks covering the things that catch drivers out when the weather turns.",
    image: "/images/servicing.jpg",
    alt: "Mechanic performing a seasonal vehicle health check in a workshop",
    intro: [
      "Most breakdowns are caused by a small number of predictable things: a tired battery, worn wipers, low coolant or tyres that were already marginal before the weather changed.",
      "A seasonal check is a short, sensible way of catching those items early. It's particularly worth doing before a long journey or the first cold snap of the year.",
    ],
    includes: [
      "Battery and charging system test",
      "Coolant strength and level check",
      "Wiper blade and washer condition",
      "Tyre tread, pressure and spare check",
      "Lights and visibility check",
      "Brake and fluid top-up inspection",
    ],
    watchFor: [
      "Winter approaching with an older battery fitted",
      "Planning a long motorway journey",
      "Screenwash freezing or wipers smearing",
      "Vehicle has been parked up for weeks",
    ],
    related: "services",
  },
];

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  return serviceDetails.find((service) => service.slug === slug);
}
