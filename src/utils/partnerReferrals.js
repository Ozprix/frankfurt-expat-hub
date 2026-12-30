import { supabaseClient } from '@/config/supabaseClient';
import { getStoredConsent } from '@/utils/consent';
import { activeReferralUrl, buildReferralClick } from '../../supabase/functions/track-referral-click/policy.js';

export { activeReferralUrl };

export const trackReferralClick = async (partner, sourcePage) => {
  if (!activeReferralUrl(partner)) return { skipped: true };
  const body = buildReferralClick(partner.slug, sourcePage, getStoredConsent()?.analytics);
  if (!body) return { skipped: true };
  try {
    const { data, error } = await supabaseClient.functions.invoke('track-referral-click', { body });
    return { success: !error && data?.tracked === true };
  } catch {
    return { success: false };
  }
};

const BANKING_GUIDE_SLUGS = new Set([
  'open-german-bank-account-frankfurt-expats',
  'n26-vs-wise-vs-german-bank-newcomers',
]);

export const findChecklistPartnerSlug = (item) =>
  item?.id === 'bank-account' ? 'n26' : null;

export const findPartnerSlugsForPost = (post) =>
  BANKING_GUIDE_SLUGS.has(post?.slug) ? ['n26'] : [];

export const partnerCategoriesForDirectory = (category) => {
  const haystack = `${category?.id || ''} ${category?.slug || ''} ${category?.title || ''}`.toLowerCase();
  return haystack.includes('banking') ? ['banking'] : [];
};
