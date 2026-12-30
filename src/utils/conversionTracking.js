import { recordConversion, DEFAULT_CONVERSION_ENDPOINT } from './measurementRuntime.js';
import { GA_MEASUREMENT_ID } from './googleAnalytics.js';
const endpoint = import.meta.env.VITE_SUPABASE_URL
  ? import.meta.env.VITE_SUPABASE_URL.replace(/\/$/, '') + '/functions/v1/track-conversion-event'
  : DEFAULT_CONVERSION_ENDPOINT;

// Do not forward legacy metadata or account IDs from callers.
export const trackConversionEvent = eventName => recordConversion(eventName, {id:GA_MEASUREMENT_ID,endpoint});
export const clearAnalyticsVisitorId = () => {
  try { window.localStorage.removeItem('fes_analytics_visitor_id'); } catch { /* storage blocked */ }
};
