export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export type AnalyticsEventName =
  | "quote_wizard_start"
  | "quote_wizard_step"
  | "quote_wizard_complete"
  | "quote_wizard_whatsapp_click"
  | "lead_form_submit_success"
  | "lead_form_submit_error"
  | "phone_click"
  | "whatsapp_click"
  | "email_click"
  | "cta_click"
  | "ges_calculator_cta_click"
  | "parking_revenue_cta_click";

type GtagParameters = Record<string, string | number | boolean | undefined>;

type ConsentPayload = {
  required: boolean;
  analytics: boolean;
  savedAt: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const COOKIE_CONSENT_STORAGE_KEY = "wawa-cookie-consent";
export const COOKIE_CONSENT_EVENT = "wawa-cookie-consent-updated";

/**
 * Reads the locally stored analytics consent preference.
 */
export function hasAnalyticsConsent() {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    const rawConsent = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);

    if (!rawConsent) {
      return false;
    }

    const consent = JSON.parse(rawConsent) as Partial<ConsentPayload>;
    return consent.analytics === true;
  } catch {
    return false;
  }
}

/**
 * Sends a page_view event to GA4 after consent is granted.
 */
export function pageview(url: string) {
  if (!GA_MEASUREMENT_ID || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("config", GA_MEASUREMENT_ID, {
    page_path: url,
  });
}

/**
 * Sends a named GA4 event with optional parameters.
 */
export function trackEvent(eventName: AnalyticsEventName, parameters: GtagParameters = {}) {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", eventName, parameters);
}
