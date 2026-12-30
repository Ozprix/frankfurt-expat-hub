export const EVENT_PAGES = Object.freeze({
  checklist_export: ['first_30_days'],
  checklist_save: ['first_30_days'],
  checklist_email_request: ['first_30_days', 'signup'],
  signup_success: ['signup'],
  directory_provider_website_click: ['directory'],
  directory_provider_profile_view: ['directory'],
  directory_partner_click: ['directory'],
  forum_create_attempt: ['forum'],
  forum_create_failed: ['forum'],
  forum_create_success: ['forum'],
  rental_kit_pdf_click: ['rental_kit'],
  rental_kit_message_copy: ['rental_kit'],
  rental_kit_compare_used: ['rental_kit'],
});
export const PLACEMENTS = Object.freeze(['unattributed', 'ozprix_page', 'personal_profile']);

export function conversionPage(pathname) {
  const path = typeof pathname === 'string' ? pathname.replace(/\/$/, '') : '';
  if (path === '/frankfurt-first-30-days-checklist') return 'first_30_days';
  if (path === '/germany-rental-application-kit') return 'rental_kit';
  if (path === '/signup') return 'signup';
  if (path === '/forum/create') return 'forum';
  if (path === '/directory' || /^\/directory\/(?:provider\/)?[a-z0-9-]{1,140}$/.test(path)) return 'directory';
  return null;
}

export function validatedConversion(body) {
  if (body?.analytics_consent !== true || typeof body.event_name !== 'string' ||
      !Object.hasOwn(EVENT_PAGES, body.event_name) || !EVENT_PAGES[body.event_name].includes(body.page) ||
      !PLACEMENTS.includes(body.placement)) return null;
  // Deliberately discard everything else, including any client identifiers.
  return { event_name: body.event_name, page: body.page, placement: body.placement };
}
