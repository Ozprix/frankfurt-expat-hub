import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { analyticsAllowed, CONSENT_KEY, disableAnalytics, recordPageView, sanitizedLocation } from '@/utils/measurementRuntime';
import { GA_MEASUREMENT_ID as MEASUREMENT_ID } from '@/utils/googleAnalytics';

const GoogleAnalytics = () => {
  const { pathname, search } = useLocation();
  const [enabled, setEnabled] = useState(analyticsAllowed);
  const lastView = useRef(null);
  useEffect(() => {
    const update = () => {
      const allowed = analyticsAllowed();
      if (!allowed) { disableAnalytics(MEASUREMENT_ID); lastView.current = null; }
      setEnabled(allowed);
    };
    const storage = e => { if (e.key === CONSENT_KEY || e.key === null) update(); };
    window.addEventListener('fes:consent-updated', update);
    window.addEventListener('storage', storage);
    return () => { window.removeEventListener('fes:consent-updated',update); window.removeEventListener('storage',storage); };
  }, []);
  useEffect(() => {
    if (!enabled || !analyticsAllowed()) return;
    const location = sanitizedLocation(pathname,search,window.location.origin);
    if (!location) { window['ga-disable-' + MEASUREMENT_ID] = true; lastView.current = null; return; }
    if (location === lastView.current) return;
    if (recordPageView(MEASUREMENT_ID)) lastView.current = location;
  },[enabled,pathname,search]);
  return null;
};
export default GoogleAnalytics;
