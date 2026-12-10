"use client";

type ConsentState = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/** Custom GTM event, for triggers the marketing team owns in the container. */
export function pushGtmEvent(event: string): void {
  try {
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push({ event });
  } catch {
    // Analytics must never break the UI.
  }
}

/** Google Consent Mode v2: tags in the container only get analytics and ad
 * storage after the cookie banner's "Aceitar". Called from the banner. */
export function updateGtmConsent(state: ConsentState): void {
  try {
    window.dataLayer = window.dataLayer ?? [];
    // GTM only recognises consent commands pushed as an `arguments` object,
    // never as a plain array.
    const gtag = function () {
      // eslint-disable-next-line prefer-rest-params -- a real Arguments object is the whole point
      window.dataLayer!.push(arguments);
    } as (...args: unknown[]) => void;
    gtag("consent", "update", {
      ad_storage: state,
      ad_user_data: state,
      ad_personalization: state,
      analytics_storage: state,
    });
  } catch {
    // Analytics must never break the UI.
  }
}
