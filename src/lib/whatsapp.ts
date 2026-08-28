import { site, type ServiceKey } from "./site";

export const WHATSAPP_NUMBER = site.whatsapp.number;
export const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

/**
 * Strips control characters, collapses whitespace and caps length so a malformed
 * submission can never break the WhatsApp deep link.
 */
export function sanitiseText(input: unknown, maxLength = 1200): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\u0000-\u001F\u007F]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function encodeComponent(value: string): string {
  return encodeURIComponent(value).replace(
    /[!'()*]/g,
    (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

/**
 * Reusable WhatsApp link builder used across every CTA on the site.
 */
export function generateWhatsAppLink(message?: string | null): string {
  const text = sanitiseText(message ?? "");
  if (!text) return WHATSAPP_BASE;
  return `${WHATSAPP_BASE}?text=${encodeComponent(text)}`;
}

export const serviceMessages: Record<ServiceKey, string> = {
  sales: "Hello Auto Care, I'd like to enquire about vehicle sales.",
  services: "Hello Auto Care, I'd like to enquire about vehicle servicing.",
  mot: "Hello Auto Care, I'd like to enquire about an MOT.",
  bodywork: "Hello Auto Care, I'd like to enquire about vehicle bodywork.",
  repairs: "Hello Auto Care, I'd like to enquire about a vehicle repair.",
};

export function contextualWhatsAppLink(key: ServiceKey): string {
  return generateWhatsAppLink(serviceMessages[key]);
}

export type EnquiryFields = {
  name: string;
  phone: string;
  email?: string;
  vehicleMake?: string;
  vehicleModel?: string;
  registration?: string;
  service: string;
  message: string;
};

export function buildEnquiryMessage(fields: EnquiryFields): string {
  const name = sanitiseText(fields.name, 80) || "Not provided";
  const phone = sanitiseText(fields.phone, 40) || "Not provided";
  const email = sanitiseText(fields.email, 120);
  const make = sanitiseText(fields.vehicleMake, 60);
  const model = sanitiseText(fields.vehicleModel, 60);
  const registration = sanitiseText(fields.registration, 24).toUpperCase();
  const service = sanitiseText(fields.service, 60) || "General enquiry";
  const message = sanitiseText(fields.message, 800) || "Not provided";

  const vehicle = [make, model].filter(Boolean).join(" ");

  const lines = [
    "Hello Auto Care,",
    "",
    "I'd like to enquire about my vehicle.",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
  ];

  if (email) lines.push(`Email: ${email}`);
  if (vehicle) lines.push(`Vehicle: ${vehicle}`);
  if (registration) lines.push(`Registration: ${registration}`);
  lines.push(`Service: ${service}`);
  lines.push("", "Message:", message, "", "Thank you.");

  return lines.join("\n");
}

export function buildEnquiryWhatsAppLink(fields: EnquiryFields): string {
  return generateWhatsAppLink(buildEnquiryMessage(fields));
}
