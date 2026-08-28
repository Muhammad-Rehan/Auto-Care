import type { ServiceKey } from "./site";

export type GuideSection = {
  heading: string;
  body: string[];
  list?: string[];
};

export type Guide = {
  slug: string;
  title: string;
  description: string;
  category: string;
  readingTime: string;
  dateModified: string;
  intro: string;
  sections: GuideSection[];
  relatedService: ServiceKey;
  relatedSlug?: string;
};

export const guides: Guide[] = [
  {
    slug: "how-often-should-you-service-your-car",
    title: "How Often Should You Service Your Car?",
    description:
      "A practical guide to service intervals, the difference between interim and full services, and what changes the schedule for London drivers.",
    category: "Servicing",
    readingTime: "4 min read",
    dateModified: "2026-01-15",
    intro:
      "Most drivers know a car needs servicing regularly, but far fewer are confident about how regularly. The honest answer is that it depends on the vehicle, how it's used and what the manufacturer specifies — and short urban journeys change that picture more than people expect.",
    sections: [
      {
        heading: "Start with the manufacturer's schedule",
        body: [
          "Every manufacturer publishes a service schedule based on time and mileage, whichever arrives first. A common pattern is a service every 12 months or 10,000 to 12,000 miles, though plenty of modern cars run longer intervals.",
          "Your service book or the digital service record will tell you which schedule applies to your vehicle. If the car is used, check what has actually been done rather than assuming the schedule has been followed.",
        ],
      },
      {
        heading: "Why city driving is harder on a car",
        body: [
          "Stop-start traffic, short trips and long periods of idling put more strain on the engine, battery and brakes than steady motorway mileage. An engine that never fully warms up accumulates moisture and contamination in the oil faster.",
          "If most of your driving happens within a few miles of Hackney or Clapton, treat the mileage interval as an upper limit rather than a target.",
        ],
        list: [
          "Frequent journeys under three miles",
          "Regular stop-start traffic",
          "Long periods parked outdoors",
          "Heavy loads or towing",
        ],
      },
      {
        heading: "Interim, full and major services",
        body: [
          "An interim service is a lighter check — oil and filter, levels, tyres, lights and a visual inspection. A full service goes further, adding air and fuel filters, a more detailed brake inspection and a wider safety check. A major service adds items with longer replacement intervals such as spark plugs or brake fluid.",
          "Which one your car needs usually alternates by year. If you're unsure which applies to your next visit, send Auto Care your registration and current mileage and we'll advise.",
        ],
      },
      {
        heading: "Signs you should not wait",
        body: [
          "Some things shouldn't wait for the next scheduled date. A warning light, a change in how the car sounds, smells or pulls up, visible fluid under the vehicle, or a service reminder on the dash are all reasons to get it looked at sooner.",
        ],
      },
    ],
    relatedService: "services",
    relatedSlug: "/services/car-servicing",
  },
  {
    slug: "what-does-a-dashboard-warning-light-mean",
    title: "What Does a Dashboard Warning Light Mean?",
    description:
      "Red versus amber warning lights, the symbols that matter most, and what to do when one appears while you're driving.",
    category: "Diagnostics",
    readingTime: "4 min read",
    dateModified: "2026-01-15",
    intro:
      "Dashboard warning lights use colour to communicate urgency. Understanding the difference between red and amber, and knowing which symbols mean stop immediately, is the single most useful piece of car knowledge a driver can have.",
    sections: [
      {
        heading: "Red means stop",
        body: [
          "A red warning light indicates a fault that could cause damage or make the vehicle unsafe. Stop as soon as it's safe to do so, switch off the engine and get the vehicle checked before driving on.",
        ],
        list: [
          "Red oil pressure warning — stop immediately",
          "Red coolant temperature warning — stop before it overheats",
          "Red brake system warning — check before continuing",
          "Red battery/charging warning — limited running time left",
        ],
      },
      {
        heading: "Amber means investigate soon",
        body: [
          "An amber light means a fault has been detected but the vehicle can usually be driven carefully to a garage. The engine management light, ABS light, tyre pressure monitoring light and DPF light typically sit in this category.",
          "Ignoring an amber light for weeks is how a small sensor issue turns into an expensive component failure. A quick diagnostic read is inexpensive and tells you exactly what the car has stored.",
        ],
      },
      {
        heading: "Flashing versus steady",
        body: [
          "A flashing engine management light is more serious than a steady one. It usually indicates a misfire severe enough to damage the catalytic converter, so ease off the throttle and get the vehicle inspected promptly.",
        ],
      },
      {
        heading: "What to send Auto Care",
        body: [
          "The fastest way to a useful answer is a WhatsApp message with your registration, a photo of the symbol, and a note on when it appears — cold starts, motorway speeds, under hard braking. That context narrows the cause down considerably before the vehicle even arrives.",
        ],
      },
    ],
    relatedService: "services",
    relatedSlug: "/services/vehicle-diagnostics",
  },
  {
    slug: "signs-your-brakes-need-attention",
    title: "Signs Your Brakes Need Attention",
    description:
      "The noises, pedal changes and handling symptoms that tell you a braking system needs inspecting before it becomes dangerous.",
    category: "Repairs",
    readingTime: "4 min read",
    dateModified: "2026-01-15",
    intro:
      "Brakes wear slowly enough that drivers often adapt without noticing. The symptoms below are the ones worth acting on — and most of them are inexpensive to put right if they're caught early.",
    sections: [
      {
        heading: "Noises",
        body: [
          "A high-pitched squeal under light braking is often the pad wear indicator doing its job. A deeper grinding or growling usually means the pad material is gone and metal is contacting the disc, which turns a pad replacement into a pad-and-disc job.",
        ],
      },
      {
        heading: "Changes in pedal feel",
        body: [
          "A pedal that feels spongy or travels further than usual can point to air or moisture in the brake fluid, a fluid leak or a worn master cylinder. A pedal that feels unusually hard may indicate a servo or vacuum issue.",
        ],
        list: [
          "Spongy or soft pedal",
          "Pedal slowly sinking under pressure",
          "Vibration through the pedal",
          "Car pulling to one side when braking",
        ],
      },
      {
        heading: "Vibration and pulling",
        body: [
          "Shudder through the steering wheel when braking from speed is commonly caused by distorted front discs. Pulling to one side can indicate a seized caliper, a collapsed brake hose or uneven pad wear.",
        ],
      },
      {
        heading: "How often should brakes be checked?",
        body: [
          "Most manufacturers recommend a brake inspection at every service, and more often for vehicles doing heavy stop-start mileage. Around London, pads often need replacing sooner than the mileage-based estimate in the handbook.",
          "If anything on this list sounds familiar, message Auto Care on WhatsApp with your registration and a description of the symptom and we'll take it from there.",
        ],
      },
    ],
    relatedService: "repairs",
    relatedSlug: "/services/brake-repair",
  },
  {
    slug: "what-happens-during-an-mot",
    title: "What Happens During an MOT?",
    description:
      "A clear walkthrough of the areas an MOT covers, how faults are classified, and what the result means for your vehicle.",
    category: "MOT",
    readingTime: "5 min read",
    dateModified: "2026-01-15",
    intro:
      "The MOT is the annual roadworthiness test most vehicles in the UK are required to pass once they reach three years old. It's a minimum safety standard rather than a service, which is an important distinction — a car can pass an MOT with worn brake pads that will need replacing within a few thousand miles.",
    sections: [
      {
        heading: "The main areas checked",
        body: [
          "The test covers the safety-critical and environmental systems on the vehicle. It does not cover the condition of the engine, clutch or gearbox, which is why an MOT is not a substitute for regular servicing.",
        ],
        list: [
          "Lights, indicators and electrical equipment",
          "Steering and suspension components",
          "Brakes, including performance and condition",
          "Tyres — tread depth, condition and type",
          "Seatbelts and seats",
          "Body, structure and general condition",
          "Windscreen, wipers and washer jets",
          "Exhaust, fuel system and emissions",
          "Mirrors, horn, registration plates and doors",
        ],
      },
      {
        heading: "How results are recorded",
        body: [
          "Faults are logged as dangerous, major or minor. Dangerous and major items result in a fail, and a dangerous fault means the vehicle should not be driven until it's repaired. Minor items and advisories are recorded so you can plan work before they become failures.",
        ],
      },
      {
        heading: "If your vehicle fails",
        body: [
          "You'll be given a list of what caused the fail. Once the work is done the vehicle is retested, and the retest process depends on where the vehicle is kept and how quickly it's returned.",
          "The most useful next step is a conversation: message Auto Care with the fail sheet, or simply your registration, and we'll explain what needs doing and in what order.",
        ],
      },
    ],
    relatedService: "mot",
    relatedSlug: "/mot",
  },
  {
    slug: "how-to-prepare-your-car-for-an-mot",
    title: "How to Prepare Your Car for an MOT",
    description:
      "Simple checks you can do in your own driveway that catch the most common reasons vehicles fail their MOT.",
    category: "MOT",
    readingTime: "4 min read",
    dateModified: "2026-01-15",
    intro:
      "A surprising number of MOT failures come down to items a driver can check in five minutes at home. None of these replace the test itself, but they remove the most avoidable failures from the equation.",
    sections: [
      {
        heading: "Ten-minute checks",
        body: [
          "Walk around the vehicle in daylight and work through the basics. Most of these require nothing more than your eyes, and a friend to stand at the back of the car for the brake lights.",
        ],
        list: [
          "All lights working, including brake lights and indicators",
          "Tyres at or above 1.6mm across the central tread and free of sidewall damage",
          "Windscreen free of chips larger than 10mm in the driver's line of sight",
          "Wipers clearing the screen and washer jets aimed correctly",
          "Seatbelts extending and retracting properly",
          "Horn working and mirrors secure",
          "Number plates clean, legible and correctly spaced",
          "Warning lights on the dashboard that stay on",
          "Oil and coolant levels topped up",
          "Boot, bonnet and doors opening as they should",
        ],
      },
      {
        heading: "Don't forget the small things",
        body: [
          "Empty the boot of unnecessary weight, remove anything blocking the view through the windscreen, and make sure the vehicle is reasonably clean inside and out. A tester needs safe access to components.",
        ],
      },
      {
        heading: "Bring the right details",
        body: [
          "Have your vehicle registration and, ideally, the previous MOT certificate to hand. If a warning light is on, get it diagnosed before the test — it's a fail rather than an advisory.",
        ],
      },
    ],
    relatedService: "mot",
    relatedSlug: "/mot",
  },
  {
    slug: "when-should-you-replace-your-car-battery",
    title: "When Should You Replace Your Car Battery?",
    description:
      "How long car batteries typically last, the early warning signs of failure, and why short London journeys shorten battery life.",
    category: "Electrics",
    readingTime: "3 min read",
    dateModified: "2026-01-15",
    intro:
      "Car batteries rarely fail without warning. In most cases there are a few weeks of gradually slower starts before the morning the vehicle refuses to turn over at all.",
    sections: [
      {
        heading: "Typical lifespan",
        body: [
          "Most car batteries last between four and six years, but that varies a lot with usage. Short journeys, frequent cold starts and long periods of inactivity all reduce it, which is why urban batteries often need replacing at the earlier end of that range.",
        ],
      },
      {
        heading: "Warning signs",
        body: [
          "Slow cranking is the classic symptom. If the engine turns over more sluggishly than it used to, particularly on cold mornings, the battery is worth testing before it leaves you stranded.",
        ],
        list: [
          "Engine cranking slowly on start-up",
          "Headlights dimming at idle",
          "Electrical faults or warning lights after starting",
          "Battery case swollen or leaking",
          "Vehicle unused for long stretches",
        ],
      },
      {
        heading: "Test before you replace",
        body: [
          "A battery that's flat isn't necessarily a battery that's dead. The alternator, a parasitic drain or simply a run of short trips can all flatten a healthy battery. A proper load test tells you which situation you're in — and Auto Care can check the battery, charging system and drain in one visit.",
        ],
      },
    ],
    relatedService: "repairs",
    relatedSlug: "/services/car-electrics",
  },
  {
    slug: "common-car-problems-and-what-they-mean",
    title: "Common Car Problems and What They Mean",
    description:
      "A plain-English guide to the symptoms drivers notice most often and the faults they usually point towards.",
    category: "Repairs",
    readingTime: "5 min read",
    dateModified: "2026-01-15",
    intro:
      "Most car problems announce themselves before they become serious. Recognising what a symptom is telling you makes the difference between a small repair and a large one.",
    sections: [
      {
        heading: "Squealing or grinding when braking",
        body: [
          "A light squeal under gentle braking is usually the pad wear indicator. Grinding suggests the pads are worn through to the backing plate, which damages the disc and increases the cost of the repair. Neither should be ignored.",
        ],
      },
      {
        heading: "Knocking over bumps",
        body: [
          "A knock or clunk from a corner of the vehicle over rough surfaces typically points to worn suspension components — drop links, bushes, ball joints or a failing shock absorber.",
        ],
      },
      {
        heading: "Vibration at speed",
        body: [
          "Vibration through the steering wheel that increases with speed is commonly a wheel balancing issue, a distorted tyre or a buckled alloy. Vibration under braking points towards warped discs instead.",
        ],
      },
      {
        heading: "Smoke from the exhaust",
        body: [
          "Blue smoke suggests the engine is burning oil. White smoke that doesn't clear as the engine warms up can indicate a head gasket issue. Heavy black smoke points to a fuelling or air supply fault.",
        ],
      },
      {
        heading: "The car pulls to one side",
        body: [
          "On a level road, drifting to one side is usually an alignment issue, uneven tyre pressures or a braking imbalance. It's worth having the geometry checked before it wears a set of tyres out.",
        ],
      },
      {
        heading: "When to get it looked at",
        body: [
          "Anything that changes how the car stops, steers or starts should be checked promptly. Message Auto Care on WhatsApp with your registration and a short description — a video of a noise is genuinely helpful — and we'll let you know what we'd want to inspect first.",
        ],
      },
    ],
    relatedService: "repairs",
    relatedSlug: "/repairs",
  },
  {
    slug: "what-to-do-after-minor-vehicle-body-damage",
    title: "What to Do After Minor Vehicle Body Damage",
    description:
      "What to photograph, what to record and how to get an accurate bodywork quote after a scrape, dent or car park incident.",
    category: "Bodywork",
    readingTime: "4 min read",
    dateModified: "2026-01-15",
    intro:
      "A scraped bumper or a dented door is annoying, but how you handle the first hour afterwards makes the rest of the process far easier — particularly if another vehicle or an insurance claim is involved.",
    sections: [
      {
        heading: "Record the scene",
        body: [
          "Take more photos than you think you need: a wide shot showing the whole vehicle and its surroundings, then a series of close-ups of the damage from different angles. Photograph both number plates if another vehicle is involved.",
        ],
      },
      {
        heading: "Gather the details that matter",
        body: [
          "Note the date, time and location, and collect contact details from anyone involved or any witnesses. If there's CCTV nearby — a shop, a car park operator — ask how long footage is retained.",
        ],
        list: [
          "Date, time and exact location",
          "Photos of the damage and surroundings",
          "Registration and contact details of other parties",
          "Any witness details",
          "Dashcam footage, if fitted",
        ],
      },
      {
        heading: "Decide whether to claim",
        body: [
          "For very minor damage the repair cost is sometimes lower than the policy excess, in which case paying directly is simpler. Check the excess on your policy before making a claim.",
        ],
      },
      {
        heading: "Getting a quote",
        body: [
          "Send Auto Care a WhatsApp message with your registration and the photos. That's usually enough for us to give you a sensible indication of the repair approach and what it involves before you book anything in.",
        ],
      },
    ],
    relatedService: "bodywork",
    relatedSlug: "/bodywork",
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
