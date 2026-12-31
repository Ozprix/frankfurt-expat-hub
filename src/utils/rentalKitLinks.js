// The kit is a standalone HTML page, not a React Router route. Use a normal
// anchor so the browser loads it, preserves consent and retains approved
// same-tab campaign placement without adding any tracking parameters.
export const RENTAL_KIT_PATH = '/germany-rental-application-kit/';

const variants = Object.freeze({
  general: {
    title: 'Free rental tools for your flat search',
    description: 'Try a German viewing message, compare monthly apartment costs and download the sample PDF. No account needed.',
    label: 'Open the free rental tools',
    href: RENTAL_KIT_PATH,
  },
  viewing: {
    title: 'Request a viewing in German',
    description: 'Copy an editable German message asking for two viewing times. You can also download the sample PDF without an account.',
    label: 'Try the free German viewing message',
    href: RENTAL_KIT_PATH + '#msg',
  },
  costs: {
    title: 'Compare the real monthly costs of two flats',
    description: 'Add warm rent, separate bills and monthly travel to compare two homes. Your entries stay on the page.',
    label: 'Use the free rent comparison',
    href: RENTAL_KIT_PATH + '#cost',
  },
});

const housingGuideVariants = new Map([
  ['frankfurt-apartment-search-first-month', 'general'],
  ['frankfurt-renter-packet-checklist-newcomers', 'viewing'],
  ['frankfurt-apartment-viewing-checklist', 'viewing'],
  ['warm-rent-cold-rent-germany', 'costs'],
  ['frankfurt-mietspiegel-rent-index-english', 'costs'],
]);

export const rentalKitFor = (variant = 'general') => variants[variant] || variants.general;
export const rentalKitVariantForGuide = (slug) => housingGuideVariants.get(slug) || null;
export const isNativeRentalKitLink = (href) =>
  typeof href === 'string' && (href === RENTAL_KIT_PATH || href.startsWith(RENTAL_KIT_PATH + '#'));
