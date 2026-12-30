import directory from '@/data/scraped/directory.json';
import { directoryCategories } from '@/data/directoryCategories';

import { providerSlug } from './providerSlug.js';
export { providerSlug };

export const getProviderBySlug = (slug) =>
  (Array.isArray(directory) ? directory : []).find((provider) => providerSlug(provider) === slug);

export const getProviderCategoryId = (provider) =>
  directoryCategories.find((category) => category.title === provider.category)?.id || '';
