import type { LucideIcon } from "lucide-react";
import {
  Car,
  Wrench,
  ClipboardCheck,
  SprayCan,
  Settings2,
} from "lucide-react";

export type ServiceKey = "sales" | "services" | "mot" | "bodywork" | "repairs";

export const site = {
  name: "Auto Care",
  legalName: "Auto Care",
  tagline: "Sales, servicing, MOT, bodywork and repairs in East London",
  description:
    "Auto Care is a local automotive business in Hackney, East London offering vehicle sales, servicing, MOT, bodywork and repairs. Call or WhatsApp our team today.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://autocare-hackney.co.uk",
  address: {
    line1: "Harvest House",
    line2: "Leaside Rd",
    city: "London",
    postalCode: "E5 9LU",
    country: "GB",
    countryName: "United Kingdom",
    full: "Harvest House, Leaside Rd, London E5 9LU, United Kingdom",
    short: "Harvest House, Leaside Rd, London E5 9LU",
  },
  phone: {
    display: "+44 20 8806 3311",
    href: "tel:+442088063311",
    e164: "+442088063311",
  },
  whatsapp: {
    number: "442088063311",
    base: "https://wa.me/442088063311",
    display: "+44 20 8806 3311",
  },
  rating: {
    value: 4.9,
    count: 59,
    max: 5,
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Harvest+House%2C+Leaside+Rd%2C+London+E5+9LU%2C+United+Kingdom",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Auto+Care+Harvest+House+Leaside+Rd+London+E5+9LU",
  areas: [
    "Hackney",
    "Clapton",
    "Upper Clapton",
    "Lower Clapton",
    "Homerton",
    "Stamford Hill",
    "Stoke Newington",
    "Dalston",
    "Tottenham",
    "Leyton",
    "Walthamstow",
    "East London",
  ],
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/sales", label: "Sales" },
  { href: "/services", label: "Services" },
  { href: "/mot", label: "MOT" },
  { href: "/bodywork", label: "Bodywork" },
  { href: "/repairs", label: "Repairs" },
  { href: "/about", label: "About" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
] as const;

export type CoreService = {
  key: ServiceKey;
  title: string;
  slug: string;
  icon: LucideIcon;
  tagline: string;
  blurb: string;
  cta: string;
  image: string;
  alt: string;
  message: string;
};

export const coreServices: CoreService[] = [
  {
    key: "sales",
    title: "Sales",
    slug: "/sales",
    icon: Car,
    tagline: "Vehicle sales",
    blurb:
      "Looking for your next car? Speak to Auto Care about the kind of vehicle you need and we'll help you find the right match.",
    cta: "Explore Sales",
    image: "/images/sales.jpg",
    alt: "Modern used car presented in a bright, clean showroom environment",
    message: "Hello Auto Care, I'd like to enquire about vehicle sales.",
  },
  {
    key: "services",
    title: "Services",
    slug: "/services",
    icon: Wrench,
    tagline: "Servicing & maintenance",
    blurb:
      "Routine servicing and maintenance to keep your car running smoothly, from scheduled service work to diagnostics and checks.",
    cta: "Explore Services",
    image: "/images/servicing.jpg",
    alt: "Technician carrying out scheduled car servicing under an open bonnet",
    message: "Hello Auto Care, I'd like to enquire about vehicle servicing.",
  },
  {
    key: "mot",
    title: "MOT",
    slug: "/mot",
    icon: ClipboardCheck,
    tagline: "Roadworthiness testing",
    blurb:
      "MOT services to help keep your vehicle road-ready and legally compliant, with clear guidance on anything that needs attention.",
    cta: "MOT Enquiry",
    image: "/images/mot.jpg",
    alt: "Vehicle raised on a ramp during a roadworthiness inspection",
    message: "Hello Auto Care, I'd like to enquire about an MOT.",
  },
  {
    key: "bodywork",
    title: "Bodywork",
    slug: "/bodywork",
    icon: SprayCan,
    tagline: "Body & paint repair",
    blurb:
      "Bodywork and cosmetic repair for accident damage, dents, scratches, bumpers and paintwork — get in touch for a quote.",
    cta: "Bodywork Enquiry",
    image: "/images/bodywork.jpg",
    alt: "Automotive technician spray painting a car panel in a professional booth",
    message: "Hello Auto Care, I'd like to enquire about vehicle bodywork.",
  },
  {
    key: "repairs",
    title: "Repairs",
    slug: "/repairs",
    icon: Settings2,
    tagline: "Mechanical repairs",
    blurb:
      "Warning lights, braking issues, clutches, suspension, exhausts and general mechanical faults diagnosed and repaired.",
    cta: "Discuss a Repair",
    image: "/images/repairs.jpg",
    alt: "Mechanic fitting a new brake disc and caliper in a modern workshop",
    message: "Hello Auto Care, I'd like to enquire about a vehicle repair.",
  },
];

export function coreServiceByKey(key: ServiceKey): CoreService {
  const found = coreServices.find((service) => service.key === key);
  if (!found) throw new Error(`Unknown service key: ${key}`);
  return found;
}

export const serviceOptions: { value: ServiceKey; label: string }[] =
  coreServices.map((service) => ({
    value: service.key,
    label: service.title,
  }));
