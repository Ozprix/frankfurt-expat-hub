-- Apply once to Frankfurt only. Replaces the unused legacy visitor-level conversion_events design.
-- No visitor/account ID, IP address, session ID, user input, or raw request data is stored.
-- This is a directional counter of consented actions, not a count of unique visitors or verified sales.
CREATE TABLE IF NOT EXISTS public.conversion_daily_counts (
  event_day date NOT NULL DEFAULT ((now() AT TIME ZONE 'utc')::date),
  event_name text NOT NULL,
  page text NOT NULL,
  placement text NOT NULL CHECK (placement IN ('unattributed','ozprix_page','personal_profile')),
  event_count integer NOT NULL CHECK (event_count BETWEEN 1 AND 10000),
  PRIMARY KEY (event_day,event_name,page,placement),
  CHECK (
    (event_name IN ('checklist_export','checklist_save') AND page = 'first_30_days') OR
    (event_name = 'checklist_email_request' AND page IN ('first_30_days','signup')) OR
    (event_name = 'signup_success' AND page = 'signup') OR
    (event_name IN ('directory_provider_website_click','directory_provider_profile_view','directory_partner_click') AND page = 'directory') OR
    (event_name IN ('forum_create_attempt','forum_create_failed','forum_create_success') AND page = 'forum') OR
    (event_name IN ('rental_kit_pdf_click','rental_kit_message_copy','rental_kit_compare_used') AND page = 'rental_kit')
  )
);
ALTER TABLE public.conversion_daily_counts ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.conversion_daily_counts FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.conversion_daily_counts TO service_role;

-- Only the service-role Edge Function can increment a validated category. The primary key
-- makes it atomic; the per-bucket cap bounds storage/count growth. The public endpoint is
-- not proof of genuine human activity, so don't treat these counters as financial evidence.
CREATE OR REPLACE FUNCTION public.increment_conversion_daily(p_event_name text, p_page text, p_placement text)
RETURNS void LANGUAGE sql SECURITY INVOKER SET search_path = '' AS $$
  INSERT INTO public.conversion_daily_counts AS counts (event_day,event_name,page,placement,event_count)
  VALUES ((now() AT TIME ZONE 'utc')::date,p_event_name,p_page,p_placement,1)
  ON CONFLICT (event_day,event_name,page,placement) DO UPDATE
    SET event_count = LEAST(counts.event_count + 1, 10000);
$$;
REVOKE ALL ON FUNCTION public.increment_conversion_daily(text,text,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.increment_conversion_daily(text,text,text) TO service_role;
