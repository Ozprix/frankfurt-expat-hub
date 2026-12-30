import { createClient } from 'npm:@supabase/supabase-js@2.30.0';
import { createConversionHandler } from './handler.js';
const service = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
  auth: { persistSession: false, autoRefreshToken: false },
});
Deno.serve(createConversionHandler({
  increment: async (event: {event_name: string; page: string; placement: string}) => {
    const { error } = await service.rpc('increment_conversion_daily', {
      p_event_name: event.event_name, p_page: event.page, p_placement: event.placement,
    });
    return !error;
  },
}));
