import { hasConsent } from './consent.js';

// The fallback is the verified frankfurtexpatservices.com domain's GA4 web stream.
export const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-1V4VT4RGBT';

export const trackChecklistExportInGA = (checklist) => {
  if (
    !hasConsent('analytics') ||
    typeof window.gtag !== 'function' ||
    window[`ga-disable-${GA_MEASUREMENT_ID}`]
  ) return;
  try {
    window.gtag('event', 'checklist_export', {
      checklist,
      page_location: new URL(window.location.pathname, window.location.origin).href,
      send_to: GA_MEASUREMENT_ID,
    });
  } catch {
    // A tracking problem should never interrupt the download.
  }
};
