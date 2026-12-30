export const providerSlug = (provider) =>
  `${provider.category || 'provider'}-${provider.name || 'listing'}`
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
