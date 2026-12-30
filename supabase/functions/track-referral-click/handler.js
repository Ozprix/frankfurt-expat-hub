import { buildReferralClick, safeReferralUrl, validPartnerSlug } from './policy.js';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Cache-Control': 'no-store',
};
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

export const createReferralHandler = ({ findPartner, insertClick }) => async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Invalid payload' }, 400); }
  if (!validPartnerSlug(body?.partner_slug)) return json({ error: 'Invalid partner' }, 400);

  try {
    const partner = await findPartner(body.partner_slug);
    const url = partner?.active === true ? safeReferralUrl(partner.referral_url) : null;
    if (!url) return json({ error: 'Partner unavailable' }, 404);

    const click = buildReferralClick(body.partner_slug, body.source_page, body.analytics_consent);
    let tracked = false;
    if (click) {
      // No user lookup, session identifier, query string or arbitrary extra fields.
      try {
        tracked = await insertClick({ partner_slug: click.partner_slug, source_page: click.source_page });
      } catch {
        tracked = false;
      }
    }
    // Preserve the URL response for older frontends; analytics failure is not navigation failure.
    return json({ url, tracked });
  } catch {
    return json({ error: 'Partner lookup unavailable' }, 503);
  }
};
