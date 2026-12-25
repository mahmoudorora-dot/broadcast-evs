// Google Analytics 4 for orabi.media.
// Measurement ID lives here (and in the gtag.js snippet in index.html).
// Property: orabi.media · Time zone: Asia/Dubai · Currency: AED.
// Used for weekly visit/location/source reports for Mahmoud.
export const GA_MEASUREMENT_ID = "G-13XYKB9HRZ";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Send a GA4 page_view for SPA route changes (home, /insights, articles). */
export function trackPageView(path: string) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}
