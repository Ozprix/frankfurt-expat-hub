const STARTER_PATH = '/blog/frankfurt-renter-packet-checklist-newcomers';
const approvedContent = new Set(['ozprix_page_flat_viewing', 'personal_profile_flat_viewing']);

export function approvedFrankfurtCampaign(pathname, search) {
  if (pathname !== STARTER_PATH) return '';
  const params = new URLSearchParams(search);
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];
  if (keys.some((key) => params.getAll(key).length !== 1)) return '';
  const content = params.get('utm_content');
  if (params.get('utm_source') !== 'facebook' || params.get('utm_medium') !== 'organic_social'
    || params.get('utm_campaign') !== 'frankfurt_launch_dec26' || !approvedContent.has(content)) return '';
  return '?' + new URLSearchParams(keys.map((key) => [key, params.get(key)])).toString();
}
