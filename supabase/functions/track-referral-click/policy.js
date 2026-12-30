export const cleanReferralSource = (value) => {
  if (typeof value !== 'string' || value.length > 220) return null;
  const path = value.split(/[?#]/, 1)[0].replace(/\/$/, '');
  if (['/partners', '/directory', '/frankfurt-first-30-days-checklist'].includes(path)) return path;
  return /^\/(?:blog|directory)\/[a-z0-9-]{1,140}$/.test(path) ? path : null;
};

export const validPartnerSlug = (slug) =>
  typeof slug === 'string' && /^[a-z0-9-]{1,64}$/.test(slug);

export const safeReferralUrl = (value) => {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
};

export const activeReferralUrl = (partner) =>
  partner?.active === true && validPartnerSlug(partner.slug) ? safeReferralUrl(partner.referral_url) : null;

export const buildReferralClick = (slug, sourcePage, consent) => {
  if (consent !== true || !validPartnerSlug(slug)) return null;
  const source = cleanReferralSource(sourcePage);
  if (!source) return null;
  return { partner_slug: slug, source_page: source, analytics_consent: true };
};
