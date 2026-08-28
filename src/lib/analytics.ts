"use client";

/**
 * Lightweight analytics abstraction.
 *
 * No third-party library is loaded. Events are pushed to `window.dataLayer`
 * (if an analytics container is added later) and dispatched as a DOM event so
 * any tag manager or custom listener can pick them up without code changes.
 */

export type ConversionEvent =
  | "whatsapp_click"
  | "phone_click"
  | "directions_click"
  | "google_reviews_click"
  | "contact_form_start"
  | "contact_form_submit"
  | "cta_sales"
  | "cta_services"
  | "cta_mot"
  | "cta_bodywork"
  | "cta_repairs"
  | "nav_click";

export type ConversionPayload = {
  label?: string;
  page?: string;
  value?: string;
};

type DataLayerWindow = Window & {
  dataLayer?: Record<string, unknown>[];
};

export function track(event: ConversionEvent, payload: ConversionPayload = {}) {
  if (typeof window === "undefined") return;

  const detail = {
    event,
    ...payload,
    page: payload.page ?? window.location.pathname,
    timestamp: new Date().toISOString(),
  };

  const scope = window as DataLayerWindow;
  if (Array.isArray(scope.dataLayer)) {
    scope.dataLayer.push(detail);
  }

  window.dispatchEvent(new CustomEvent("autocare:conversion", { detail }));
}
