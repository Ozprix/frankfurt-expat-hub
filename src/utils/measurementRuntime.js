import { approvedFrankfurtCampaign, campaignPlacement } from './frankfurtCampaign.js';
import { conversionPage, validatedConversion } from './conversion-policy.js';
export const CONSENT_KEY = 'fes_cookie_consent';
export const DEFAULT_GA_ID = 'G-1V4VT4RGBT';
export const DEFAULT_CONVERSION_ENDPOINT = 'https://gvxnqqyaegfamcnjloqp.supabase.co/functions/v1/track-conversion-event';
const scriptId = 'google-analytics-script';
const PLACEMENT_KEY = 'fes_campaign_placement';
const placementTTL = 30 * 60 * 1000;

export function storedConsent() {
  try { return JSON.parse(window.localStorage.getItem(CONSENT_KEY) || 'null'); }
  catch { return null; }
}
const productionOrigins = new Set(['https://frankfurtexpatservices.com','https://www.frankfurtexpatservices.com']);
export function analyticsAllowed() { return productionOrigins.has(window.location.origin) && storedConsent()?.analytics === true; }

export function clearAnalyticsStorage(id = DEFAULT_GA_ID) {
  try { window.localStorage.removeItem('fes_analytics_visitor_id'); } catch { /* blocked storage */ }
  try { window.sessionStorage.removeItem('fes_referral_session'); window.sessionStorage.removeItem(PLACEMENT_KEY); } catch { /* blocked storage */ }
  const names = ['_ga', '_ga_' + id.replace('G-', ''), '_ga_1V4T4RGBME'];
  const domain = window.location.hostname;
  for (const name of names) for (const scope of ['', '; domain=' + domain, '; domain=.' + domain]) {
    try { document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + scope; } catch { /* cookie storage blocked */ }
  }
}
export function disableAnalytics(id = DEFAULT_GA_ID) {
  window['ga-disable-' + id] = true;
  clearAnalyticsStorage(id);
}

// Dynamic/administrative/account URLs can contain identifiers. Keep those out of GA.
export function measurementPath(path) {
  const normalized = path.replace(/\/$/, '') || '/';
  if (/^\/(blog|tools|directory)\/[a-z0-9-]{1,140}$/.test(normalized) ||
      /^\/directory\/provider\/[a-z0-9-]{1,140}$/.test(normalized)) return normalized;
  if (['/', '/frankfurt-first-30-days-checklist', '/germany-rental-application-kit', '/blog', '/tools', '/directory', '/partners', '/apartments', '/jobs', '/forum', '/contact', '/about', '/faq', '/signup', '/pricing', '/features', '/relocation-help', '/for-providers', '/privacy-policy', '/imprint', '/terms', '/how-it-works', '/tutorials', '/creator-taxes'].includes(normalized)) return normalized === '/germany-rental-application-kit' ? normalized + '/' : normalized;
  return null;
}
export function sanitizedLocation(pathname, search, origin) {
  const path = measurementPath(pathname);
  if (!path) return null;
  return new URL(path + approvedFrankfurtCampaign(pathname, search), origin).href;
}
function safeReferrer() {
  try {
    const url = new URL(document.referrer);
    // Keep only the origin for external referrals; keep a known public path locally.
    return url.origin === window.location.origin ? url.origin + (measurementPath(url.pathname) || '/') : url.origin + '/';
  } catch { return ''; }
}
export function recentPlacement(path, search, now = Date.now()) {
  if (!analyticsAllowed()) return 'unattributed';
  const current = campaignPlacement(path, search);
  try {
    if (current !== 'unattributed') {
      window.sessionStorage.setItem(PLACEMENT_KEY, JSON.stringify({placement:current, recordedAt:now}));
      return current;
    }
    const prior = JSON.parse(window.sessionStorage.getItem(PLACEMENT_KEY) || 'null');
    if (prior && ['ozprix_page','personal_profile'].includes(prior.placement) && Number.isFinite(prior.recordedAt) && now >= prior.recordedAt && now - prior.recordedAt < placementTTL) return prior.placement;
    window.sessionStorage.removeItem(PLACEMENT_KEY);
  } catch { /* browser can block session storage; keep current placement only */ }
  return current;
}

export function recordPageView(id = DEFAULT_GA_ID) {
  if (!analyticsAllowed()) return false;
  const location = sanitizedLocation(window.location.pathname, window.location.search, window.location.origin);
  if (!location) { window['ga-disable-' + id] = true; return false; }
  window['ga-disable-' + id] = false;
  recentPlacement(window.location.pathname, window.location.search);
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
  if (!document.getElementById(scriptId)) {
    // Set safe defaults BEFORE loading the tag so automatic events cannot derive raw URLs.
    window.gtag('set', {page_location: location, page_referrer: safeReferrer(), allow_google_signals: false, allow_ad_personalization_signals: false});
    window.gtag('js', new Date());
    const script = document.createElement('script');
    script.id = scriptId; script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(script);
  }
  window.gtag('config', id, {update: true, send_page_view: false, allow_google_signals:false, allow_ad_personalization_signals:false, page_location:location, page_referrer:safeReferrer()});
  window.gtag('event','page_view',{page_path:measurementPath(window.location.pathname),page_location:location,page_title:document.title,send_to:id});
  return true;
}

export async function recordConversion(eventName, {id = DEFAULT_GA_ID, endpoint = DEFAULT_CONVERSION_ENDPOINT} = {}) {
  if (!analyticsAllowed()) return { skipped: true };
  const path = window.location.pathname;
  const event = validatedConversion({event_name:eventName, page:conversionPage(path), placement:recentPlacement(path,window.location.search), analytics_consent:true});
  if (!event) return { skipped: true };
  const location = sanitizedLocation(path,window.location.search,window.location.origin);
  if (location && typeof window.gtag === 'function' && !window['ga-disable-' + id]) {
    try { window.gtag('event', event.event_name, {page_location:location, send_to:id}); } catch { /* tracking cannot interrupt the action */ }
  }
  // Fetch without cookies/credentials/authorization, only fixed category and placement.
  try {
    const response = await fetch(endpoint, {method:'POST', credentials:'omit', referrerPolicy:'no-referrer', keepalive:true, headers:{'Content-Type':'application/json'}, body:JSON.stringify({...event,analytics_consent:true})});
    return { success: response.ok };
  } catch { return { success:false }; }
}
