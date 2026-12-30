export const KIT_PATH = '/germany-rental-application-kit';
const legacy = new Map([
  ['/blog/frankfurt-renter-packet-checklist-newcomers', ['ozprix_page_flat_viewing', 'personal_profile_flat_viewing']],
  ['/frankfurt-first-30-days-checklist', ['ozprix_page_holiday_office_hours', 'personal_profile_holiday_office_hours']],
  ['/tools/german-tax-calculator-frankfurt', ['ozprix_page_2026_take_home_pay']],
  ['/blog/open-german-bank-account-frankfurt-expats', ['ozprix_page_bank_account']],
  [KIT_PATH, ['ozprix_page_rent_total', 'personal_profile_rent_total']],
]);
const fixedPlacements = new Set(['ozprix_page', 'personal_profile']);
const allowedFuturePath = path => path === KIT_PATH || path === '/frankfurt-first-30-days-checklist' ||
  /^\/(?:blog|tools)\/[a-z0-9][a-z0-9-]{0,139}$/.test(path);

export function approvedFrankfurtCampaign(pathname, search) {
  const path = pathname.replace(/\/$/, '');
  const params = new URLSearchParams(search);
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];
  if (keys.some(key => params.getAll(key).length !== 1)) return '';
  if (params.get('utm_source') !== 'facebook' || params.get('utm_medium') !== 'organic_social') return '';
  const campaign = params.get('utm_campaign');
  const content = params.get('utm_content');
  const allowed = campaign === 'frankfurt_launch_dec26' && legacy.get(path)?.includes(content) ||
    campaign === 'frankfurt_organic_social' && fixedPlacements.has(content) && allowedFuturePath(path);
  return allowed ? '?' + new URLSearchParams(keys.map(key => [key, params.get(key)])).toString() : '';
}

// Only fixed labels are stored. No original query strings, click IDs, or user input.
export function campaignPlacement(pathname, search) {
  const campaign = approvedFrankfurtCampaign(pathname, search);
  if (!campaign) return 'unattributed';
  const content = new URLSearchParams(campaign).get('utm_content');
  return content.startsWith('ozprix_page') ? 'ozprix_page' : 'personal_profile';
}
