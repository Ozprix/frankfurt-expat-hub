import { createClient } from 'npm:@supabase/supabase-js@2.30.0';
import { createReferralHandler } from './handler.js';

const service = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  { auth: { persistSession: false, autoRefreshToken: false } },
);

Deno.serve(createReferralHandler({
  findPartner: async (slug: string) => {
    const { data, error } = await service.from('partner_referrals')
      .select('active,referral_url').eq('slug', slug).eq('active', true).maybeSingle();
    if (error) throw Error('Partner lookup failed');
    return data;
  },
  insertClick: async (row: { partner_slug: string; source_page: string }) => {
    const { error } = await service.from('referral_clicks').insert(row);
    if (error) console.error('Referral click insert failed');
    return !error;
  },
}));
