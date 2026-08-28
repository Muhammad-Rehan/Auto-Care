"use client";

import { useRef, useState } from "react";
import { ChevronDown, MessageCircle, ShieldCheck } from "lucide-react";
import { serviceOptions, site, type ServiceKey } from "@/lib/site";
import { buildEnquiryWhatsAppLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";

type FormState = {
  name: string;
  phone: string;
  email: string;
  vehicleMake: string;
  vehicleModel: string;
  registration: string;
  service: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  vehicleMake: "",
  vehicleModel: "",
  registration: "",
  service: "",
  message: "",
};

const fieldClass =
  "w-full rounded-lg border border-black/[0.12] bg-white px-4 py-3 text-sm text-ink placeholder:text-black/35 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";

const labelClass = "mb-1.5 block text-sm font-medium text-ink";

function validate(state: FormState) {
  const errors: Partial<Record<keyof FormState, string>> = {};

  if (state.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  const digits = state.phone.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 16) {
    errors.phone = "Please enter a valid contact number.";
  }

  if (state.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(state.email.trim())) {
    errors.email = "Please enter a valid email address or leave it blank.";
  }

  if (!state.service) {
    errors.service = "Please choose the service you need.";
  }

  if (state.message.trim().length < 5) {
    errors.message = "Tell us a little about what your vehicle needs.";
  }

  return errors;
}

export default function ContactForm({
  defaultService = "",
  id = "enquiry-form",
}: {
  defaultService?: ServiceKey | "";
  id?: string;
}) {
  const [state, setState] = useState<FormState>({
    ...initialState,
    service: defaultService,
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const startedRef = useRef(false);

  const update = (key: keyof FormState, value: string) => {
    if (!startedRef.current) {
      startedRef.current = true;
      track("contact_form_start", { label: "Enquiry form" });
    }
    setState((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(state);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0];
      document.getElementById(`${id}-${firstKey}`)?.focus();
      return;
    }

    setSubmitting(true);
    track("contact_form_submit", { label: state.service || "General" });

    const link = buildEnquiryWhatsAppLink({
      name: state.name,
      phone: state.phone,
      email: state.email,
      vehicleMake: state.vehicleMake,
      vehicleModel: state.vehicleModel,
      registration: state.registration,
      service: state.service,
      message: state.message,
    });

    try {
      await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state),
      });
    } catch {
      // Enquiry delivery via WhatsApp must never be blocked by a logging failure.
    }

    window.open(link, "_blank", "noopener,noreferrer");
    setSubmitting(false);
  };

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-soft sm:p-8"
      aria-describedby={`${id}-note`}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={labelClass}>
            Name <span className="text-accent">*</span>
          </label>
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={state.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
            className={fieldClass}
            placeholder="Your name"
          />
          {errors.name ? (
            <p id={`${id}-name-error`} className="mt-1.5 text-xs text-accent">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${id}-phone`} className={labelClass}>
            Phone <span className="text-accent">*</span>
          </label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={state.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${id}-phone-error` : undefined}
            className={fieldClass}
            placeholder="07... or 020..."
          />
          {errors.phone ? (
            <p id={`${id}-phone-error`} className="mt-1.5 text-xs text-accent">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${id}-email`} className={labelClass}>
            Email
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            value={state.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${id}-email-error` : undefined}
            className={fieldClass}
            placeholder="you@example.com"
          />
          {errors.email ? (
            <p id={`${id}-email-error`} className="mt-1.5 text-xs text-accent">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${id}-service`} className={labelClass}>
            Service Required <span className="text-accent">*</span>
          </label>
          <div className="relative">
            <select
              id={`${id}-service`}
              name="service"
              required
              value={state.service}
              onChange={(event) => update("service", event.target.value)}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={
                errors.service ? `${id}-service-error` : undefined
              }
              className={`${fieldClass} appearance-none pr-11`}
            >
              <option value="">Select a service</option>
              {serviceOptions.map((option) => (
                <option key={option.value} value={option.label}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
          </div>
          {errors.service ? (
            <p id={`${id}-service-error`} className="mt-1.5 text-xs text-accent">
              {errors.service}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${id}-vehicleMake`} className={labelClass}>
            Vehicle Make
          </label>
          <input
            id={`${id}-vehicleMake`}
            name="vehicleMake"
            type="text"
            value={state.vehicleMake}
            onChange={(event) => update("vehicleMake", event.target.value)}
            className={fieldClass}
            placeholder="e.g. Volkswagen"
          />
        </div>

        <div>
          <label htmlFor={`${id}-vehicleModel`} className={labelClass}>
            Vehicle Model
          </label>
          <input
            id={`${id}-vehicleModel`}
            name="vehicleModel"
            type="text"
            value={state.vehicleModel}
            onChange={(event) => update("vehicleModel", event.target.value)}
            className={fieldClass}
            placeholder="e.g. Golf"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${id}-registration`} className={labelClass}>
            Registration
          </label>
          <input
            id={`${id}-registration`}
            name="registration"
            type="text"
            value={state.registration}
            onChange={(event) =>
              update("registration", event.target.value.toUpperCase())
            }
            className={`${fieldClass} uppercase`}
            placeholder="e.g. AB12 CDE"
            maxLength={12}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${id}-message`} className={labelClass}>
            Message <span className="text-accent">*</span>
          </label>
          <textarea
            id={`${id}-message`}
            name="message"
            rows={4}
            required
            value={state.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${id}-message-error` : undefined}
            className={`${fieldClass} resize-y`}
            placeholder="Tell us what your vehicle needs — a warning light, a noise, an MOT date, or the kind of car you're looking for."
          />
          {errors.message ? (
            <p id={`${id}-message-error`} className="mt-1.5 text-xs text-accent">
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn btn-accent mt-6 w-full px-6 py-4 text-base disabled:opacity-70"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        {submitting ? "Opening WhatsApp…" : "Send Enquiry on WhatsApp"}
      </button>

      <p
        id={`${id}-note`}
        className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted"
      >
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
        <span>
          Submitting this form opens WhatsApp with your enquiry ready to send to{" "}
          {site.whatsapp.display}. We only use your details to reply to your
          enquiry. Prefer to talk? Call {site.phone.display}.
        </span>
      </p>
    </form>
  );
}
