import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { hasConsent } from '@/utils/consent';
import { approvedFrankfurtCampaign } from '@/utils/frankfurtCampaign';

import { GA_MEASUREMENT_ID as MEASUREMENT_ID } from '@/utils/googleAnalytics';

const SCRIPT_ID = 'google-analytics-script';

const removeAnalyticsCookies = () => {
  const expires = 'expires=Thu, 01 Jan 1970 00:00:00 GMT';
  const domain = window.location.hostname;
  const names = new Set(['_ga', `_ga_${MEASUREMENT_ID.replace('G-', '')}`, '_ga_1V4T4RGBME']);
  const domains = ['', `; domain=${domain}`, `; domain=.${domain}`];
  names.forEach((name) => domains.forEach((scope) => {
    document.cookie = `${name}=; ${expires}; path=/${scope}`;
  }));
};

const GoogleAnalytics = () => {
  const { pathname, search } = useLocation();
  const campaign = approvedFrankfurtCampaign(pathname, search);
  const [enabled, setEnabled] = useState(() => hasConsent('analytics'));

  useEffect(() => {
    const updateConsent = (event) => {
      const allowed = Boolean(event.detail?.analytics);
      setEnabled(allowed);
      window[`ga-disable-${MEASUREMENT_ID}`] = !allowed;
      if (!allowed) removeAnalyticsCookies();
    };

    window.addEventListener('fes:consent-updated', updateConsent);
    return () => window.removeEventListener('fes:consent-updated', updateConsent);
  }, []);

  useEffect(() => {
    if (!enabled || !MEASUREMENT_ID) return undefined;

    window[`ga-disable-${MEASUREMENT_ID}`] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    if (!document.getElementById(SCRIPT_ID)) {
      const script = document.createElement('script');
      script.id = SCRIPT_ID;
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(MEASUREMENT_ID)}`;
      document.head.appendChild(script);
    }

    return undefined;
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !window.gtag) return;
    const location = new URL(pathname + campaign, window.location.origin).href;
    // Configure the same sanitized URL for automatic engagement events as
    // well as the manual page view. Do not send arbitrary query parameters.
    const referrer = document.referrer ? new URL(document.referrer) : null;
    window.gtag('config', MEASUREMENT_ID, {
      update: true,
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location,
      ...(referrer ? { page_referrer: referrer.origin + referrer.pathname } : {}),
    });
    window.gtag('event', 'page_view', {
      page_path: pathname,
      page_location: location,
      page_title: document.title,
      send_to: MEASUREMENT_ID,
    });
  }, [enabled, pathname, campaign]);

  return null;
};

export default GoogleAnalytics;
