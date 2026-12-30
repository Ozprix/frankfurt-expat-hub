import {storedConsent, analyticsAllowed, disableAnalytics, recordPageView, recordConversion, CONSENT_KEY} from '/measurement/measurementRuntime.js';
import {measurementId, conversionEndpoint} from '/measurement/config.js';
const panel = document.querySelector('#privacy-choices');
const settings = document.querySelector('#privacy-settings');
let tracked = false;
const sync = () => {
  const consent = storedConsent();
  panel.hidden = !!consent;
  if (!analyticsAllowed()) {
    disableAnalytics(measurementId); tracked = false; return;
  }
  if (!tracked) tracked = recordPageView(measurementId);
};
const save = allowed => {
  try { localStorage.setItem(CONSENT_KEY, JSON.stringify({necessary:true,analytics:allowed,marketing:false,savedAt:new Date().toISOString()})); }
  catch { disableAnalytics(measurementId); panel.hidden = true; return; }
  sync(); panel.hidden = true;
};
panel.querySelector('#necessary-only').addEventListener('click', () => save(false));
panel.querySelector('#allow-analytics').addEventListener('click', () => save(true));
settings.addEventListener('click', () => { panel.hidden = false; panel.querySelector('#necessary-only').focus(); });
window.addEventListener('storage', e => { if (e.key === CONSENT_KEY || e.key === null) sync(); });
const record = eventName => { if (analyticsAllowed()) void recordConversion(eventName, {id:measurementId,endpoint:conversionEndpoint}); };
// The link starts a browser download; we cannot verify the file was saved.
document.querySelector('a[download="Rental-Kit-Preview.pdf"]').addEventListener('click', () => record('rental_kit_pdf_click'));
// The existing copy handler dispatches only after clipboard success, never with clipboard contents.
document.addEventListener('fes:rental-message-copied', () => record('rental_kit_message_copy'));
let compared = false;
document.querySelector('#compare').addEventListener('input', event => {
  if (!compared && event.isTrusted && event.currentTarget.checkValidity() && analyticsAllowed()) {
    compared = true; record('rental_kit_compare_used');
  }
});
sync();
