import { NextResponse } from "next/server";
import { db } from "@/db";
import { enquiries } from "@/db/schema";
import { sanitiseText } from "@/lib/whatsapp";

type Payload = Record<string, unknown>;

const allowedServices = new Set([
  "Sales",
  "Services",
  "MOT",
  "Bodywork",
  "Repairs",
]);

export async function POST(request: Request) {
  let body: Payload;

  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const name = sanitiseText(body.name, 80);
  const phone = sanitiseText(body.phone, 40);
  const service = sanitiseText(body.service, 40);
  const message = sanitiseText(body.message, 800);
  const email = sanitiseText(body.email, 120);
  const vehicleMake = sanitiseText(body.vehicleMake, 60);
  const vehicleModel = sanitiseText(body.vehicleModel, 60);
  const registration = sanitiseText(body.registration, 16).toUpperCase();
  const source = sanitiseText(body.source, 60);

  const digits = phone.replace(/\D/g, "");

  if (name.length < 2 || digits.length < 7 || digits.length > 16) {
    return NextResponse.json(
      { ok: false, error: "Name and phone are required." },
      { status: 422 },
    );
  }

  if (!allowedServices.has(service)) {
    return NextResponse.json(
      { ok: false, error: "Unknown service." },
      { status: 422 },
    );
  }

  if (message.length < 5) {
    return NextResponse.json(
      { ok: false, error: "Message is too short." },
      { status: 422 },
    );
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Invalid email address." },
      { status: 422 },
    );
  }

  try {
    await db.insert(enquiries).values({
      name,
      phone,
      email: email || null,
      vehicleMake: vehicleMake || null,
      vehicleModel: vehicleModel || null,
      registration: registration || null,
      service,
      message,
      source: source || "website-form",
    });

    return NextResponse.json({ ok: true, stored: true });
  } catch {
    // Logging must never block the enquiry reaching the business on WhatsApp.
    return NextResponse.json({ ok: true, stored: false }, { status: 202 });
  }
}
