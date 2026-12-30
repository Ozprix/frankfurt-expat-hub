# Affiliate referral tracking rollout

- N26 and Trade Republic personal invite offers were paused (active=false) in production on December 30, 2026. Preserve records; do not activate without a commercial affiliate agreement and current offer terms.
- The new tracking function was deployed as version 3 and verified: inactive partner returned HTTP 404; no click records were added. It still needs the frontend release to send new consented events. Source is included in this patch (entrypoint `supabase/functions/track-referral-click/index.ts`, with handler.js and policy.js). Existing clients get the destination only for active partners; only explicit analytics consent permits a click record. No new account/session identifiers are stored. No link fallback should remain in the frontend.
- Direct client inserts are unnecessary. This permission change was approved and applied on December 30. Verification confirmed anonymous and authenticated INSERT privileges are false, service_role INSERT is true, and no existing rows were deleted. The applied SQL was:
  ```sql
  DROP POLICY IF EXISTS "Anyone can insert referral clicks" ON public.referral_clicks;
  REVOKE INSERT ON TABLE public.referral_clicks FROM anon, authenticated;
  ```
- The existing click table is retained. The timestamp is database-generated. Click events count recorded attempts, not unique visitors, qualified referrals, or earnings. External platform totals need separate confirmation; use provider-approved tracking IDs.
- The frontend patch must be released with the revised disclosures and policy. Update the policy date at the actual release. Do not enable a partner until both backend and frontend have been verified and written programme eligibility is confirmed.
- Production Netlify deploys were skipped for exceeded credit usage. The currently serving source differs from main; preview and review cumulative changes before deployment. The patch applies cleanly to both current main (d3f0ccd) and the currently serving commit (f57b914); all 30 unit tests also pass on the serving-base worktree. Prefer an isolated release of this patch rather than bundling the separate pending Answers migration and provider noindex changes. No billing change or deployment retry included.

Rollback of permission tightening, only if explicitly required: `GRANT INSERT ON TABLE public.referral_clicks TO anon, authenticated;` and `CREATE POLICY "Anyone can insert referral clicks" ON public.referral_clicks FOR INSERT TO public WITH CHECK (true);`. This returns the previous insecure access; do not do so as routine rollback. Previous edge function version is accessible in Supabase; keep the offers inactive if rolling back the frontend or server.

Validation: 30 Node tests passed (including 8 new referral-policy tests); Vite bundling passed. Full prerender/browser smoke test could not run because Chromium binary was unavailable in the review environment. No live test referrals were generated.
